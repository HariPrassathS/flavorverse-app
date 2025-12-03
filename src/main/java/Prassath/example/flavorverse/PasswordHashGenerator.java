package Prassath.example.flavorverse;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String password = "password123";
        String hash = encoder.encode(password);
        
        System.out.println("Password: " + password);
        System.out.println("BCrypt Hash: " + hash);
        System.out.println("Hash Length: " + hash.length());
        
        // Test if it matches
        boolean matches = encoder.matches(password, hash);
        System.out.println("Matches: " + matches);
        
        // Test with the hash from SQL
        String sqlHash = "$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG";
        boolean sqlMatches = encoder.matches(password, sqlHash);
        System.out.println("\nSQL Hash Test:");
        System.out.println("SQL Hash: " + sqlHash);
        System.out.println("SQL Matches: " + sqlMatches);
    }
}
