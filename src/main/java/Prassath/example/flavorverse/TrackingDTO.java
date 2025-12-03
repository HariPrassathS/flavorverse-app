package Prassath.example.flavorverse;

/**
 * SDRS - Tracking Data Transfer Object
 * Used for API responses to provide complete tracking information
 */
public class TrackingDTO {
    private Long orderId;
    private Double distanceKm;
    private Integer etaMinutes;
    private Integer drsScore;
    private String drsStatus;
    private String riskLevel;
    private Double deliveryCharge;
    private Double currentLatitude;
    private Double currentLongitude;
    private String agentName;
    private String agentPhone;
    private Integer agentPerformanceScore;
    private String orderStatus;
    private Long restaurantId;
    private String restaurantName;
    private Long customerId;
    private String customerName;
    private Long assignedAt;
    
    // Getters and Setters
    public Long getOrderId() { return orderId; }
    public void setOrderId(Long orderId) { this.orderId = orderId; }
    
    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }
    
    public Integer getEtaMinutes() { return etaMinutes; }
    public void setEtaMinutes(Integer etaMinutes) { this.etaMinutes = etaMinutes; }
    
    public Integer getDrsScore() { return drsScore; }
    public void setDrsScore(Integer drsScore) { this.drsScore = drsScore; }
    
    public String getDrsStatus() { return drsStatus; }
    public void setDrsStatus(String drsStatus) { this.drsStatus = drsStatus; }
    
    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }
    
    public Double getDeliveryCharge() { return deliveryCharge; }
    public void setDeliveryCharge(Double deliveryCharge) { this.deliveryCharge = deliveryCharge; }
    
    public Double getCurrentLatitude() { return currentLatitude; }
    public void setCurrentLatitude(Double currentLatitude) { this.currentLatitude = currentLatitude; }
    
    public Double getCurrentLongitude() { return currentLongitude; }
    public void setCurrentLongitude(Double currentLongitude) { this.currentLongitude = currentLongitude; }
    
    public String getAgentName() { return agentName; }
    public void setAgentName(String agentName) { this.agentName = agentName; }
    
    public String getAgentPhone() { return agentPhone; }
    public void setAgentPhone(String agentPhone) { this.agentPhone = agentPhone; }
    
    public Integer getAgentPerformanceScore() { return agentPerformanceScore; }
    public void setAgentPerformanceScore(Integer agentPerformanceScore) { this.agentPerformanceScore = agentPerformanceScore; }
    
    public String getOrderStatus() { return orderStatus; }
    public void setOrderStatus(String orderStatus) { this.orderStatus = orderStatus; }
    
    public Long getRestaurantId() { return restaurantId; }
    public void setRestaurantId(Long restaurantId) { this.restaurantId = restaurantId; }
    
    public String getRestaurantName() { return restaurantName; }
    public void setRestaurantName(String restaurantName) { this.restaurantName = restaurantName; }
    
    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
    
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    
    public Long getAssignedAt() { return assignedAt; }
    public void setAssignedAt(Long assignedAt) { this.assignedAt = assignedAt; }
}
