package Prassath.example.flavorverse;

import jakarta.persistence.*;

@Entity
@Table(name = "delivery_partners")
public class DeliveryPartner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Delivery partner-ku oru user account irukum (login panna)
    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    private double currentLatitude;
    private double currentLongitude;
    
    // Partner ippa duty-la irukara, illaya nu therinjika
    private boolean available;
    
    // Vehicle details
    private String vehicleNumber;
    private String vehicleType;
    
    // --- SDRS: Agent Performance Score (0-100) ---
    private int performanceScore = 80; // Default: favorable

    // --- Getters and Setters ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public double getCurrentLatitude() {
        return currentLatitude;
    }

    public void setCurrentLatitude(double currentLatitude) {
        this.currentLatitude = currentLatitude;
    }

    public double getCurrentLongitude() {
        return currentLongitude;
    }

    public void setCurrentLongitude(double currentLongitude) {
        this.currentLongitude = currentLongitude;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public String getVehicleType() {
        return vehicleType;
    }

    public void setVehicleType(String vehicleType) {
        this.vehicleType = vehicleType;
    }
    
    // --- SDRS Getters and Setters ---
    
    public int getPerformanceScore() {
        return performanceScore;
    }
    
    public void setPerformanceScore(int performanceScore) {
        this.performanceScore = Math.max(0, Math.min(100, performanceScore)); // Clamp 0-100
    }
}