package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery-partners")
public class DeliveryPartnerController {

    @Autowired
    private DeliveryPartnerRepository deliveryPartnerRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private OrderRepository orderRepository;

    // Get all delivery partners
    @GetMapping
    public ResponseEntity<List<DeliveryPartner>> getAllDeliveryPartners() {
        List<DeliveryPartner> partners = deliveryPartnerRepository.findAll();
        return ResponseEntity.ok(partners);
    }

    // Get delivery partner by ID
    @GetMapping("/{id}")
    @SuppressWarnings("null")
    public ResponseEntity<DeliveryPartner> getDeliveryPartnerById(@PathVariable Long id) {
        return deliveryPartnerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get delivery partner by username
    @GetMapping("/username/{username}")
    public ResponseEntity<DeliveryPartner> getDeliveryPartnerByUsername(@PathVariable String username) {
        User user = userRepository.findByUsername(username).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        DeliveryPartner partner = deliveryPartnerRepository.findByUserId(user.getId()).orElse(null);
        if (partner == null) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(partner);
    }

    // Get available delivery partners
    @GetMapping("/available")
    public ResponseEntity<List<DeliveryPartner>> getAvailableDeliveryPartners() {
        List<DeliveryPartner> partners = deliveryPartnerRepository.findByAvailable(true);
        return ResponseEntity.ok(partners);
    }

    // Update delivery partner vehicle details
    @PutMapping("/{id}")
    @SuppressWarnings("null")
    public ResponseEntity<DeliveryPartner> updateDeliveryPartner(
            @PathVariable Long id,
            @RequestBody DeliveryPartner updatedPartner) {
        
        return deliveryPartnerRepository.findById(id)
                .map(partner -> {
                    if (updatedPartner.getVehicleNumber() != null) {
                        partner.setVehicleNumber(updatedPartner.getVehicleNumber());
                    }
                    if (updatedPartner.getVehicleType() != null) {
                        partner.setVehicleType(updatedPartner.getVehicleType());
                    }
                    DeliveryPartner saved = deliveryPartnerRepository.save(partner);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Get orders assigned to a delivery partner
    @GetMapping("/{id}/orders")
    @SuppressWarnings("null")
    public ResponseEntity<List<Order>> getDeliveryPartnerOrders(@PathVariable Long id) {
        DeliveryPartner partner = deliveryPartnerRepository.findById(id).orElse(null);
        if (partner == null) {
            return ResponseEntity.notFound().build();
        }
        
        List<Order> orders = orderRepository.findByDeliveryPartnerId(id);
        return ResponseEntity.ok(orders);
    }

    @PutMapping("/{id}/toggle-availability")
    @SuppressWarnings("null")
    public ResponseEntity<DeliveryPartner> toggleAvailability(@PathVariable Long id) {
        return deliveryPartnerRepository.findById(id)
                .map(partner -> {
                    partner.setAvailable(!partner.isAvailable());
                    DeliveryPartner saved = deliveryPartnerRepository.save(partner);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
