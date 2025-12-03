package Prassath.example.flavorverse;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.TimeUnit;

/**
 * Cache Configuration for Gemini API Responses
 * Reduces API calls by caching frequently requested content
 * Note: Currently disabled for reactive endpoints
 */
@Configuration
// @EnableCaching - Disabled for now as caching doesn't work well with reactive Mono types
public class CacheConfig {

    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager cacheManager = new CaffeineCacheManager(
            "chatResponses",      // For chat responses
            "orderAssistant"      // For order assistant responses
        );
        
        cacheManager.setCaffeine(Caffeine.newBuilder()
            .maximumSize(500)                    // Store up to 500 entries
            .expireAfterWrite(30, TimeUnit.MINUTES) // Cache expires after 30 minutes
            .<Object, Object>recordStats());     // Enable cache statistics
        
        return cacheManager;
    }
}
