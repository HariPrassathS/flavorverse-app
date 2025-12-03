# 🔑 How to Get New Gemini API Key (FREE)

## ⚡ Quick Steps (5 minutes):

### 1. **Go to Google AI Studio:**
```
https://aistudio.google.com/app/apikey
```

### 2. **Sign In:**
- Use your Google account (Gmail)
- Or create new Google account if needed

### 3. **Create API Key:**
- Click **"Create API Key"** button
- Select **"Create API key in new project"**
- Copy the key (looks like: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX`)

### 4. **Update FlavorVerse:**
Open: `src/main/resources/application.properties`

Replace this line:
```properties
gemini.api.key=AIzaSyCFJIFskrY2pKBT-0e92Hzr0lAs0l0SLIA
```

With your new key:
```properties
gemini.api.key=YOUR_NEW_KEY_HERE
```

### 5. **Restart Application:**
```powershell
.\mvnw.cmd spring-boot:run
```

---

## 📊 **Free Tier Limits:**

| Feature | Free Tier |
|---------|-----------|
| **Requests per minute** | 15 RPM |
| **Requests per day** | 1,500 RPD |
| **Tokens per minute** | 1 million TPM |
| **Cost** | **FREE** 🎉 |

---

## 💡 **Pro Tips:**

### **Multiple API Keys Strategy:**
Create 3-4 Google accounts → Get 3-4 API keys → Rotate them!

**Example:**
```properties
# Key 1 (use for chatbot)
gemini.api.key.chat=AIzaSyXXX...

# Key 2 (use for order assistant)
gemini.api.key.order=AIzaSyYYY...

# Key 3 (use for reviews)
gemini.api.key.review=AIzaSyZZZ...
```

Then rotate in code:
```java
String[] keys = {key1, key2, key3};
int currentKey = (int) (System.currentTimeMillis() % 3);
String apiKey = keys[currentKey];
```

---

## 🚨 **If Limit Reached Today:**

### **Temporary Workaround:**

1. **Use Mock Responses** (for testing):
```java
// In AiOrderAssistant.java
if (geminiApiKey.equals("DEMO_MODE")) {
    return Mono.just(new OrderAssistantResponse(
        "place_order",
        true,
        "Demo mode: Order would be placed!",
        Map.of("orderId", 999L, "totalPrice", 500.0)
    ));
}
```

2. **Set Demo Mode:**
```properties
gemini.api.key=DEMO_MODE
```

---

## 📅 **24 Hours Strategy:**

### **For Production:**
- Use **paid tier** ($0.35 per 1M tokens)
- Or implement **rate limiting**:

```java
@RateLimiter(name = "gemini", fallbackMethod = "fallback")
public Mono<String> getChatResponse(...) {
    // API call
}

public Mono<String> fallback(Exception e) {
    return Mono.just("API limit reached. Please try after 24 hours.");
}
```

---

## 🔄 **Alternative AI Services (if needed):**

1. **OpenAI GPT-3.5** (Free tier: $0.002/1K tokens)
2. **Anthropic Claude** (Free tier available)
3. **Mistral AI** (Open source, self-hosted)
4. **Ollama** (Run locally, completely free)

---

## ✅ **Best Solution for You:**

**Get 2-3 new free Google accounts → Create API keys → Ready to go! 🚀**

**Romba easy machi, 5 mins la mudichidalam! 😊**
