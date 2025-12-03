package Prassath.example.flavorverse;

import org.springframework.stereotype.Component;

/**
 * SDRS - Distance Calculation Service
 * Uses Haversine formula to calculate distance between two GPS coordinates
 */
@Component
public class DistanceCalculationService {
    
    private static final int EARTH_RADIUS_KM = 6371;
    private static final double AVERAGE_SPEED_KMH = 25.0; // Rural areas: 25 km/h
    
    /**
     * Calculate distance between two points using Haversine formula
     * @param lat1 Latitude of point 1 (restaurant)
     * @param lon1 Longitude of point 1 (restaurant)
     * @param lat2 Latitude of point 2 (customer)
     * @param lon2 Longitude of point 2 (customer)
     * @return Distance in kilometers
     */
    public double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        double distance = EARTH_RADIUS_KM * c;
        
        return Math.round(distance * 100.0) / 100.0; // Round to 2 decimals
    }
    
    /**
     * Estimate delivery time in minutes
     * @param distanceKm Distance in kilometers
     * @return Estimated delivery time in minutes
     */
    public int estimateETAMinutes(double distanceKm) {
        // Time = Distance / Speed (in minutes)
        // 25 km/h = 0.416 km/min
        double travelTime = (distanceKm / AVERAGE_SPEED_KMH) * 60;
        
        // Add 5 minutes buffer for traffic/delays
        return (int) Math.ceil(travelTime) + 5;
    }
    
    /**
     * Get distance category for scoring
     */
    public String getDistanceCategory(double distanceKm) {
        if (distanceKm <= 2) return "VERY_SHORT";
        if (distanceKm <= 5) return "SHORT";
        if (distanceKm <= 10) return "MEDIUM";
        if (distanceKm <= 15) return "LONG";
        if (distanceKm <= 20) return "VERY_LONG";
        return "EXTREME";
    }
}
