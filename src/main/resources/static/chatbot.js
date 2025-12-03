/* === Starkbites AI Chatbot Logic with Voice === */

// Voice Recognition & Speech Synthesis Variables
let recognition;
let isListening = false;
let speechSynthesis = window.speechSynthesis;

// Language preference (default: kovai)
let currentLanguage = localStorage.getItem('chatLanguage') || 'kovai';

// Initialize Speech Recognition
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = currentLanguage === 'kovai' ? 'ta-IN' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true; // Enable interim results for faster feedback
    recognition.maxAlternatives = 1; // Only get top result for speed
}

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Chatbot kaga namma HTML elements ah create panrom
    const chatBubble = document.createElement('div');
    chatBubble.id = 'ai-chat-bubble';
    chatBubble.innerHTML = '💬'; 
    chatBubble.title = 'Chat with StarkBites';
    
    const chatWindow = document.createElement('div');
    chatWindow.id = 'ai-chat-window';
    chatWindow.style.display = 'none'; 

    chatWindow.innerHTML = `
        <div id="ai-chat-header">
            <span>🍕 FlavorVerse Buddy</span>
            <div style="display: flex; gap: 5px; align-items: center;">
                <button id="ai-lang-toggle" title="Switch Language" style="background: transparent; border: 2px solid white; color: white; border-radius: 15px; padding: 5px 10px; font-size: 11px; cursor: pointer; font-weight: 600;">
                    ${currentLanguage === 'kovai' ? '🇮🇳 Tamil' : '🇬🇧 English'}
                </button>
                <span id="ai-chat-close-btn">&times;</span>
            </div>
        </div>
        <div id="ai-chat-body">
            <div class="chat-message bot-message">
                <p>${currentLanguage === 'kovai' ? 'Vanakkam machi! 🙏 Naan ungaloda FlavorVerse friend! Enna help venum sollungo - menu, restaurants, orders, Karur city info (hotels, colleges, temples) nu enna venalum ketungo! 😊' : 'Hello! 👋 I\'m your FlavorVerse assistant. I can help you with menus, restaurants, orders, and complete Karur city information (hotels, colleges, temples, etc.). How may I assist you?'}</p>
            </div>
        </div>
        <div id="ai-chat-footer">
            <button id="ai-voice-btn" title="Voice Input">🎤</button>
            <input type="text" id="ai-chat-input" placeholder="${currentLanguage === 'kovai' ? 'Enna help venum machi?' : 'How can I help you?'}">
            <button id="ai-chat-send-btn">Send</button>
            <button id="ai-speaker-btn" title="Voice Reply">🔊</button>
        </div>
    `;
    
    document.body.appendChild(chatBubble);
    document.body.appendChild(chatWindow);

    // --- User Profile (persisted) ---
    function loadUserProfile() {
        try {
            const raw = localStorage.getItem('userProfile');
            if (raw) return JSON.parse(raw);
        } catch (e) {
            // ignore parse errors
        }
        // Default profile for Hari Prassath (can be updated later)
        const profile = {
            name: 'Hari Prassath',
            education: 'UG',
            college: 'MKCE, Karur',
            department: 'IT',
            interests: ['Marvel'],
            ownerOf: 'StarkBites'
        };
        try { localStorage.setItem('userProfile', JSON.stringify(profile)); } catch (e) {}
        return profile;
    }

    const userProfile = loadUserProfile();

    function profileSummaryText(lang) {
        if (!userProfile) return '';
        if (lang === 'kovai') {
            return `Idhu ungal pathi: ${userProfile.name} - ${userProfile.education} padikkiraan @ ${userProfile.college}, ${userProfile.department} branch. Interests: ${userProfile.interests.join(', ')}. Owner: ${userProfile.ownerOf}.`;
        }
        return `About you: ${userProfile.name} — currently studying ${userProfile.education} at ${userProfile.college} in the ${userProfile.department} department. Interests include ${userProfile.interests.join(', ')}. Owner of ${userProfile.ownerOf}.`;
    }

    // 2. Namma variables ah select pannikkarom
    const chatBody = document.getElementById('ai-chat-body');
    const chatInput = document.getElementById('ai-chat-input');
    const sendBtn = document.getElementById('ai-chat-send-btn');
    const closeBtn = document.getElementById('ai-chat-close-btn');
    const voiceBtn = document.getElementById('ai-voice-btn');
    const speakerBtn = document.getElementById('ai-speaker-btn');
    const langToggle = document.getElementById('ai-lang-toggle');
    
    let lastBotMessage = ''; // Voice reply kaga last message store panrom
    let voiceReplyEnabled = false; // Auto voice reply toggle

    
    // 3. Event Listeners
    chatBubble.addEventListener('click', () => {
        const isHidden = chatWindow.style.display === 'none';
        chatWindow.style.display = isHidden ? 'flex' : 'none';
        if (isHidden) {
            chatInput.focus();
            // Scroll to bottom when opening
            setTimeout(() => {
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 10);
        }
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.style.display = 'none';
    });

    // Language Toggle Button
    langToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'kovai' ? 'english' : 'kovai';
        localStorage.setItem('chatLanguage', currentLanguage);
        
        // Update button text
        langToggle.innerHTML = currentLanguage === 'kovai' ? '🇮🇳 Tamil' : '🇬🇧 English';
        
        // Update placeholder
        chatInput.placeholder = currentLanguage === 'kovai' ? 'Enna help venum machi?' : 'How can I help you?';
        
        // Update speech recognition language
        if (recognition) {
            recognition.lang = currentLanguage === 'kovai' ? 'ta-IN' : 'en-US';
        }
        
        // Add language change message
        const langMessage = currentLanguage === 'kovai' 
            ? 'Language changed to Tamil! Pesalam machi! 🇮🇳' 
            : 'Language changed to Professional English! 🇬🇧';
        addMessageToChat(langMessage, 'bot-message');
        
        showToast(langMessage, 'success');
    });

    sendBtn.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Voice Input Button
    voiceBtn.addEventListener('click', startVoiceInput);

    // Speaker Button (Toggle auto voice reply)
    speakerBtn.addEventListener('click', () => {
        voiceReplyEnabled = !voiceReplyEnabled;
        speakerBtn.style.background = voiceReplyEnabled ? '#667eea' : 'transparent';
        speakerBtn.style.color = voiceReplyEnabled ? 'white' : '#667eea';
        if (voiceReplyEnabled) {
            showToast('Voice reply ON! Bot um pesura machi 🔊', 'success');
        } else {
            showToast('Voice reply OFF', 'info');
        }
    });

    // Speech Recognition Events
    if (recognition) {
        recognition.onresult = (event) => {
            const result = event.results[event.results.length - 1];
            const transcript = result[0].transcript;
            
            // Show interim results for immediate feedback
            chatInput.value = transcript;
            
            // Only process when result is final
            if (result.isFinal) {
                isListening = false;
                voiceBtn.innerHTML = '🎤';
                voiceBtn.style.background = 'transparent';
                showToast('Voice input success! 🎤', 'success');
                // Send immediately for fastest response
                sendMessage();
            }
        };

        recognition.onerror = (event) => {
            console.error('Voice recognition error:', event.error);
            isListening = false;
            voiceBtn.innerHTML = '🎤';
            voiceBtn.style.background = 'transparent';
            showToast('Voice input failed. Try again! 🎤', 'error');
        };

        recognition.onend = () => {
            isListening = false;
            voiceBtn.innerHTML = '🎤';
            voiceBtn.style.background = 'transparent';
        };
    }


    
    // 4. Main Chat Logic (Send Message)
    async function sendMessage() {
        const userMessage = chatInput.value.trim();
        if (userMessage === '') return; 
        addMessageToChat(userMessage, 'user-message');
        chatInput.value = ''; 

        // Intercept self-intro queries locally to avoid calling AI backend
        const query = userMessage.toLowerCase();
        const selfIntroTriggers = ['tell me about myself', 'who am i', 'about me', 'tell me about me'];
        if (selfIntroTriggers.some(t => query.includes(t))) {
            const summary = profileSummaryText(currentLanguage === 'kovai' ? 'kovai' : 'english');
            // Remove any existing loading messages
            const loadingMessage = chatBody.querySelector('.loading');
            if (loadingMessage) loadingMessage.remove();
            addMessageToChat(summary, 'bot-message');
            // Optionally speak
            try { if (voiceReplyEnabled) speakMessage(summary); } catch (e) {}
            return;
        }

        const loadingMsg = currentLanguage === 'kovai' 
            ? 'Konjam wait pannungo machi... ⏳' 
            : 'Please wait a moment... ⏳';
        addMessageToChat(loadingMsg, 'bot-message loading');

        // === IDHU THAAN PUTHU "EFFICIENT" LOGIC ===
        // Namma ippo endha page la irukkom nu paakurom
        let currentRestaurantId = null;
        if (window.location.pathname.endsWith('menu.html')) {
            const params = new URLSearchParams(window.location.search);
            currentRestaurantId = params.get('id'); // e.g., "1"
        }
        // ===========================================

        try {
            // Namma puthu backend API endpoint ah call panrom
            const response = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // === KELVI KOODAVE, RESTAURANT ID, LANGUAGE ANUPPUROM ===
                body: JSON.stringify({ 
                    prompt: userMessage,
                    restaurantId: currentRestaurantId ? parseInt(currentRestaurantId) : null,
                    language: currentLanguage // Send language preference
                })
            });

            if (!response.ok) {
                throw new Error('AI response was not ok.');
            }

            const aiResponse = await response.text(); 
            
            const loadingMessage = chatBody.querySelector('.loading');
            if (loadingMessage) {
                loadingMessage.remove();
            }

            addMessageToChat(aiResponse, 'bot-message');
            
            // Store last message for voice reply
            lastBotMessage = aiResponse;
            
            // Auto voice reply if enabled
            if (voiceReplyEnabled) {
                speakMessage(aiResponse);
            }

        } catch (error) {
            console.error("AI Chat Error:", error);
            const loadingMessage = chatBody.querySelector('.loading');
            if (loadingMessage) {
                loadingMessage.classList.remove('loading');
                const errorMsg = currentLanguage === 'kovai' 
                    ? '<p>Ayyo! Konjam problem iruku machi 😅 Marupadiyum try pannungo!</p>' 
                    : '<p>Sorry, I encountered an error. Please try again! 😅</p>';
                loadingMessage.innerHTML = errorMsg;
            }
        }
    }

    // 5. Helper Function (Chat la message ah add panna)
    function addMessageToChat(text, className) {
        const messageElement = document.createElement('div');
        messageElement.className = `chat-message ${className}`;
        
        const p = document.createElement('p');
        p.textContent = text;
        messageElement.appendChild(p);
        
        chatBody.appendChild(messageElement);
        
        // Force scroll to bottom after DOM update
        setTimeout(() => {
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 0);
    }
    
    // 6. Voice Input Function
    function startVoiceInput() {
        if (!recognition) {
            showToast('Voice input not supported in this browser 😢', 'error');
            return;
        }
        
        if (isListening) {
            recognition.stop();
            isListening = false;
            voiceBtn.innerHTML = '🎤';
            voiceBtn.style.background = 'transparent';
            return;
        }
        
        try {
            recognition.start();
            isListening = true;
            voiceBtn.innerHTML = '🔴';
            voiceBtn.style.background = '#f44336';
            showToast(currentLanguage === 'kovai' ? 'Listening... Pesungo machi! 🎤' : 'Listening... Speak now! 🎤', 'info');
        } catch (error) {
            console.error('Voice start error:', error);
            showToast('Voice input failed. Try again! 😅', 'error');
        }
    }
    
    // 7. Text to Speech Function
    function speakMessage(text) {
        // Cancel any ongoing speech
        speechSynthesis.cancel();
        
        // Clean text (remove emojis for better speech)
        const cleanText = text.replace(/[😊🙏🍕😋👍🎉😅💬🔊🎤⏳]/g, '');
        
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'ta-IN'; // Tamil voice
        utterance.rate = 1.3; // Faster speech rate for quicker responses
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Try to find Tamil voice, fallback to English
        const voices = speechSynthesis.getVoices();
        const tamilVoice = voices.find(v => v.lang.includes('ta')) || 
                          voices.find(v => v.lang.includes('en-IN')) ||
                          voices[0];
        if (tamilVoice) {
            utterance.voice = tamilVoice;
        }
        
        speechSynthesis.speak(utterance);
    }
    
    // 8. Toast Notification Helper
    function showToast(message, type = 'info') {
        if (typeof Toastify !== 'undefined') {
            const bgColors = {
                success: 'linear-gradient(to right, #00b09b, #96c93d)',
                error: 'linear-gradient(to right, #ff5f6d, #ffc371)',
                info: 'linear-gradient(to right, #667eea, #764ba2)'
            };
            Toastify({
                text: message,
                duration: 2000,
                gravity: 'top',
                position: 'right',
                style: { background: bgColors[type] || bgColors.info }
            }).showToast();
        }
    }
});