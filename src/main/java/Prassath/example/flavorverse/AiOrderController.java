package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.Optional;

/**
 * REST Controller for AI-Powered Order Assistant
 * Handles automated order operations via natural language commands
 */
@RestController
@RequestMapping("/api/ai/order")
public class AiOrderController {

    @Autowired
    private AiOrderAssistant aiOrderAssistant;

    @Autowired
    private UserRepository userRepository;

    /**
     * Process natural language order command
     * 
     * POST /api/ai/order/process
     * Body: {
     *   "command": "Order 2 biryani and 1 dosa",
     *   "restaurantId": 1,
     *   "language": "kovai"
     * }
     */
    @PostMapping("/process")
    public Mono<ResponseEntity<OrderAssistantResponse>> processOrderCommand(
            @RequestBody OrderCommandRequest request) {
        
        // Get userId from request (frontend sessionStorage la irundhu varum)
        Long userId = request.getUserId();
        
        if (userId == null) {
            return Mono.just(ResponseEntity.status(401).body(
                new OrderAssistantResponse("error", false, "User not authenticated", null)
            ));
        }

        // Verify user exists in database
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Mono.just(ResponseEntity.status(401).body(
                new OrderAssistantResponse("error", false, "User not found", null)
            ));
        }

        // Process command via AI
        return aiOrderAssistant.processCommand(
            request.getCommand(),
            userId,
            request.getRestaurantId(),
            request.getLanguage() != null ? request.getLanguage() : "kovai"
        ).map(ResponseEntity::ok);
    }

    /**
     * Quick action endpoints for common operations
     */

    // Quick track latest order
    @GetMapping("/track/latest")
    public Mono<ResponseEntity<OrderAssistantResponse>> trackLatestOrder(
            @RequestParam Long userId,
            @RequestParam(required = false, defaultValue = "kovai") String language) {
        
        if (userId == null) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        String command = language.equalsIgnoreCase("kovai") 
            ? "Enna aachu en order ku?" 
            : "Track my latest order";

        return aiOrderAssistant.processCommand(command, userId, null, language)
            .map(ResponseEntity::ok);
    }

    // Quick cancel latest order
    @PostMapping("/cancel/latest")
    public Mono<ResponseEntity<OrderAssistantResponse>> cancelLatestOrder(
            @RequestParam Long userId,
            @RequestParam(required = false, defaultValue = "kovai") String language,
            @RequestParam(required = false, defaultValue = "Changed mind") String reason) {
        
        if (userId == null) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        String command = language.equalsIgnoreCase("kovai")
            ? "Order vendam machi. Reason: " + reason
            : "Cancel my order. Reason: " + reason;

        return aiOrderAssistant.processCommand(command, userId, null, language)
            .map(ResponseEntity::ok);
    }

    // Quick submit review
    @PostMapping("/review/submit")
    public Mono<ResponseEntity<OrderAssistantResponse>> submitQuickReview(
            @RequestBody ReviewSubmitRequest reviewRequest) {
        
        Long userId = reviewRequest.getUserId();
        if (userId == null) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Mono.just(ResponseEntity.status(401).build());
        }

        String language = reviewRequest.getLanguage() != null ? reviewRequest.getLanguage() : "kovai";
        
        String command = String.format(
            "Review: %d stars. %s",
            reviewRequest.getRating(),
            reviewRequest.getComment()
        );

        return aiOrderAssistant.processCommand(command, userId, null, language)
            .map(ResponseEntity::ok);
    }
}

/**
 * Request DTOs
 */
class OrderCommandRequest {
    private String command;
    private Long restaurantId;
    private String language;
    private Long userId; // User ID from sessionStorage

    public String getCommand() { return command; }
    public void setCommand(String command) { this.command = command; }
    
    public Long getRestaurantId() { return restaurantId; }
    public void setRestaurantId(Long restaurantId) { this.restaurantId = restaurantId; }
    
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}

class ReviewSubmitRequest {
    private int rating;
    private String comment;
    private String language;
    private Long userId; // User ID from sessionStorage

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}
