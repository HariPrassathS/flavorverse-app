package Prassath.example.flavorverse;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"orders", "reviews", "password"})
    private User user;

    @ManyToOne
    @JoinColumn(name = "restaurant_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"menuItems", "reviews", "orders"})
    private Restaurant restaurant;

    @JsonManagedReference
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<OrderItem> orderItems;

    private LocalDateTime orderDate;
    private double totalPrice;
    private String status;
    
    // --- SDRS: Delivery Reliability Score System Fields ---
    private double distanceKm;
    private double deliveryCharge;
    private int estimatedDeliveryMinutes;
    private int drsScore = 75; // Default: slightly favorable
    private String qrCodePath;
    private int agentPerformanceScore = 80;
    private int restaurantQueueScore = 80;
    
    // --- PUTHU FIELD INGEY ---
    @ManyToOne
    @JoinColumn(name = "delivery_partner_id")
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"orders", "user"})
    private DeliveryPartner deliveryPartner;

    // --- Getters and Setters ---
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public Restaurant getRestaurant() { return restaurant; }
    public void setRestaurant(Restaurant restaurant) { this.restaurant = restaurant; }
    
    public List<OrderItem> getOrderItems() { return orderItems; }
    public void setOrderItems(List<OrderItem> orderItems) { this.orderItems = orderItems; }
    
    public LocalDateTime getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
    
    public double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(double totalPrice) { this.totalPrice = totalPrice; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    // --- PUTHIYA GETTER/SETTER INGEY ---
    
    public DeliveryPartner getDeliveryPartner() {
        return deliveryPartner;
    }

    public void setDeliveryPartner(DeliveryPartner deliveryPartner) {
        this.deliveryPartner = deliveryPartner;
    }
    
    // --- SDRS Getters and Setters ---
    
    public double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(double distanceKm) { this.distanceKm = distanceKm; }
    
    public double getDeliveryCharge() { return deliveryCharge; }
    public void setDeliveryCharge(double deliveryCharge) { this.deliveryCharge = deliveryCharge; }
    
    public int getEstimatedDeliveryMinutes() { return estimatedDeliveryMinutes; }
    public void setEstimatedDeliveryMinutes(int estimatedDeliveryMinutes) { this.estimatedDeliveryMinutes = estimatedDeliveryMinutes; }
    
    public int getDrsScore() { return drsScore; }
    public void setDrsScore(int drsScore) { this.drsScore = drsScore; }
    
    public String getQrCodePath() { return qrCodePath; }
    public void setQrCodePath(String qrCodePath) { this.qrCodePath = qrCodePath; }
    
    public int getAgentPerformanceScore() { return agentPerformanceScore; }
    public void setAgentPerformanceScore(int agentPerformanceScore) { this.agentPerformanceScore = agentPerformanceScore; }
    
    public int getRestaurantQueueScore() { return restaurantQueueScore; }
    public void setRestaurantQueueScore(int restaurantQueueScore) { this.restaurantQueueScore = restaurantQueueScore; }
}