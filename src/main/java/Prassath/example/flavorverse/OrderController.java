package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.MediaType;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private MenuItemRepository menuItemRepository;
    @Autowired private RestaurantRepository restaurantRepository;
    @Autowired private DeliveryPartnerRepository deliveryPartnerRepository;
    @Autowired private QRCodeService qrCodeService;
    @Autowired private PricingEngine pricingEngine;
    @Autowired private DRSScoreCalculator drsCalculator;

    @PostMapping("/place")
    @SuppressWarnings("null")
    public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest orderRequest) {
        if (orderRequest == null || orderRequest.getUserId() == null || orderRequest.getRestaurantId() == null) {
            return ResponseEntity.badRequest().build();
        }
        User user = userRepository.findById(orderRequest.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Restaurant restaurant = restaurantRepository.findById(orderRequest.getRestaurantId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        Order newOrder = new Order();
        newOrder.setUser(user);
        newOrder.setRestaurant(restaurant);
        newOrder.setOrderDate(LocalDateTime.now());
        newOrder.setStatus("PLACED"); 

        double totalPrice = 0;
        List<OrderItem> orderItems = new ArrayList<>();

        for (CartItemDto itemDto : orderRequest.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemDto.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found"));

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(newOrder);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPrice(menuItem.getPrice()); 

            orderItems.add(orderItem);
            totalPrice += menuItem.getPrice() * itemDto.getQuantity();
        }

        newOrder.setTotalPrice(totalPrice);
        newOrder.setOrderItems(orderItems);
        Order savedOrder = orderRepository.save(newOrder);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedOrder);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        try {
            List<Order> orders = orderRepository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "orderDate"));
            // Filter out orders with missing restaurant/user data
            List<Order> validOrders = orders.stream()
                .filter(order -> order.getRestaurant() != null && order.getUser() != null)
                .collect(java.util.stream.Collectors.toList());
            return ResponseEntity.ok(validOrders);
        } catch (Exception e) {
            // Return empty list if there's an error
            return ResponseEntity.ok(new java.util.ArrayList<>());
        }
    }
    
    @PutMapping("/update-status/{orderId}")
    @SuppressWarnings("null")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {
        
        if (status.equalsIgnoreCase("OUT FOR DELIVERY")) {
             return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(null); 
        }
        
        return orderRepository.findById(orderId)
            .map(order -> {
                order.setStatus(status); 
                Order updatedOrder = orderRepository.save(order);
                return ResponseEntity.ok(updatedOrder);
            }).orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getOrdersByUserId(@PathVariable Long userId) {
        List<Order> userOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId);
        return ResponseEntity.ok(userOrders);
    }
    
    // Get orders by username (for profile page)
    @GetMapping("/customer/{username}")
    public ResponseEntity<List<Order>> getOrdersByUsername(@PathVariable String username) {
        User user = userRepository.findByUsername(username)
                .orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        List<Order> userOrders = orderRepository.findByUserIdOrderByOrderDateDesc(user.getId());
        return ResponseEntity.ok(userOrders);
    }
    
    
    @PutMapping("/assign-delivery/{orderId}/{partnerId}")
    @SuppressWarnings("null")
    public ResponseEntity<?> assignDeliveryPartner(
            @PathVariable Long orderId,
            @PathVariable Long partnerId) {
        
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
            
        DeliveryPartner partner = deliveryPartnerRepository.findById(partnerId)
                .orElseThrow(() -> new RuntimeException("Delivery Partner not found"));

        if (!order.getStatus().equalsIgnoreCase("PREPARING")) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Order must be in PREPARING status to be assigned.");
        }

        // Assign partner and update status
        order.setDeliveryPartner(partner);
        order.setStatus("OUT FOR DELIVERY"); 
        
        // Partner-a ippa "busy" aakidalam
        partner.setAvailable(false); 
        deliveryPartnerRepository.save(partner);
        
        Order updatedOrder = orderRepository.save(order);
        return ResponseEntity.ok(updatedOrder);
    }

    // === IDHU THAAN PUTHU "USER CANCEL" ENDPOINT ===
    @PutMapping("/cancel/{orderId}")
    @SuppressWarnings("null")
    public ResponseEntity<?> cancelOrder(@PathVariable Long orderId) {
        
        // Note: Real app la, namma Spring Security vechu correct-ana user thaan
        // cancel panrangala nu check pannanum. Ippo namma simple ah pannuvom.
        
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Indha logic thaan romba mukkiyam
        String currentStatus = order.getStatus();
        if (currentStatus.equalsIgnoreCase("PLACED") || currentStatus.equalsIgnoreCase("PREPARING")) {
            
            // Order ah cancel pannidalam
            order.setStatus("CANCELLED");
            Order updatedOrder = orderRepository.save(order);
            
            // E-dhvadhu delivery partner assign aagirundha, avangala free pannidalam
            if (order.getDeliveryPartner() != null) {
                DeliveryPartner partner = order.getDeliveryPartner();
                partner.setAvailable(true);
                deliveryPartnerRepository.save(partner);
            }
            
            return ResponseEntity.ok(updatedOrder);
        } else {
            // "OUT FOR DELIVERY" or "DELIVERED" aana, cancel panna mudiyadhu
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Order cannot be cancelled. It is already " + currentStatus + ".");
        }
    }
    
    // ========== PHASE 5: SDRS TRACKING ENDPOINTS ==========
    
    /**
     * SDRS: Get real-time tracking information for an order
     * Endpoint: GET /api/orders/{orderId}/tracking
     */
    @GetMapping("/{orderId}/tracking")
    @SuppressWarnings("null")
    public ResponseEntity<TrackingDTO> getOrderTracking(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (order.getDeliveryPartner() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(null); // Order not yet assigned
        }
        
        DeliveryPartner agent = order.getDeliveryPartner();
        TrackingDTO trackingDTO = new TrackingDTO();
        trackingDTO.setOrderId(orderId);
        trackingDTO.setDistanceKm(order.getDistanceKm());
        trackingDTO.setEtaMinutes(order.getEstimatedDeliveryMinutes());
        trackingDTO.setDrsScore(order.getDrsScore());
        trackingDTO.setDeliveryCharge(order.getDeliveryCharge());
        trackingDTO.setDrsStatus(drsCalculator.getDRSStatus(order.getDrsScore()));
        trackingDTO.setRiskLevel(drsCalculator.getDRSRiskLevel(order.getDrsScore()));
        trackingDTO.setCurrentLatitude(agent.getCurrentLatitude());
        trackingDTO.setCurrentLongitude(agent.getCurrentLongitude());
        trackingDTO.setAgentName(agent.getUser().getFullName() != null ? 
                                 agent.getUser().getFullName() : agent.getUser().getUsername());
        trackingDTO.setAgentPhone(agent.getUser().getPhoneNo());
        trackingDTO.setAgentPerformanceScore(agent.getPerformanceScore());
        trackingDTO.setOrderStatus(order.getStatus());
        trackingDTO.setRestaurantId(order.getRestaurant().getId());
        trackingDTO.setRestaurantName(order.getRestaurant().getName());
        trackingDTO.setCustomerId(order.getUser().getId());
        trackingDTO.setCustomerName(order.getUser().getFullName() != null ? 
                                    order.getUser().getFullName() : order.getUser().getUsername());
        
        return ResponseEntity.ok(trackingDTO);
    }
    
    /**
     * SDRS: Get pricing breakdown for an order
     * Endpoint: GET /api/orders/{orderId}/distance-pricing
     */
    @GetMapping("/{orderId}/distance-pricing")
    @SuppressWarnings("null")
    public ResponseEntity<Map<String, Object>> getDistancePricing(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        PricingEngine.PricingBreakdown breakdown = pricingEngine.getPricingBreakdown(
            order.getDistanceKm(),
            order.getUser().getLoyaltyPoints()
        );
        
        Map<String, Object> response = new HashMap<>();
        response.put("orderId", orderId);
        response.put("distance", breakdown.distanceCharge);
        response.put("baseCharge", breakdown.baseCharge);
        response.put("perKmCharge", breakdown.distanceCharge);
        response.put("subtotal", breakdown.subtotal);
        response.put("loyaltyPointsUsed", breakdown.loyaltyPointsUsed);
        response.put("loyaltyDiscount", breakdown.discountAmount);
        response.put("finalCharge", breakdown.finalCharge);
        
        return ResponseEntity.ok(response);
    }
    
    /**
     * SDRS: Get QR code image for an order
     * Endpoint: GET /api/orders/{orderId}/qr-code
     */
    @GetMapping("/{orderId}/qr-code")
    @SuppressWarnings("null")
    public ResponseEntity<byte[]> getQRCode(@PathVariable Long orderId) {
        try {
            Order order = orderRepository.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            String trackingLink = "http://localhost:8080/track_order.html?id=" + orderId;
            String qrPayload = qrCodeService.generateQRPayload(
                order,
                order.getDrsScore(),
                order.getDeliveryCharge(),
                trackingLink
            );
            
            byte[] qrImage = qrCodeService.generateQRCodeImage(qrPayload);
            
            return ResponseEntity.ok()
                    .contentType(MediaType.IMAGE_PNG)
                    .body(qrImage);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}


