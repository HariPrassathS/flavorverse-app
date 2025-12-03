package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import io.github.resilience4j.ratelimiter.RateLimiter;
import io.github.resilience4j.ratelimiter.RateLimiterConfig;
import io.github.resilience4j.reactor.ratelimiter.operator.RateLimiterOperator;

import java.time.Duration;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AiSummaryService {

    private final WebClient webClient;
    private final String geminiApiKey;
    private final RateLimiter rateLimiter;

    private static final String GEMINI_MODEL = "gemini-2.5-flash-lite";
    private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent";

    private static final int MIN_REVIEWS_FOR_SUMMARY = 3;

    public AiSummaryService(WebClient.Builder webClientBuilder,
                            @Value("${gemini.api.key}") String geminiApiKey) {
        this.webClient = webClientBuilder.baseUrl(GEMINI_API_URL).build();
        this.geminiApiKey = geminiApiKey;
        
        // Configure rate limiter: 10 requests per minute (Flash model safe limit)
        RateLimiterConfig config = RateLimiterConfig.custom()
            .limitRefreshPeriod(Duration.ofSeconds(60))
            .limitForPeriod(10) // Flash model: 10 RPM (safe from 15 RPM free tier)
            .timeoutDuration(Duration.ofSeconds(5))
            .build();
        this.rateLimiter = RateLimiter.of("geminiSummaryLimiter", config);
    }

    // === 1. AI SUMMARY (FIXED & FAST) with Language Support ===
    @SuppressWarnings("null")
    public Mono<String> getReviewSummary(List<Review> reviews, String language) {
        
        if (reviews == null || reviews.size() < MIN_REVIEWS_FOR_SUMMARY) {
            String notEnoughMsg = "english".equalsIgnoreCase(language)
                ? "Not enough reviews to generate a summary yet."
                : "Konjam reviews kammiya iruku machi. Summary generate panna mudiyala.";
            return Mono.error(new Exception(notEnoughMsg));
        }

        String allComments = reviews.stream()
                                    .map(Review::getComment)
                                    .collect(Collectors.joining(". "));

        String prompt;
        if ("english".equalsIgnoreCase(language)) {
            prompt = "You are a helpful food critic. Read all the following customer comments for a restaurant: ["
                    + allComments 
                    + "]. Based *only* on these comments, provide a one-paragraph, easy-to-read professional English summary for new customers. " +
                    "Use clear, concise language. Be neutral and factual. Mention key highlights about food quality, service, and ambiance if discussed.";
        } else {
            // Kovai Tanglish style
            prompt = "Nee oru food critic. Idhu oru restaurant kaga customers potrukura comments: ["
                    + allComments 
                    + "]. Indha comments ah mattum base pannitu, puthu customers ku oru paragraph la easy ah puriyura maari Kovai Tanglish style la summary kudu. " +
                    "Natural ah pesu - 'machi', '-ngo' use pannu. Food quality, service, atmosphere patthiya key points mention pannu. Be honest and friendly!";
        }

        String requestBody = "{\"contents\":[{\"parts\":[{\"text\": \"" + prompt.replace("\"", "\\\"") + "\"}]}]}";

        return this.webClient.post()
            .uri(uriBuilder -> uriBuilder.queryParam("key", this.geminiApiKey).build())
            .contentType(MediaType.APPLICATION_JSON)
            .bodyValue(requestBody)
            .retrieve()
            .bodyToMono(GeminiResponse.class)
            .transformDeferred(RateLimiterOperator.of(rateLimiter)) // Rate limiting
            .map(this::extractTextFromResponse)
            .onErrorResume(e -> {
                // Error handling without fallback
                System.err.println("Gemini Summary Error: " + e.getMessage());
                String genericError = "english".equalsIgnoreCase(language)
                    ? "AI summary could not be generated at this time."
                    : "Ayyo! AI summary ippo generate panna mudiyala machi.";
                return Mono.just(genericError);
            });
    }

    // === 2. PUTHU AI MENU TAGGER ===
    public Mono<Map<Long, String>> getMenuTags(List<Review> reviews, List<MenuItem> menuItems) {
        
        if (reviews.isEmpty() || menuItems.isEmpty()) {
            return Mono.just(Map.of()); // Empty map anuppidalam
        }

        String allComments = reviews.stream()
                                    .map(Review::getComment)
                                    .collect(Collectors.joining(". "));
        
        String menuList = menuItems.stream()
                                   .map(item -> "ID " + item.getId() + ": " + item.getName())
                                   .collect(Collectors.joining(", "));

        String prompt = (
            "Read the following MENU ITEMS and customer COMMENTS." +
                "MENU ITEMS (with ID): [%s]. " +
                "COMMENTS: [%s]. ".replace("\"", "'") +
                "Your task is to analyze which menu items are mentioned positively or negatively in the comments. " +
                "Respond *only* with a JSON object. " +
                "The JSON key must be the item ID as a string, and the value must be a short tag (2 words max) like 'Must Try!', 'Very Spicy', 'Delicious', 'Avoid', or 'Popular'. " +
                "Only include items that are clearly mentioned. Example response: {\"101\": \"Must Try!\", \"105\": \"Too Spicy\"}").formatted(
            menuList, allComments
        );

        String requestBody = "{\"contents\":[{\"parts\":[{\"text\": \"%s\"}]}], \"generationConfig\": {\"responseMimeType\": \"application/json\"}}".formatted(
            prompt.replace("\"", "\\\"")
        );

        @SuppressWarnings("null")
        var webClientCall = this.webClient.post()
            .uri(uriBuilder -> uriBuilder.queryParam("key", this.geminiApiKey).build())
            .contentType(MediaType.APPLICATION_JSON)
            .bodyValue(requestBody);
        
        return webClientCall
            .retrieve()
            .bodyToMono(GeminiResponse.class)
            .transformDeferred(RateLimiterOperator.of(rateLimiter)) // Rate limiting
            .map(geminiResponse -> {
                try {
                    // Andha DTO la irundhu, namma "text" part ah (ulla irukura JSON string) ah edukkurom
                    String innerJsonString = geminiResponse.getCandidates().getFirst()
                                                           .getContent().getParts().getFirst()
                                                           .getText();
                    
                    // Ippo, andha "ulla" irukura JSON string ah namma pazhaya function kitta anuppurom
                    return parseSimpleJsonToMap(innerJsonString);
                } catch (Exception e) {
                    System.err.println("Error parsing AI Tag JSON (Inner): " + e.getMessage());
                    return Map.<Long, String>of();
                }
            })
            .onErrorResume(e -> {
                // Error handling without fallback
                System.err.println("Gemini Tag Error: " + e.getMessage());
                return Mono.just(Map.of()); // Error aana empty map
            });
    }

    // AI anuppura simple JSON ah parse panna oru helper function
    // Example: {"101": "Must Try!"} -> Map.of(101L, "Must Try!")
    private Map<Long, String> parseSimpleJsonToMap(String json) {
        String cleanedJson = json.trim().replace("{", "").replace("}", "").replace("\"", "");
        
        if (cleanedJson.isEmpty()) {
            return Map.of();
        }

        // 'split' pannadhum varra array (String[]) ah, 'Arrays.stream()' kulla pottu stream panrom
        return Arrays.stream(cleanedJson.split(","))
            .map(entry -> entry.split(":"))
            .filter(parts -> parts.length == 2)
            .collect(Collectors.toMap(
                parts -> Long.parseLong(parts[0].trim()), // "101" -> 101L
                parts -> parts[1].trim() // "Must Try!" -> "Must Try!"
            ));
    }
    
    // Idhu "stuck" aagura problem ah 100% fix pannum
    private String extractTextFromResponse(GeminiResponse response) {
        try {
            if (response == null || response.getCandidates() == null || response.getCandidates().isEmpty()) {
                throw new RuntimeException("Invalid Gemini response: null or empty");
            }
            return response.getCandidates().getFirst()
                           .getContent().getParts().getFirst()
                           .getText()
                           .replace("\\n", " ")
                           .replace("\\\"", "\"");
        } catch (Exception e) {
            throw new RuntimeException("Could not parse text from Gemini response: " + e.getMessage(), e);
        }
    }
}
