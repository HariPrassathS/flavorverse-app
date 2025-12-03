package Prassath.example.flavorverse;

import org.springframework.stereotype.Component;

/**
 * SDRS - DRS Score Calculator
 * Core intelligence: Calculates Delivery Reliability Score (DRS) based on multiple factors
 */
@Component
public class DRSScoreCalculator {
    
    /**
     * Calculate DRS score (0-100)
     * DRS = (Distance Score + Traffic Score + Agent Score + Weather Score + Queue Score) / 5
     * 
     * Score Interpretation:
     * 80-100: Highly reliable ✅
     * 60-79:  Slight delays possible ⚠️
     * 40-59:  Delay expected 🔴
     * <40:    High risk ❌
     */
    public int calculateDRS(Order order, DeliveryPartner agent, Restaurant restaurant) {
        int distanceScore = calculateDistanceScore(order.getDistanceKm());
        int agentScore = agent.getPerformanceScore(); // 0-100 (from agent_performance table)
        int restaurantQueueScore = calculateRestaurantScore(restaurant);
        int trafficScore = 80; // Default: can integrate Google Distance Matrix API later
        int weatherScore = 100; // Default: can integrate weather API later
        
        int drsScore = (distanceScore + agentScore + restaurantQueueScore + trafficScore + weatherScore) / 5;
        return Math.max(0, Math.min(100, drsScore)); // Clamp between 0-100
    }
    
    /**
     * Distance Score: Longer distances reduce reliability
     * Logic: Closer deliveries = higher score
     */
    private int calculateDistanceScore(double distanceKm) {
        if (distanceKm <= 2) return 95;      // VERY_SHORT
        if (distanceKm <= 5) return 85;      // SHORT
        if (distanceKm <= 10) return 75;     // MEDIUM
        if (distanceKm <= 15) return 65;     // LONG
        if (distanceKm <= 20) return 55;     // VERY_LONG
        return 40;                            // EXTREME (high risk)
    }
    
    /**
     * Restaurant Queue Score: How busy the restaurant is
     * Affects preparation time and likelihood of delays
     */
    private int calculateRestaurantScore(Restaurant restaurant) {
        // This would ideally come from real-time order count
        // For now, return a default value
        // In future: check active_orders count vs restaurant capacity
        return 80; // Default to 80
    }
    
    /**
     * Get DRS status message
     */
    public String getDRSStatus(int drsScore) {
        if (drsScore >= 80) return "✅ Highly Reliable";
        if (drsScore >= 60) return "⚠️ Slight Delays Possible";
        if (drsScore >= 40) return "🔴 Delay Expected";
        return "❌ High Risk";
    }
    
    /**
     * Get DRS risk level
     */
    public String getDRSRiskLevel(int drsScore) {
        if (drsScore >= 80) return "LOW";
        if (drsScore >= 60) return "MEDIUM";
        if (drsScore >= 40) return "HIGH";
        return "CRITICAL";
    }
}
