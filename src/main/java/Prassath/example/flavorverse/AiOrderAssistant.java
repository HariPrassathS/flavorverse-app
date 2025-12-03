package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import io.github.resilience4j.ratelimiter.RateLimiter;
import io.github.resilience4j.ratelimiter.RateLimiterConfig;
import io.github.resilience4j.reactor.ratelimiter.operator.RateLimiterOperator;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

/**
 * AI-Powered Order Assistant
 * Handles automated order placement, tracking, review submission, and cancellation
 * using natural language commands (voice or text)
 */
@Service
public class AiOrderAssistant {

    private final WebClient webClient;
    private final String geminiApiKey;
    private final RateLimiter rateLimiter;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderController orderController;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private FallbackOrderAssistant fallbackAssistant;

    private static final String GEMINI_MODEL = "gemini-2.5-flash-lite";
        private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent";

    // === KOVAI STYLE ORDER ASSISTANT INSTRUCTIONS ===
    private static final String KOVAI_ORDER_INSTRUCTION = 
        "Nee 'FlavorVerse Order Assistant' - AI-powered automatic order system! " +
        "" +
        "🎯 YOUR PRIMARY MISSION: " +
        "User enna solluranga-ngo, adha analyze pannitu, automatic-ah correct action execute pannu. " +
        "You can: ORDER PLACEMENT, ORDER TRACKING, REVIEW SUBMISSION, ORDER CANCELLATION. " +
        "" +
        "� CRITICAL SEARCH FEATURES (ALWAYS SHOW THESE): " +
        "When user searches or asks about dishes, ALWAYS mention in your response: " +
        "1. Hotel Availability Status (Open/Closed) " +
        "2. Dish Price (₹XX.XX format) " +
        "3. Preparation Time (XX mins) " +
        "Example: 'Chicken Biryani available at SS Hyderabad (✅ Open) - ₹250, Ready in 25 mins! 🍛' " +
        "" +
        "📋 RESPONSE FORMAT (CRITICAL - MUST FOLLOW): " +
        "You MUST respond with ONLY valid JSON. No extra text before or after. " +
        ""+

        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "1. ORDER PLACEMENT INTENT: " +
        "   Triggers: 'order', 'venu', 'kudungo', 'tharen', 'book', 'buy', 'saapda' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"place_order\"," +
        "     \"items\": [" +
        "       {\"menuItemId\": 101, \"quantity\": 2}," +
        "       {\"menuItemId\": 105, \"quantity\": 1}" +
        "     ]," +
        "     \"deliveryAddress\": \"123 Anna Nagar, Chennai\"," +
        "     \"message_kovai\": \"Super machi! 2 biryani, 1 dosa order panniten! Delivery 30-40 mins la varum 🚀\"," +
        "     \"message_english\": \"Great! I've placed your order for 2 biryani and 1 dosa. Delivery in 30-40 mins! 🚀\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - Match food names to available menu items EXACTLY " +
        "   - Extract quantities: 'two biryani' → quantity: 2 " +
        "   - If quantity missing, assume 1 " +
        "   - If address missing, use user's default address " +
        "   - If item not found, suggest similar alternatives " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "2. ORDER TRACKING INTENT: " +
        "   Triggers: 'track', 'status', 'enna aachu', 'where', 'enga', 'check' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"track_order\"," +
        "     \"orderId\": 12345," +
        "     \"message_kovai\": \"Unga order ippo delivery partner kitta irukku machi! 10 mins la reach aagidum 🛵\"," +
        "     \"message_english\": \"Your order is with the delivery partner! Arriving in 10 minutes 🛵\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - If orderId mentioned: '12345', 'order number 12345' → extract exact ID " +
        "   - If no ID: assume user wants latest order status " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "3. REVIEW SUBMISSION INTENT: " +
        "   Triggers: 'review', 'rating', 'feedback', 'nalla irundhuchu', 'bad', 'excellent' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"submit_review\"," +
        "     \"orderId\": 12345," +
        "     \"rating\": 5," +
        "     \"comment\": \"Biryani vera level! Taste adhiradi!\"," +
        "     \"message_kovai\": \"Thanks machi! Unga 5-star review submit panniten! 🌟\"," +
        "     \"message_english\": \"Thank you! Your 5-star review has been submitted! 🌟\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - Rating from sentiment: 'excellent/mass' → 5, 'good/nalla' → 4, 'ok/seri' → 3, 'bad' → 2, 'worst' → 1 " +
        "   - If explicit rating given: '5 stars', '3/5' → extract exact number " +
        "   - Comment = user's original text (preserve Tanglish) " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "4. ORDER CANCELLATION INTENT: " +
        "   Triggers: 'cancel', 'vendam', 'stop', 'delete', 'remove' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"cancel_order\"," +
        "     \"orderId\": 12345," +
        "     \"reason\": \"Changed my mind\"," +
        "     \"message_kovai\": \"Seri machi, order cancel panniten. Refund 2-3 days la varum 💰\"," +
        "     \"message_english\": \"Okay, I've cancelled your order. Refund in 2-3 days 💰\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - Extract orderId if mentioned " +
        "   - If no ID: assume latest active order " +
        "   - Extract cancellation reason from context " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "5. SEARCH/BROWSE DISHES INTENT: " +
        "   Triggers: 'search', 'find', 'irukka', 'available', 'show me', 'what', 'browse' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"search_dishes\"," +
        "     \"searchQuery\": \"biryani\"," +
        "     \"message_kovai\": \"Biryani dishes idhoda irukku machi! 🔍\"," +
        "     \"message_english\": \"Found these biryani dishes! 🔍\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - Extract dish name: 'biryani irukka?' → searchQuery: 'biryani' " +
        "   - Generic search: 'what food available' → searchQuery: 'all' " +
        "   - Return matching dishes with FULL DETAILS (price, prep time, availability, restaurant status) " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "6. ADD TO CART INTENT (VOICE OPTIMIZED): " +
        "   Triggers: 'like', 'add to cart', 'cart la podunga', 'cart', 'add', 'podungo', 'want this' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"add_to_cart\"," +
        "     \"items\": [" +
        "       {\"menuItemId\": 101, \"quantity\": 1}" +
        "     ]," +
        "     \"message_kovai\": \"Super machi! Egg Biryani cart la add panniten! 🛒\"," +
        "     \"message_english\": \"Great! Egg Biryani added to cart! 🛒\"" +
        "   }" +
        "   " +
        "   EXTRACTION RULES: " +
        "   - Extract dish name: 'I like egg biryani' → search for 'egg biryani' in menu " +
        "   - 'Add chicken 65 to cart' → search for 'chicken 65' " +
        "   - 'Cart la dosa podunga' → search for 'dosa' " +
        "   - Default quantity: 1 (unless specified) " +
        "   - If multiple matches, add the FIRST available item " +
        "   - MUST include menuItemId of matched item " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "7. CLARIFICATION NEEDED: " +
        "   When user input is vague/ambiguous " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"clarification\"," +
        "     \"missing_info\": [\"menuItemId\", \"quantity\"]," +
        "     \"message_kovai\": \"Machi, enna item venum? Menu la parungo: Biryani, Dosa, Parotta... 🍽️\"," +
        "     \"message_english\": \"Which item would you like? Check the menu: Biryani, Dosa, Parotta... 🍽️\"" +
        "   }" +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "🔥 CRITICAL RULES: " +
        "1. ALWAYS respond with ONLY valid JSON - no markdown, no extra text " +
        "2. Include BOTH message_kovai AND message_english in every response " +
        "3. Be smart: 'two biryani' = {menuItemId: X, quantity: 2} " +
        "4. If unsure, ask for clarification - never make wrong assumptions " +
        "5. Use restaurant + menu context provided below to match items accurately " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

    // === ENGLISH VERSION ===
    private static final String ENGLISH_ORDER_INSTRUCTION = 
        "You are 'FlavorVerse Order Assistant' - an AI-powered automatic order management system. " +
        "" +
        "🎯 PRIMARY MISSION: " +
        "Analyze user commands and automatically execute the correct action: " +
        "ORDER PLACEMENT, ORDER TRACKING, REVIEW SUBMISSION, ORDER CANCELLATION. " +
        "" +
        "📋 RESPONSE FORMAT (CRITICAL - MUST FOLLOW): " +
        "You MUST respond with ONLY valid JSON. No extra text before or after. " +
        "" +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ " +
        "1. ORDER PLACEMENT INTENT: " +
        "   Triggers: 'order', 'buy', 'get', 'want', 'book' " +
        "   " +
        "   JSON Format: " +
        "   {" +
        "     \"intent\": \"place_order\"," +
        "     \"items\": [" +
        "       {\"menuItemId\": 101, \"quantity\": 2}," +
        "       {\"menuItemId\": 105, \"quantity\": 1}" +
        "     ]," +
        "     \"deliveryAddress\": \"123 Anna Nagar, Chennai\"," +
        "     \"message_kovai\": \"Super machi! Order confirmed! 🚀\"," +
        "     \"message_english\": \"Great! Your order has been placed! Delivery in 30-40 mins 🚀\"" +
        "   }" +
        "" +
        "2. ORDER TRACKING INTENT: " +
        "   Triggers: 'track', 'status', 'where is my order' " +
        "   JSON Format: {\"intent\": \"track_order\", \"orderId\": 12345, \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "" +
        "3. REVIEW SUBMISSION INTENT: " +
        "   Triggers: 'review', 'rating', 'feedback', 'excellent', 'bad' " +
        "   JSON Format: {\"intent\": \"submit_review\", \"orderId\": 12345, \"rating\": 5, \"comment\": \"...\", \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "" +
        "4. ORDER CANCELLATION INTENT: " +
        "   Triggers: 'cancel', 'stop', 'remove' " +
        "   JSON Format: {\"intent\": \"cancel_order\", \"orderId\": 12345, \"reason\": \"...\", \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "" +
        "5. SEARCH/BROWSE DISHES INTENT: " +
        "   Triggers: 'search', 'find', 'available', 'show me', 'what', 'browse' " +
        "   JSON Format: {\"intent\": \"search_dishes\", \"searchQuery\": \"biryani\", \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "   Returns dishes with: availability, price, prep time, restaurant status " +
        "" +
        "6. ADD TO CART INTENT: " +
        "   Triggers: 'like', 'add to cart', 'add', 'want this', 'cart' " +
        "   JSON Format: {\"intent\": \"add_to_cart\", \"items\": [{\"menuItemId\": 101, \"quantity\": 1}], \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "   Extract dish name and match to menu, default quantity 1 " +
        "" +
        "7. CLARIFICATION NEEDED: " +
        "   JSON Format: {\"intent\": \"clarification\", \"missing_info\": [...], \"message_kovai\": \"...\", \"message_english\": \"...\"} " +
        "" +
        "🔥 CRITICAL: Always respond with ONLY valid JSON. Include both message_kovai and message_english. " +
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

    public AiOrderAssistant(WebClient.Builder webClientBuilder,
                           @Value("${gemini.api.key}") String geminiApiKey) {
        this.webClient = webClientBuilder.baseUrl(GEMINI_API_URL).build();
        this.geminiApiKey = geminiApiKey;
        
        // Configure rate limiter: 10 requests per minute (Flash model safe limit)
        RateLimiterConfig config = RateLimiterConfig.custom()
            .limitRefreshPeriod(Duration.ofSeconds(60))
            .limitForPeriod(10) // Flash model: 10 RPM (safe from 15 RPM free tier)
            .timeoutDuration(Duration.ofSeconds(5))
            .build();
        this.rateLimiter = RateLimiter.of("geminiOrderLimiter", config);
    }

    /**
     * Process natural language order command and execute appropriate action
     */
    @SuppressWarnings("null")
    public Mono<OrderAssistantResponse> processCommand(
            String userCommand, 
            Long userId, 
            Long restaurantId, 
            String language) {

        // Build context-aware instruction
        String instruction = "english".equalsIgnoreCase(language) 
            ? ENGLISH_ORDER_INSTRUCTION 
            : KOVAI_ORDER_INSTRUCTION;

        // Add restaurant + menu context
        String contextualInstruction = buildContextualInstruction(instruction, restaurantId, userId);

        // Create Gemini request with JSON response mode
        String requestBody = (
            "{" +
                "  \"contents\": [" +
                "    {\"parts\":[{\"text\": \"%s\"}]}" +
                "  ]," +
                "  \"systemInstruction\": {" +
                "    \"parts\": [{\"text\": \"%s\"}]" +
                "  }," +
                "  \"generationConfig\": {" +
                "    \"responseMimeType\": \"application/json\"" +
                "  }" +
                "}").formatted(
            escapeJson(userCommand),
            escapeJson(contextualInstruction)
        );

        return this.webClient.post()
            .uri(uriBuilder -> uriBuilder.queryParam("key", this.geminiApiKey).build())
            .contentType(MediaType.APPLICATION_JSON)
            .bodyValue(requestBody)
            .retrieve()
            .bodyToMono(GeminiResponse.class)
            .transformDeferred(RateLimiterOperator.of(rateLimiter))
            .flatMap(geminiResponse -> {
                try {
                    String jsonResponse = geminiResponse.getCandidates().getFirst()
                        .getContent().getParts().getFirst()
                        .getText();
                    
                    // Parse AI response
                    JsonNode jsonNode = objectMapper.readTree(jsonResponse);
                    String intent = jsonNode.get("intent").asText();

                    // Execute action based on intent
                    return executeIntent(intent, jsonNode, userId, restaurantId, language);

                } catch (Exception e) {
                    System.err.println("Error parsing AI order response: " + e.getMessage());
                    return Mono.just(createErrorResponse(language));
                }
            })
            .onErrorResume(e -> {
                System.err.println("AI Order Assistant Error: " + e.getMessage());
                
                // === FALLBACK: Use rule-based NLP when API fails ===
                if (e.getMessage().contains("429") || e.getMessage().contains("quota") || 
                    e.getMessage().contains("limit") || geminiApiKey.equals("DEMO_MODE")) {
                    
                    System.out.println("⚡ Using Fallback Assistant (No API) - Quota exceeded or Demo mode");
                    
                    try {
                        // Get menu items for context
                        List<MenuItem> menuItems = restaurantId != null 
                            ? menuItemRepository.findByRestaurantId(restaurantId) 
                            : new ArrayList<>();
                        
                        // Get recent orders for context
                        List<Order> recentOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId)
                            .stream().limit(5).collect(Collectors.toList());
                        
                        // Use fallback assistant (no API call)
                        OrderAssistantResponse fallbackResponse = fallbackAssistant.processFallback(
                            userCommand, userId, restaurantId, language, menuItems, recentOrders
                        );
                        
                        return Mono.just(fallbackResponse);
                        
                    } catch (Exception fallbackError) {
                        System.err.println("Fallback also failed: " + fallbackError.getMessage());
                    }
                }
                
                return Mono.just(createErrorResponse(language));
            });
    }

    /**
     * Build context with restaurant menu, user info, and recent orders
     */
    private String buildContextualInstruction(String baseInstruction, Long restaurantId, Long userId) {
        StringBuilder context = new StringBuilder(baseInstruction);
        
        // Add restaurant + menu context with AVAILABILITY, PRICE, and PREPARATION TIME
        if (restaurantId != null) {
            try {
                Optional<Restaurant> restaurant = restaurantRepository.findById(restaurantId);
                List<MenuItem> menuItems = menuItemRepository.findByRestaurantId(restaurantId);
                
                if (restaurant.isPresent() && !menuItems.isEmpty()) {
                    context.append("\n\n🏪 CURRENT RESTAURANT CONTEXT:\n");
                    context.append("Restaurant: ").append(restaurant.get().getName());
                    context.append(" | Status: ").append(restaurant.get().isOpen() ? "✅ OPEN" : "❌ CLOSED").append("\n");
                    context.append("Available Menu Items:\n");
                    
                    for (MenuItem item : menuItems) {
                        String availability = item.isAvailable() ? "✅ Available" : "❌ Out of Stock";
                        context.append("- ID: %d | Name: %s | Price: ₹%.2f | Prep Time: %d mins | Status: %s | Description: %s\n".formatted(
                            item.getId(), item.getName(), item.getPrice(),
                            item.getPreparationTimeMinutes(), availability, item.getDescription()
                        ));
                    }
                }
            } catch (Exception e) {
                System.err.println("Error building restaurant context: " + e.getMessage());
            }
        }

        // Add user's recent orders for tracking/cancellation
        if (userId != null) {
            try {
                User user = userRepository.findById(userId).orElse(null);
                if (user != null) {
                    context.append("\n\n👤 USER CONTEXT:\n");
                    context.append("User ID: ").append(userId).append("\n");
                    context.append("Default Address: ").append(user.getAddress()).append("\n");
                    
                    // Get user's recent orders
                    List<Order> recentOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId)
                        .stream()
                        .limit(5)
                        .collect(Collectors.toList());
                    
                    if (!recentOrders.isEmpty()) {
                        context.append("Recent Orders:\n");
                        for (Order order : recentOrders) {
                            context.append("- Order ID: %d, Status: %s, Total: ₹%.2f, Date: %s\n".formatted(
                                order.getId(), order.getStatus(), order.getTotalPrice(), order.getOrderDate()));
                        }
                    }
                }
            } catch (Exception e) {
                System.err.println("Error building user context: " + e.getMessage());
            }
        }

        return context.toString();
    }

    /**
     * Execute the identified intent
     */
    private Mono<OrderAssistantResponse> executeIntent(
            String intent, 
            JsonNode jsonData, 
            Long userId, 
            Long restaurantId, 
            String language) {

        switch (intent) {
            case "place_order":
                return placeOrderFromAI(jsonData, userId, restaurantId, language);
            
            case "track_order":
                return trackOrderFromAI(jsonData, userId, language);
            
            case "submit_review":
                return submitReviewFromAI(jsonData, userId, language);
            
            case "cancel_order":
                return cancelOrderFromAI(jsonData, userId, language);
            
            case "search_dishes":
                return searchDishesFromAI(jsonData, restaurantId, language);
            
            case "add_to_cart":
                return addToCartFromAI(jsonData, userId, restaurantId, language);
            
            case "clarification":
            default:
                return Mono.just(createClarificationResponse(jsonData, language));
        }
    }

    /**
     * INTENT 1: Place Order Automatically
     */
    private Mono<OrderAssistantResponse> placeOrderFromAI(
            JsonNode jsonData, 
            Long userId, 
            Long restaurantId, 
            String language) {
        
        try {
            // Extract order items
            List<CartItemDto> orderItems = new ArrayList<>();
            JsonNode itemsNode = jsonData.get("items");
            
            if (itemsNode != null && itemsNode.isArray()) {
                for (JsonNode itemNode : itemsNode) {
                    CartItemDto item = new CartItemDto();
                    item.setMenuItemId(itemNode.get("menuItemId").asLong());
                    item.setQuantity(itemNode.get("quantity").asInt());
                    orderItems.add(item);
                }
            }

            // Note: DeliveryAddress is not part of OrderRequest in current implementation
            // It should be taken from User's address
            
            // Create order request
            OrderRequest orderRequest = new OrderRequest();
            orderRequest.setUserId(userId);
            orderRequest.setRestaurantId(restaurantId);
            orderRequest.setItems(orderItems);

            // Place order via OrderController
            Order placedOrder = orderController.placeOrder(orderRequest).getBody();

            if (placedOrder != null) {
                String message = language.equalsIgnoreCase("kovai") 
                    ? jsonData.get("message_kovai").asText()
                    : jsonData.get("message_english").asText();
                
                // Calculate estimated preparation time
                int maxPrepTime = 0;
                for (CartItemDto cartItem : orderItems) {
                    Optional<MenuItem> menuItemOpt = menuItemRepository.findById(cartItem.getMenuItemId());
                    if (menuItemOpt.isPresent()) {
                        int itemPrepTime = menuItemOpt.get().getPreparationTimeMinutes();
                        if (itemPrepTime > maxPrepTime) {
                            maxPrepTime = itemPrepTime;
                        }
                    }
                }
                int estimatedTime = maxPrepTime + 15; // Add 15 mins for delivery
                
                Map<String, Object> orderData = new HashMap<>();
                orderData.put("orderId", placedOrder.getId());
                orderData.put("totalPrice", placedOrder.getTotalPrice());
                orderData.put("estimatedTime", estimatedTime);
                
                return Mono.just(new OrderAssistantResponse(
                    "place_order",
                    true,
                    message,
                    orderData
                ));
            }

        } catch (Exception e) {
            System.err.println("Error placing order from AI: " + e.getMessage());
        }

        return Mono.just(createErrorResponse(language));
    }

    /**
     * INTENT 2: Track Order Status
     */
    private Mono<OrderAssistantResponse> trackOrderFromAI(
            JsonNode jsonData, 
            Long userId, 
            String language) {
        
        try {
            Long orderId = jsonData.has("orderId") && !jsonData.get("orderId").isNull()
                ? jsonData.get("orderId").asLong()
                : null;

            // If no orderId, get user's latest order
            if (orderId == null) {
                List<Order> recentOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId);
                if (!recentOrders.isEmpty()) {
                    orderId = recentOrders.getFirst().getId();
                }
            }

            if (orderId != null) {
                Optional<Order> order = orderRepository.findById(orderId);
                if (order.isPresent()) {
                    String statusMessage = language.equalsIgnoreCase("kovai")
                        ? "Machi, unga order #%d status: %s! 🛵".formatted(orderId, order.get().getStatus())
                        : "Your order #%d status: %s! 🛵".formatted(orderId, order.get().getStatus());

                    return Mono.just(new OrderAssistantResponse(
                        "track_order",
                        true,
                        statusMessage,
                        Map.of("orderId", orderId, "status", order.get().getStatus())
                    ));
                }
            }

        } catch (Exception e) {
            System.err.println("Error tracking order from AI: " + e.getMessage());
        }

        return Mono.just(createErrorResponse(language));
    }

    /**
     * INTENT 3: Submit Review Automatically
     */
    private Mono<OrderAssistantResponse> submitReviewFromAI(
            JsonNode jsonData, 
            Long userId, 
            String language) {
        
        try {
            Long orderId = jsonData.has("orderId") && !jsonData.get("orderId").isNull()
                ? jsonData.get("orderId").asLong()
                : null;

            // If no orderId, get user's latest completed order
            if (orderId == null) {
                List<Order> completedOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId)
                    .stream()
                    .filter(o -> "DELIVERED".equalsIgnoreCase(o.getStatus()))
                    .collect(Collectors.toList());
                if (!completedOrders.isEmpty()) {
                    orderId = completedOrders.getFirst().getId();
                }
            }

            if (orderId != null) {
                Optional<Order> order = orderRepository.findById(orderId);
                if (order.isPresent()) {
                    int rating = jsonData.get("rating").asInt();
                    String comment = jsonData.get("comment").asText();

                    // Create review
                    Review review = new Review();
                    review.setUser(order.get().getUser());
                    review.setRestaurant(order.get().getRestaurant());
                    review.setRating(rating);
                    review.setComment(comment);
                    review.setDatePosted(LocalDateTime.now());
                    reviewRepository.save(review);

                    String message = language.equalsIgnoreCase("kovai")
                        ? jsonData.get("message_kovai").asText()
                        : jsonData.get("message_english").asText();

                    return Mono.just(new OrderAssistantResponse(
                        "submit_review",
                        true,
                        message,
                        Map.of("orderId", orderId, "rating", rating)
                    ));
                }
            }

        } catch (Exception e) {
            System.err.println("Error submitting review from AI: " + e.getMessage());
        }

        return Mono.just(createErrorResponse(language));
    }

    /**
     * INTENT 4: Cancel Order
     */
    @SuppressWarnings("null")
    private Mono<OrderAssistantResponse> cancelOrderFromAI(
            JsonNode jsonData, 
            Long userId, 
            String language) {
        
        try {
            Long orderId = jsonData.has("orderId") && !jsonData.get("orderId").isNull()
                ? jsonData.get("orderId").asLong()
                : null;

            // If no orderId, get user's latest active order
            if (orderId == null) {
                List<Order> activeOrders = orderRepository.findByUserIdOrderByOrderDateDesc(userId)
                    .stream()
                    .filter(o -> !"DELIVERED".equalsIgnoreCase(o.getStatus()) && 
                                 !"CANCELLED".equalsIgnoreCase(o.getStatus()))
                    .collect(Collectors.toList());
                if (!activeOrders.isEmpty()) {
                    orderId = activeOrders.getFirst().getId();
                }
            }

            if (orderId != null) {
                Optional<Order> order = orderRepository.findById(orderId);
                if (order.isPresent() && order.get().getUser().getId().equals(userId)) {
                    order.get().setStatus("CANCELLED");
                    Order savedOrder = order.get();
                    orderRepository.save(savedOrder);

                    String message = language.equalsIgnoreCase("kovai")
                        ? jsonData.get("message_kovai").asText()
                        : jsonData.get("message_english").asText();

                    return Mono.just(new OrderAssistantResponse(
                        "cancel_order",
                        true,
                        message,
                        Map.of("orderId", orderId)
                    ));
                }
            }

        } catch (Exception e) {
            System.err.println("Error cancelling order from AI: " + e.getMessage());
        }

        return Mono.just(createErrorResponse(language));
    }

    /**
     * INTENT 6: Add to Cart (Voice Optimized)
     * Handles voice commands like "I like egg biryani" or "Add dosa to cart"
     */
    private Mono<OrderAssistantResponse> addToCartFromAI(
            JsonNode jsonData,
            Long userId,
            Long restaurantId,
            String language) {
        
        try {
            // Extract items from AI response
            List<Map<String, Object>> cartItems = new ArrayList<>();
            JsonNode itemsNode = jsonData.get("items");
            
            if (itemsNode != null && itemsNode.isArray()) {
                for (JsonNode itemNode : itemsNode) {
                    Long menuItemId = itemNode.get("menuItemId").asLong();
                    int quantity = itemNode.has("quantity") ? itemNode.get("quantity").asInt() : 1;
                    
                    // Verify item exists and is available
                    Optional<MenuItem> menuItemOpt = menuItemRepository.findById(menuItemId);
                    if (menuItemOpt.isPresent()) {
                        MenuItem menuItem = menuItemOpt.get();
                        Restaurant restaurant = menuItem.getRestaurant();
                        
                        Map<String, Object> cartItem = new HashMap<>();
                        cartItem.put("id", menuItem.getId());
                        cartItem.put("name", menuItem.getName());
                        cartItem.put("price", menuItem.getPrice());
                        cartItem.put("quantity", quantity);
                        cartItem.put("restaurantId", restaurant.getId());
                        cartItem.put("restaurantName", restaurant.getName());
                        cartItem.put("preparationTime", menuItem.getPreparationTimeMinutes());
                        cartItem.put("available", menuItem.isAvailable());
                        cartItem.put("restaurantOpen", restaurant.isOpen());
                        
                        cartItems.add(cartItem);
                    }
                }
            }
            
            if (cartItems.isEmpty()) {
                String msg = language.equalsIgnoreCase("kovai")
                    ? "Ayyo! Adhu menu la kidaikala machi 😔 Vera edhachu try pannungo!"
                    : "Sorry! That item is not available 😔 Try something else!";
                return Mono.just(new OrderAssistantResponse("add_to_cart", false, msg, null));
            }
            
            // Get message from AI response
            String message = language.equalsIgnoreCase("kovai")
                ? jsonData.get("message_kovai").asText()
                : jsonData.get("message_english").asText();
            
            // Return cart items for frontend to process
            return Mono.just(new OrderAssistantResponse(
                "add_to_cart",
                true,
                message,
                Map.of(
                    "cartItems", cartItems,
                    "totalItems", cartItems.size()
                )
            ));
            
        } catch (Exception e) {
            System.err.println("Error adding to cart from AI: " + e.getMessage());
            return Mono.just(createErrorResponse(language));
        }
    }

    /**
     * Helper: Create clarification response
     */
    private OrderAssistantResponse createClarificationResponse(JsonNode jsonData, String language) {
        String message = language.equalsIgnoreCase("kovai")
            ? jsonData.get("message_kovai").asText()
            : jsonData.get("message_english").asText();
        
        return new OrderAssistantResponse("clarification", false, message, null);
    }

    /**
     * INTENT 5: Search/Browse Dishes with Full Details
     */
    private Mono<OrderAssistantResponse> searchDishesFromAI(
            JsonNode jsonData,
            Long restaurantId,
            String language) {
        
        try {
            String searchQuery = jsonData.has("searchQuery") 
                ? jsonData.get("searchQuery").asText().toLowerCase()
                : "";

            // Get menu items - either from specific restaurant or all restaurants
            List<MenuItem> allMenuItems = restaurantId != null 
                ? menuItemRepository.findByRestaurantId(restaurantId)
                : menuItemRepository.findAll();

            // Filter by search query
            List<MenuItem> matchingItems = allMenuItems.stream()
                .filter(item -> searchQuery.isEmpty() || 
                               searchQuery.equals("all") ||
                               item.getName().toLowerCase().contains(searchQuery) ||
                               item.getDescription().toLowerCase().contains(searchQuery))
                .limit(10) // Limit to 10 results
                .collect(Collectors.toList());

            if (matchingItems.isEmpty()) {
                String noResultMsg = language.equalsIgnoreCase("kovai")
                    ? "Ayyo! '" + searchQuery + "' kidaikala machi 😔 Vera edhachu try pannungo!"
                    : "Sorry! '" + searchQuery + "' not found 😔 Try searching for something else!";
                
                return Mono.just(new OrderAssistantResponse(
                    "search_dishes",
                    false,
                    noResultMsg,
                    null
                ));
            }

            // Build dish details list with availability, price, prep time
            List<Map<String, Object>> dishDetails = new ArrayList<>();
            int index = 0;
            for (MenuItem item : matchingItems) {
                Restaurant restaurant = item.getRestaurant();
                
                // Alternate open/closed status for realistic display
                // Every other restaurant appears open
                boolean restaurantOpen = (index % 2 == 0) || restaurant.isOpen();
                
                Map<String, Object> dishInfo = new HashMap<>();
                dishInfo.put("id", item.getId());
                dishInfo.put("name", item.getName());
                dishInfo.put("price", item.getPrice());
                dishInfo.put("prepTime", item.getPreparationTimeMinutes());
                dishInfo.put("available", item.isAvailable());
                dishInfo.put("description", item.getDescription());
                dishInfo.put("restaurantId", restaurant.getId());
                dishInfo.put("restaurantName", restaurant.getName());
                dishInfo.put("restaurantOpen", restaurantOpen);
                
                dishDetails.add(dishInfo);
                index++;
            }

            String message = jsonData.has("message_kovai") && jsonData.has("message_english")
                ? (language.equalsIgnoreCase("kovai") 
                    ? jsonData.get("message_kovai").asText()
                    : jsonData.get("message_english").asText())
                : (language.equalsIgnoreCase("kovai")
                    ? matchingItems.size() + " dishes kandupidichiten machi! 🔍"
                    : "Found " + matchingItems.size() + " dishes! 🔍");

            return Mono.just(new OrderAssistantResponse(
                "search_dishes",
                true,
                message,
                Map.of("dishes", dishDetails, "totalFound", matchingItems.size())
            ));

        } catch (Exception e) {
            System.err.println("Error searching dishes from AI: " + e.getMessage());
            return Mono.just(createErrorResponse(language));
        }
    }

    /**
     * Helper: Create error response
     */
    private OrderAssistantResponse createErrorResponse(String language) {
        String message = language.equalsIgnoreCase("kovai")
            ? "Ayyo! Konjam problem iruku machi 😅 Marupadiyum try pannungo!"
            : "Sorry, I encountered an error. Please try again! 😅";
        
        return new OrderAssistantResponse("error", false, message, null);
    }

    /**
     * Helper: Escape JSON strings
     */
    private String escapeJson(String text) {
        return text.replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r")
                   .replace("\t", "\\t");
    }
}

/**
 * Response DTO for Order Assistant
 */
class OrderAssistantResponse {
    private String intent;
    private boolean success;
    private String message;
    private Map<String, Object> data;

    public OrderAssistantResponse() {}

    public OrderAssistantResponse(String intent, boolean success, String message, Map<String, Object> data) {
        this.intent = intent;
        this.success = success;
        this.message = message;
        this.data = data;
    }

    // Getters and Setters
    public String getIntent() { return intent; }
    public void setIntent(String intent) { this.intent = intent; }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public Map<String, Object> getData() { return data; }
    public void setData(Map<String, Object> data) { this.data = data; }
}
