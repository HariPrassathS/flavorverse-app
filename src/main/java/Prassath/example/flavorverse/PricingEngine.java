package Prassath.example.flavorverse;

import org.springframework.stereotype.Component;

/**
 * SDRS - Pricing Engine
 * Calculates delivery charges based on distance and loyalty points
 */
@Component
public class PricingEngine {
    
    private static final double BASE_CHARGE = 50.0;
    private static final double PER_KM_CHARGE = 10.0;
    private static final double LOYALTY_DISCOUNT_PERCENTAGE_PER_100_POINTS = 0.05; // 5% per 100 points
    private static final double MAX_DISCOUNT_PERCENTAGE = 0.50; // Max 50% discount
    
    /**
     * Calculate delivery charge based on distance and loyalty
     * @param distanceKm Distance in kilometers
     * @param loyaltyPoints User's loyalty points
     * @return Final delivery charge
     */
    public double calculateDeliveryCharge(double distanceKm, int loyaltyPoints) {
        // Calculate base charge + distance charge
        double distanceCharge = distanceKm * PER_KM_CHARGE;
        double subtotal = BASE_CHARGE + distanceCharge;
        
        // Calculate loyalty discount
        double loyaltyDiscountRate = (loyaltyPoints / 100.0) * LOYALTY_DISCOUNT_PERCENTAGE_PER_100_POINTS;
        loyaltyDiscountRate = Math.min(loyaltyDiscountRate, MAX_DISCOUNT_PERCENTAGE); // Cap at 50%
        
        double finalCharge = subtotal * (1 - loyaltyDiscountRate);
        
        // Round to 2 decimals
        return Math.round(finalCharge * 100.0) / 100.0;
    }
    
    /**
     * Get detailed pricing breakdown
     */
    public PricingBreakdown getPricingBreakdown(double distanceKm, int loyaltyPoints) {
        double distanceCharge = distanceKm * PER_KM_CHARGE;
        double subtotal = BASE_CHARGE + distanceCharge;
        
        double loyaltyDiscountRate = (loyaltyPoints / 100.0) * LOYALTY_DISCOUNT_PERCENTAGE_PER_100_POINTS;
        loyaltyDiscountRate = Math.min(loyaltyDiscountRate, MAX_DISCOUNT_PERCENTAGE);
        
        double discountAmount = subtotal * loyaltyDiscountRate;
        double finalCharge = subtotal - discountAmount;
        
        return new PricingBreakdown(
            BASE_CHARGE,
            distanceCharge,
            subtotal,
            discountAmount,
            Math.round(finalCharge * 100.0) / 100.0,
            loyaltyPoints
        );
    }
    
    /**
     * Inner class for pricing breakdown details
     */
    public static class PricingBreakdown {
        public double baseCharge;
        public double distanceCharge;
        public double subtotal;
        public double discountAmount;
        public double finalCharge;
        public int loyaltyPointsUsed;
        
        public PricingBreakdown(double baseCharge, double distanceCharge, double subtotal,
                              double discountAmount, double finalCharge, int loyaltyPointsUsed) {
            this.baseCharge = baseCharge;
            this.distanceCharge = distanceCharge;
            this.subtotal = subtotal;
            this.discountAmount = discountAmount;
            this.finalCharge = finalCharge;
            this.loyaltyPointsUsed = loyaltyPointsUsed;
        }
    }
}
