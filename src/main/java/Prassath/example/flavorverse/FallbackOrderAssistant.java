package Prassath.example.flavorverse;

import org.springframework.stereotype.Service;

import java.util.*;

/**
 * FALLBACK SERVICE - Works when Gemini API limit reached
 * Uses rule-based NLP + pattern matching (NO API calls)
 * Fully functional offline mode!
 */
@Service
public class FallbackOrderAssistant {

    /**
     * Process command using rule-based NLP (no AI API)
     */
    public OrderAssistantResponse processFallback(
            String userCommand,
            Long userId,
            Long restaurantId,
            String language,
            List<MenuItem> menuItems,
            List<Order> recentOrders) {

        String cmd = userCommand.toLowerCase().trim();

        // Detect intent by keywords
        if (isSearchIntent(cmd)) {
            return handleSearchIntent(cmd, language, menuItems);
        } else if (isAddToCartIntent(cmd)) {
            return handleAddToCartIntent(cmd, language, menuItems);
        } else if (isOrderIntent(cmd)) {
            return handleOrderIntent(cmd, userId, restaurantId, language, menuItems);
        } else if (isTrackIntent(cmd)) {
            return handleTrackIntent(cmd, language, recentOrders);
        } else if (isReviewIntent(cmd)) {
            return handleReviewIntent(cmd, language, recentOrders);
        } else if (isCancelIntent(cmd)) {
            return handleCancelIntent(cmd, language, recentOrders);
        } else {
            return handleClarification(language);
        }
    }

    // === INTENT DETECTION ===

    private boolean isOrderIntent(String cmd) {
        String[] orderKeywords = {"order", "venu", "kudungo", "tharen", "book", "buy", "saapda", "pannalam"};
        return containsAny(cmd, orderKeywords);
    }

    private boolean isTrackIntent(String cmd) {
        String[] trackKeywords = {"track", "status", "enna aachu", "where", "enga", "check", "paaru"};
        return containsAny(cmd, trackKeywords);
    }

    private boolean isReviewIntent(String cmd) {
        String[] reviewKeywords = {"review", "rating", "feedback", "stars", "nalla", "bad", "excellent", "mass"};
        return containsAny(cmd, reviewKeywords);
    }

    private boolean isCancelIntent(String cmd) {
        String[] cancelKeywords = {"cancel", "vendam", "stop", "delete", "remove", "venam"};
        return containsAny(cmd, cancelKeywords);
    }

    private boolean isSearchIntent(String cmd) {
        String[] searchKeywords = {"search", "find", "irukka", "available", "show", "what", "browse", "paaru", "kandu"};
        return containsAny(cmd, searchKeywords) && !isOrderIntent(cmd); // Must not be order intent
    }

    private boolean isAddToCartIntent(String cmd) {
        String[] cartKeywords = {"like", "add to cart", "cart la", "cart", "add", "podungo", "want this", "i want"};
        return containsAny(cmd, cartKeywords) && !isOrderIntent(cmd); // Must not be order intent
    }

    // === INTENT HANDLERS ===
    
    private OrderAssistantResponse handleSearchIntent(
            String cmd,
            String language,
            List<MenuItem> menuItems) {
        
        // Extract search query - find dish name in command
        String searchQuery = extractSearchQuery(cmd);
        
        // Filter matching items
        List<MenuItem> matchingItems = new ArrayList<>();
        for (MenuItem item : menuItems) {
            if (searchQuery.isEmpty() || 
                item.getName().toLowerCase().contains(searchQuery) ||
                (item.getDescription() != null && item.getDescription().toLowerCase().contains(searchQuery))) {
                matchingItems.add(item);
            }
        }
        
        if (matchingItems.isEmpty()) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Ayyo! '" + searchQuery + "' kidaikala machi 😔 Menu la parungo: " + getMenuItemNames(menuItems)
                : "Sorry! '" + searchQuery + "' not found 😔 Available items: " + getMenuItemNames(menuItems);
            return new OrderAssistantResponse("search_dishes", false, msg, null);
        }
        
        // Build dish details with availability, price, prep time
        List<Map<String, Object>> dishDetails = new ArrayList<>();
        for (MenuItem item : matchingItems) {
            Restaurant restaurant = item.getRestaurant();
            
            Map<String, Object> dishInfo = new HashMap<>();
            dishInfo.put("id", item.getId());
            dishInfo.put("name", item.getName());
            dishInfo.put("price", item.getPrice());
            dishInfo.put("prepTime", item.getPreparationTimeMinutes());
            dishInfo.put("available", item.isAvailable());
            dishInfo.put("description", item.getDescription());
            dishInfo.put("restaurantId", restaurant.getId());
            dishInfo.put("restaurantName", restaurant.getName());
            dishInfo.put("restaurantOpen", restaurant.isOpen());
            
            dishDetails.add(dishInfo);
        }
        
        String msg = language.equalsIgnoreCase("kovai")
            ? matchingItems.size() + " dishes kandupidichiten machi! 🔍"
            : "Found " + matchingItems.size() + " dishes! 🔍";
        
        return new OrderAssistantResponse(
            "search_dishes",
            true,
            msg,
            Map.of("dishes", dishDetails, "totalFound", matchingItems.size())
        );
    }

    private OrderAssistantResponse handleAddToCartIntent(
            String cmd,
            String language,
            List<MenuItem> menuItems) {
        
        // Extract dish name from command
        String dishName = extractDishNameFromCommand(cmd);
        
        if (dishName.isEmpty()) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, enna item add pannanum? Menu la parungo! 🔍"
                : "Which item would you like to add? Check the menu! 🔍";
            return new OrderAssistantResponse("clarification", false, msg, null);
        }
        
        // Find matching menu item
        MenuItem matchedItem = null;
        for (MenuItem item : menuItems) {
            if (item.getName().toLowerCase().contains(dishName) || 
                dishName.contains(item.getName().toLowerCase())) {
                if (item.isAvailable() && item.getRestaurant().isOpen()) {
                    matchedItem = item;
                    break; // Use first available match
                }
            }
        }
        
        if (matchedItem == null) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Ayyo! '" + dishName + "' kidaikala machi 😔 Vera edhachu try pannungo!"
                : "Sorry! '" + dishName + "' not available 😔 Try something else!";
            return new OrderAssistantResponse("add_to_cart", false, msg, null);
        }
        
        // Build cart item data
        List<Map<String, Object>> cartItems = new ArrayList<>();
        Map<String, Object> cartItem = new HashMap<>();
        cartItem.put("id", matchedItem.getId());
        cartItem.put("name", matchedItem.getName());
        cartItem.put("price", matchedItem.getPrice());
        cartItem.put("quantity", 1);
        cartItem.put("restaurantId", matchedItem.getRestaurant().getId());
        cartItem.put("restaurantName", matchedItem.getRestaurant().getName());
        cartItem.put("preparationTime", matchedItem.getPreparationTimeMinutes());
        cartItem.put("available", matchedItem.isAvailable());
        cartItem.put("restaurantOpen", matchedItem.getRestaurant().isOpen());
        cartItems.add(cartItem);
        
        String msg = language.equalsIgnoreCase("kovai")
            ? "Super machi! " + matchedItem.getName() + " cart la add panniten! 🛒"
            : "Great! " + matchedItem.getName() + " added to cart! 🛒";
        
        return new OrderAssistantResponse(
            "add_to_cart",
            true,
            msg,
            Map.of("cartItems", cartItems, "totalItems", 1)
        );
    }

    private OrderAssistantResponse handleOrderIntent(
            String cmd,
            Long userId,
            Long restaurantId,
            String language,
            List<MenuItem> menuItems) {

        // Extract items and quantities using regex patterns
        Map<MenuItem, Integer> extractedItems = extractItemsFromCommand(cmd, menuItems);

        if (extractedItems.isEmpty()) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, edhu item venum? Menu la irundhu choose pannungo: " + getMenuItemNames(menuItems)
                : "Which items would you like? Choose from menu: " + getMenuItemNames(menuItems);
            return new OrderAssistantResponse("clarification", false, msg, null);
        }

        // Build response
        StringBuilder itemsList = new StringBuilder();
        double total = 0.0;
        List<Map<String, Object>> items = new ArrayList<>();

        for (Map.Entry<MenuItem, Integer> entry : extractedItems.entrySet()) {
            MenuItem item = entry.getKey();
            int qty = entry.getValue();
            double itemTotal = item.getPrice() * qty;
            total += itemTotal;

            itemsList.append(qty).append(" x ").append(item.getName()).append(" (₹").append(itemTotal).append("), ");

            Map<String, Object> itemData = new HashMap<>();
            itemData.put("menuItemId", item.getId());
            itemData.put("quantity", qty);
            items.add(itemData);
        }

        String msg = language.equalsIgnoreCase("kovai")
            ? "Super machi! Order ready: " + itemsList.toString() + "Total: ₹" + total + ". Confirm pannunga?"
            : "Great! Order ready: " + itemsList.toString() + "Total: ₹" + total + ". Please confirm!";

        Map<String, Object> data = new HashMap<>();
        data.put("items", items);
        data.put("totalPrice", total);
        data.put("needsConfirmation", true);

        return new OrderAssistantResponse("place_order", true, msg, data);
    }

    private OrderAssistantResponse handleTrackIntent(String cmd, String language, List<Order> orders) {
        if (orders == null || orders.isEmpty()) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, ungaluku orders illeenga! First order pannungo 😊"
                : "You don't have any orders yet! Place one first 😊";
            return new OrderAssistantResponse("track_order", false, msg, null);
        }

        Order latestOrder = orders.get(0);
        String msg = language.equalsIgnoreCase("kovai")
            ? String.format("Unga latest order #%d status: %s! 🛵", latestOrder.getId(), latestOrder.getStatus())
            : String.format("Your latest order #%d status: %s! 🛵", latestOrder.getId(), latestOrder.getStatus());

        Map<String, Object> data = new HashMap<>();
        data.put("orderId", latestOrder.getId());
        data.put("status", latestOrder.getStatus());
        data.put("totalPrice", latestOrder.getTotalPrice());

        return new OrderAssistantResponse("track_order", true, msg, data);
    }

    private OrderAssistantResponse handleReviewIntent(String cmd, String language, List<Order> orders) {
        // Extract rating (1-5)
        int rating = extractRating(cmd);

        if (rating == 0) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, rating sollungo (1-5 stars)!"
                : "Please specify rating (1-5 stars)!";
            return new OrderAssistantResponse("clarification", false, msg, null);
        }

        String msg = language.equalsIgnoreCase("kovai")
            ? String.format("Thanks machi! Unga %d-star review ready! Submit pannalama?", rating)
            : String.format("Thank you! Your %d-star review is ready! Submit?", rating);

        Map<String, Object> data = new HashMap<>();
        data.put("rating", rating);
        data.put("comment", cmd);
        data.put("needsConfirmation", true);

        return new OrderAssistantResponse("submit_review", true, msg, data);
    }

    private OrderAssistantResponse handleCancelIntent(String cmd, String language, List<Order> orders) {
        if (orders == null || orders.isEmpty()) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, cancel panna orders illeenga!"
                : "No orders to cancel!";
            return new OrderAssistantResponse("cancel_order", false, msg, null);
        }

        Order latestOrder = orders.stream()
            .filter(o -> !"DELIVERED".equalsIgnoreCase(o.getStatus()) && !"CANCELLED".equalsIgnoreCase(o.getStatus()))
            .findFirst()
            .orElse(null);

        if (latestOrder == null) {
            String msg = language.equalsIgnoreCase("kovai")
                ? "Machi, active orders illeenga! Cancel panna mudiyaadhu."
                : "No active orders to cancel!";
            return new OrderAssistantResponse("cancel_order", false, msg, null);
        }

        String msg = language.equalsIgnoreCase("kovai")
            ? String.format("Order #%d cancel pannalama? Confirm pannungo!", latestOrder.getId())
            : String.format("Cancel order #%d? Please confirm!", latestOrder.getId());

        Map<String, Object> data = new HashMap<>();
        data.put("orderId", latestOrder.getId());
        data.put("needsConfirmation", true);

        return new OrderAssistantResponse("cancel_order", true, msg, data);
    }

    private OrderAssistantResponse handleClarification(String language) {
        String msg = language.equalsIgnoreCase("kovai")
            ? "Machi, clear ah sollungo: Order, Track, Review, illa Cancel? 😊"
            : "Please specify: Order, Track, Review, or Cancel? 😊";
        return new OrderAssistantResponse("clarification", false, msg, null);
    }

    // === HELPER METHODS ===
    
    private String extractSearchQuery(String cmd) {
        // Remove common search keywords
        String query = cmd.replaceAll("(search|find|irukka|available|show me|what|browse|paaru|kandu|for|la)", "").trim();
        
        // Remove question marks and extra spaces
        query = query.replaceAll("[?!]", "").trim();
        
        // If query is too short or empty, return "all"
        if (query.length() < 2) {
            return "";
        }
        
        return query;
    }

    private Map<MenuItem, Integer> extractItemsFromCommand(String cmd, List<MenuItem> menuItems) {
        Map<MenuItem, Integer> result = new HashMap<>();

        for (MenuItem item : menuItems) {
            String itemName = item.getName().toLowerCase();
            
            // Check if item mentioned
            if (cmd.contains(itemName)) {
                // Extract quantity (default: 1)
                int quantity = extractQuantity(cmd, itemName);
                result.put(item, quantity);
            }
        }

        return result;
    }

    private int extractQuantity(String cmd, String itemName) {
        // Patterns: "2 biryani", "two dosa", "order 3 parotta"
        String[] numberWords = {"one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
                                "oru", "rendu", "moonu", "naalu", "anju"};
        int[] numberValues = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5};

        // Check for digit before item name
        String pattern = "(\\d+)\\s*" + itemName;
        java.util.regex.Pattern p = java.util.regex.Pattern.compile(pattern);
        java.util.regex.Matcher m = p.matcher(cmd);
        if (m.find()) {
            return Integer.parseInt(m.group(1));
        }

        // Check for word numbers
        for (int i = 0; i < numberWords.length; i++) {
            if (cmd.contains(numberWords[i] + " " + itemName)) {
                return numberValues[i];
            }
        }

        return 1; // Default quantity
    }

    private int extractRating(String cmd) {
        // Patterns: "5 stars", "5/5", "five stars", "excellent" → 5
        
        // Direct number
        for (int i = 1; i <= 5; i++) {
            if (cmd.contains(i + " star") || cmd.contains(i + "/5")) {
                return i;
            }
        }

        // Sentiment words
        if (cmd.contains("excellent") || cmd.contains("mass") || cmd.contains("adhiradi") || cmd.contains("vera level")) {
            return 5;
        }
        if (cmd.contains("good") || cmd.contains("nalla") || cmd.contains("nice")) {
            return 4;
        }
        if (cmd.contains("ok") || cmd.contains("seri") || cmd.contains("average")) {
            return 3;
        }
        if (cmd.contains("bad") || cmd.contains("poor")) {
            return 2;
        }
        if (cmd.contains("worst") || cmd.contains("terrible")) {
            return 1;
        }

        return 0; // Unknown
    }

    private boolean containsAny(String text, String[] keywords) {
        for (String keyword : keywords) {
            if (text.contains(keyword)) {
                return true;
            }
        }
        return false;
    }

    private String extractDishNameFromCommand(String cmd) {
        // Remove common cart-related keywords
        String cleaned = cmd.replaceAll("(i like|add to cart|cart la|cart|add|podungo|podunga|want this|i want)", "").trim();
        
        // Remove articles and common words
        cleaned = cleaned.replaceAll("(the|a|an|some)", "").trim();
        
        // Remove question marks and extra spaces
        cleaned = cleaned.replaceAll("[?!]", "").trim();
        
        return cleaned.toLowerCase();
    }

    private String getMenuItemNames(List<MenuItem> items) {
        if (items.isEmpty()) return "No items available";
        
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < Math.min(items.size(), 5); i++) {
            sb.append(items.get(i).getName()).append(", ");
        }
        return sb.toString();
    }
}
