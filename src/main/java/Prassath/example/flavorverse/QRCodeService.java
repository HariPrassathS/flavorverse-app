package Prassath.example.flavorverse;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.MultiFormatWriter;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

/**
 * SDRS - QR Code Service
 * Generates QR codes with signed payload for order verification
 * Uses HMAC-SHA256 to prevent tampering
 */
@Service
public class QRCodeService {
    
    private static final String SECRET_KEY = "SDRS-SECRET-KEY-FLAVORVERSE-2024-SECURE";
    private static final int QR_WIDTH = 300;
    private static final int QR_HEIGHT = 300;
    private static final ObjectMapper objectMapper = new ObjectMapper();
    
    /**
     * Generate QR code payload with order tracking details
     * Includes signature for tampering prevention
     */
    public String generateQRPayload(Order order, int drsScore, double deliveryCharge, String trackingLink) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("orderId", order.getId());
            payload.put("distance", round(order.getDistanceKm(), 2));
            payload.put("eta", order.getEstimatedDeliveryMinutes());
            payload.put("drsScore", drsScore);
            payload.put("charge", round(deliveryCharge, 2));
            payload.put("trackingLink", trackingLink);
            payload.put("timestamp", System.currentTimeMillis());
            payload.put("restaurantId", order.getRestaurant().getId());
            payload.put("customerId", order.getUser().getId());
            
            // Serialize to JSON
            String jsonPayload = objectMapper.writeValueAsString(payload);
            
            // Generate HMAC signature
            String signature = generateHMAC(jsonPayload);
            
            // Add signature to payload
            Map<String, Object> signedPayload = new HashMap<>(payload);
            signedPayload.put("signature", signature);
            signedPayload.put("signed", true);
            
            return objectMapper.writeValueAsString(signedPayload);
            
        } catch (Exception e) {
            throw new RuntimeException("Error generating QR payload: " + e.getMessage(), e);
        }
    }
    
    /**
     * Generate QR code image from payload
     */
    public BufferedImage generateQRCode(String payload) {
        try {
            MultiFormatWriter writer = new MultiFormatWriter();
            BitMatrix bitMatrix = writer.encode(payload, BarcodeFormat.QR_CODE, QR_WIDTH, QR_HEIGHT);
            return MatrixToImageWriter.toBufferedImage(bitMatrix);
        } catch (WriterException e) {
            throw new RuntimeException("Error generating QR code: " + e.getMessage(), e);
        }
    }
    
    /**
     * Generate QR code and return as byte array
     */
    public byte[] generateQRCodeImage(String payload) {
        try {
            BufferedImage qrImage = generateQRCode(payload);
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            javax.imageio.ImageIO.write(qrImage, "png", baos);
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Error converting QR to image bytes: " + e.getMessage(), e);
        }
    }
    
    /**
     * Verify QR code signature (for security)
     */
    public boolean verifyQRSignature(String payload, String signature) {
        try {
            String calculatedSignature = generateHMAC(payload);
            return calculatedSignature.equals(signature);
        } catch (Exception e) {
            return false;
        }
    }
    
    /**
     * Generate HMAC-SHA256 signature for payload
     */
    private String generateHMAC(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKeySpec = new SecretKeySpec(SECRET_KEY.getBytes(), "HmacSHA256");
            mac.init(secretKeySpec);
            byte[] hmacBytes = mac.doFinal(data.getBytes());
            return Base64.getEncoder().encodeToString(hmacBytes);
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            throw new RuntimeException("Error generating HMAC: " + e.getMessage(), e);
        }
    }
    
    /**
     * Round double to specified decimal places
     */
    private double round(double value, int places) {
        if (places < 0) throw new IllegalArgumentException();
        long factor = (long) Math.pow(10, places);
        return (double) Math.round(value * factor) / factor;
    }
}
