package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    // --- PUTHUSA ITHA ADD PANNUNGA ---
    @Autowired
    private DeliveryPartnerRepository deliveryPartnerRepository;

    /**
     * Customer registration-kaga
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Username is already taken!");
        }
        
        // Customer account create pannurom
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("ROLE_CUSTOMER"); // Default role
        User savedUser = userRepository.save(user);
        
        savedUser.setPassword(null); // Response-la password anupa vendam
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    /**
     * Customer and Admin login-kaga (with proper password verification)
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsername());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            
            // Verify password using BCrypt
            if (passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                user.setPassword(null); // Ensure password is not sent to frontend
                return ResponseEntity.ok(user);
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
            }
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
        }
    }
    
    // --- ITHU THAAN PUTHU METHOD ---
    
    /**
     * Admin-nala oru puthu delivery partner account-a create panna
     */
    @PostMapping("/admin/create-partner")
    public ResponseEntity<?> createDeliveryPartner(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Username is already taken!");
        }

        // 1. User account-a create pannurom
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("ROLE_DELIVERY_PARTNER"); // Puthu role
        User savedUser = userRepository.save(user);

        // 2. Athu koodave, delivery_partners table-layum oru entry podurom
        DeliveryPartner partner = new DeliveryPartner();
        partner.setUser(savedUser);
        partner.setAvailable(false); // Initial-a avanga offline-la irupanga
        partner.setCurrentLatitude(0);
        partner.setCurrentLongitude(0);
        deliveryPartnerRepository.save(partner);

        savedUser.setPassword(null); // Password-a response-la anupa vendam
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    /**
     * Get all users (for admin stats)
     */
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        // Remove passwords
        users.forEach(user -> user.setPassword(null));
        return ResponseEntity.ok(users);
    }

    /**
     * Get current logged-in user (for session check)
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestParam(required = false) String username) {
        // If username from session/cookie is available
        if (username != null && !username.isEmpty()) {
            Optional<User> userOptional = userRepository.findByUsername(username);
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                user.setPassword(null);
                return ResponseEntity.ok(user);
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
    }

    /**
     * Get user profile by username
     */
    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile(@RequestParam String username) {
        Optional<User> userOptional = userRepository.findByUsername(username);
        
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            user.setPassword(null); // Don't send password
            return ResponseEntity.ok(user);
        }
        
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
    }

    /**
     * Update user profile
     */
    @PutMapping("/profile/{username}")
    public ResponseEntity<?> updateUserProfile(
            @PathVariable String username, 
            @RequestBody User updatedUser) {
        
        Optional<User> userOptional = userRepository.findByUsername(username);
        
        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }
        
        User existingUser = userOptional.get();
        
        // Update only allowed fields
        existingUser.setFullName(updatedUser.getFullName());
        existingUser.setPhoneNo(updatedUser.getPhoneNo());
        existingUser.setAddress(updatedUser.getAddress());
        
        // Email can be updated if provided
        if (updatedUser.getEmail() != null && !updatedUser.getEmail().isEmpty()) {
            existingUser.setEmail(updatedUser.getEmail());
        }
        
        User savedUser = userRepository.save(existingUser);
        savedUser.setPassword(null); // Don't send password
        
        return ResponseEntity.ok(savedUser);
    }

    /**
     * Change password endpoint for all users (Customer, Admin, Delivery Partner)
     */
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest request) {
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());
        
        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }
        
        User user = userOptional.get();
        
        // Verify current password
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Current password is incorrect");
        }
        
        // Validate new password
        if (request.getNewPassword() == null || request.getNewPassword().length() < 6) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("New password must be at least 6 characters");
        }
        
        // Update password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        
        return ResponseEntity.ok("Password changed successfully");
    }
}