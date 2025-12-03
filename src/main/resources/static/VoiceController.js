/**
 * ================================================================
 * STARKBITES VOICE CONTROLLER - ADVANCED VOICE NAVIGATION SYSTEM
 * ================================================================
 * Features:
 * - Continuous listening with "voice command" activation
 * - Full website navigation (home, restaurants, menu, cart)
 * - Advanced search (items, categories, restaurants)
 * - Restaurant availability verification
 * - Real-time UI updates
 * - Visual + Voice feedback
 * - Mobile & Desktop optimized
 * ================================================================
 */

class VoiceController {
    constructor() {
        // Voice Recognition Setup
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.isActive = false;
        this.continuousMode = true;
        
        // Language preference
        this.language = localStorage.getItem('chatLanguage') || 'kovai';
        
        // State Management
        this.currentPage = this.detectCurrentPage();
        this.restaurants = [];
        this.menuItems = [];
        this.currentRestaurantId = null;
        
        // UI Elements
        this.voiceButton = null;
        this.voiceIndicator = null;
        this.voiceTranscript = null;
        this.voiceFeedback = null;
        
        // Command debouncing
        this.lastCommand = '';
        this.lastCommandTime = 0;
        
        // Error handling state
        this.errorCount = 0;
        this.maxErrors = 3;
        this.lastErrorTime = 0;
        this.errorResetInterval = 10000; // Reset error count after 10 seconds
        
        // Initialize
        this.init();
    }

    /**
     * Initialize Voice Recognition System
     */
    init() {
        // Check browser support
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            console.error('Voice recognition not supported');
            this.showNotification('Voice control not supported in this browser', 'error');
            return;
        }

        // Setup Speech Recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        // Configuration - More sensitive settings
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';
        this.recognition.maxAlternatives = 1;
        
        // Additional settings for better recognition
        if (this.recognition.serviceURI) {
            console.log('Using Web Speech API service');
        }
        
        console.log('🎤 Ready');

        // Event Handlers
        this.recognition.onstart = () => this.onRecognitionStart();
        this.recognition.onend = () => this.onRecognitionEnd();
        this.recognition.onresult = (event) => this.onRecognitionResult(event);
        this.recognition.onerror = (event) => this.onRecognitionError(event);
        
        // Fast event handlers - no logging
        this.recognition.onspeechstart = () => this.voiceButton.style.boxShadow = '0 0 20px #4facfe';
        this.recognition.onspeechend = () => this.voiceButton.style.boxShadow = '';

        // Create UI
        this.createVoiceUI();
        
        // Load restaurant data
        this.loadRestaurantData();
        
        // Auto-start listening immediately
        this.startListening();
        this.showFeedback('🎤 Voice ready! Say "voice command"', 'success');
    }

    /**
     * Detect Current Page
     */
    detectCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('index.html') || path === '/' || path === '') return 'home';
        if (path.includes('menu.html')) return 'menu';
        if (path.includes('cart.html')) return 'cart';
        if (path.includes('my_orders.html')) return 'orders';
        if (path.includes('profile.html')) return 'profile';
        if (path.includes('track_order.html')) return 'track';
        return 'home';
    }

    /**
     * Create Voice Control UI
     */
    createVoiceUI() {
        // Main Voice Control Container
        const voiceContainer = document.createElement('div');
        voiceContainer.id = 'voice-control-container';
        voiceContainer.className = 'voice-control-container';
        voiceContainer.innerHTML = `
            <!-- Voice Control Button -->
            <button id="voice-control-btn" class="voice-control-btn" title="Voice Control (Say 'voice command')">
                <svg class="voice-icon" viewBox="0 0 24 24" width="24" height="24">
                    <path fill="currentColor" d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    <path fill="currentColor" d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                </svg>
                <span class="voice-status-text">Voice Ready</span>
            </button>

            <!-- Voice Indicator -->
            <div id="voice-indicator" class="voice-indicator">
                <div class="voice-wave">
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
                <p class="voice-indicator-text">Say "voice command" to start</p>
            </div>

            <!-- Voice Transcript Display -->
            <div id="voice-transcript" class="voice-transcript">
                <div class="transcript-header">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                        <path fill="currentColor" d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    </svg>
                    <span>${this.language === 'kovai' ? 'Listening... Pesungo machi!' : 'Listening... Speak now!'}</span>
                </div>
                <p id="transcript-text" class="transcript-text"></p>
            </div>

            <!-- Voice Feedback Panel -->
            <div id="voice-feedback" class="voice-feedback">
                <div class="feedback-content">
                    <svg class="feedback-icon" viewBox="0 0 24 24" width="24" height="24">
                        <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                    <p id="feedback-text" class="feedback-text"></p>
                </div>
            </div>

            <!-- Voice Commands Help -->
            <div id="voice-help" class="voice-help">
                <button id="voice-help-toggle" class="voice-help-toggle">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                        <path fill="currentColor" d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/>
                    </svg>
                </button>
                <div id="voice-help-panel" class="voice-help-panel">
                    <h3>Voice Commands</h3>
                    <div class="help-section">
                        <h4>🎯 Activation</h4>
                        <ul>
                            <li>"voice command" - Activate voice control</li>
                        </ul>
                    </div>
                    <div class="help-section">
                        <h4>🧭 Navigation</h4>
                        <ul>
                            <li>"go home" / "home page"</li>
                            <li>"open menu" / "show menu"</li>
                            <li>"open cart" / "view cart"</li>
                            <li>"my orders" / "order history"</li>
                            <li>"go back" / "go to previous page"</li>
                        </ul>
                    </div>
                    <div class="help-section">
                        <h4>🍽️ Restaurant Control</h4>
                        <ul>
                            <li>"open [restaurant name]"</li>
                            <li>"close restaurant" / "close menu"</li>
                            <li>"list restaurants" / "show all restaurants"</li>
                        </ul>
                    </div>
                    <div class="help-section">
                        <h4>🔍 Search</h4>
                        <ul>
                            <li>"search [item name]"</li>
                            <li>"find [category]" (e.g., "find biryani")</li>
                            <li>"show chicken dishes"</li>
                            <li>"veg items" / "vegetarian food"</li>
                            <li>"search [item] in restaurants"</li>
                        </ul>
                    </div>
                    <div class="help-section">
                        <h4>🛒 Cart Actions</h4>
                        <ul>
                            <li>"add [item] to cart"</li>
                            <li>"remove [item] from cart"</li>
                            <li>"clear cart"</li>
                            <li>"checkout" / "place order"</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(voiceContainer);

        // Store references
        this.voiceButton = document.getElementById('voice-control-btn');
        this.voiceIndicator = document.getElementById('voice-indicator');
        this.voiceTranscript = document.getElementById('voice-transcript');
        this.voiceFeedback = document.getElementById('voice-feedback');
        this.transcriptText = document.getElementById('transcript-text');
        this.feedbackText = document.getElementById('feedback-text');

        // Event Listeners
        this.voiceButton.addEventListener('click', () => this.toggleListening());
        
        const helpToggle = document.getElementById('voice-help-toggle');
        const helpPanel = document.getElementById('voice-help-panel');
        helpToggle.addEventListener('click', () => {
            helpPanel.classList.toggle('show');
        });
        
        // Auto-start with slight delay for better initialization
        setTimeout(() => {
            this.continuousMode = true;
            this.startListening();
            console.log('🎤 Voice Control Ready - Say "voice command" to activate');
        }, 800);

        // Close help panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.voice-help')) {
                helpPanel.classList.remove('show');
            }
        });
    }

    /**
     * Load Restaurant Data
     */
    async loadRestaurantData() {
        try {
            const response = await fetch('/api/restaurants');
            if (response.ok) {
                this.restaurants = await response.json();
                console.log(`Loaded ${this.restaurants.length} restaurants`);
            }
        } catch (error) {
            console.error('Error loading restaurants:', error);
        }

        // Load menu if on menu page
        if (this.currentPage === 'menu') {
            const urlParams = new URLSearchParams(window.location.search);
            // Support both 'id' and 'restaurantId' parameters
            this.currentRestaurantId = urlParams.get('restaurantId') || urlParams.get('id');
            if (this.currentRestaurantId) {
                await this.loadMenuItems(this.currentRestaurantId);
            }
        }
    }

    /**
     * Load Menu Items
     */
    async loadMenuItems(restaurantId) {
        try {
            const response = await fetch(`/api/menu/restaurant/${restaurantId}`);
            if (response.ok) {
                this.menuItems = await response.json();
                console.log(`Loaded ${this.menuItems.length} menu items`);
            }
        } catch (error) {
            console.error('Error loading menu:', error);
        }
    }

    /**
     * Start Listening
     */
    startListening() {
        if (this.isListening) {
            console.log('Already listening, skipping start');
            return;
        }
        
        if (!this.recognition) {
            console.error('Recognition not initialized');
            this.showFeedback('Voice control not initialized. Please reload the page.', 'error');
            return;
        }
        
        // Reset error count on manual start
        if (this.errorCount > this.maxErrors) {
            this.errorCount = 0;
            console.log('Error count reset on manual start');
        }
        
        try {
            this.recognition.start();
            this.isListening = true;
            this.voiceButton.classList.add('listening');
            this.voiceIndicator.classList.add('active');
            console.log('Voice recognition started successfully');
        } catch (error) {
            console.error('Error starting recognition:', error);
            if (error.message && error.message.includes('already started')) {
                console.log('Recognition already running');
                this.isListening = true;
            } else {
                this.showFeedback('Failed to start voice recognition. Please try again.', 'error');
            }
        }
    }

    /**
     * Stop Listening
     */
    stopListening() {
        if (!this.isListening) return;
        
        this.recognition.stop();
        this.isListening = false;
        this.isActive = false;
        this.voiceButton.classList.remove('listening', 'active');
        this.voiceIndicator.classList.remove('active');
        this.voiceTranscript.classList.remove('show');
    }

    /**
     * Toggle Listening
     */
    toggleListening() {
        if (this.isListening) {
            this.stopListening();
            this.showFeedback('Voice recognition stopped', 'info');
        } else {
            // Reset error state when manually toggling
            this.errorCount = 0;
            this.continuousMode = true;
            this.startListening();
            this.showFeedback('Voice recognition started! Say "voice command" to activate', 'success');
        }
    }

    onRecognitionStart() {
        // Reset error count on successful start
        this.errorCount = 0;
    }

    onRecognitionEnd() {
        // Don't restart if intentionally stopped or too many errors
        if (!this.isListening || this.errorCount > this.maxErrors) {
            if (this.errorCount > this.maxErrors) {
                console.log('Voice recognition stopped due to errors');
            }
            this.voiceButton?.classList.remove('listening');
            return;
        }
        
        // Auto-restart only if in continuous mode
        if (this.continuousMode && this.recognition) {
            setTimeout(() => {
                try {
                    if (this.isListening && this.errorCount <= this.maxErrors) {
                        this.recognition.start();
                    }
                } catch (error) {
                    // Silently handle already started error
                    if (!error.message?.includes('already started')) {
                        console.warn('Restart failed:', error.message);
                    }
                }
            }, 500); // Increased delay to prevent restart loop
        }
    }

    /**
     * Recognition Result Handler
     */
    onRecognitionResult(event) {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
            } else {
                interimTranscript += transcript;
            }
        }

        // Display transcript
        const displayText = finalTranscript || interimTranscript;
        
        if (displayText && this.transcriptText) {
            this.transcriptText.textContent = displayText;
            if (this.voiceTranscript) {
                this.voiceTranscript.classList.add('show');
            }
        }

        // Process ONLY final transcript (prevent duplicates)
        if (finalTranscript) {
            const command = finalTranscript.trim().toLowerCase();
            console.log('🎤 Heard:', command);
            
            // Debounce - prevent processing same command twice
            if (this.lastCommand === command && Date.now() - this.lastCommandTime < 2000) {
                return; // Skip duplicate
            }
            this.lastCommand = command;
            this.lastCommandTime = Date.now();
            
            this.processVoiceCommand(command);
            
            setTimeout(() => {
                if (this.voiceTranscript) {
                    this.voiceTranscript.classList.remove('show');
                }
            }, 1000);
        }
    }

    /**
     * Recognition Error Handler
     */
    onRecognitionError(event) {
        // Completely ignore no-speech errors (they are normal)
        if (event.error === 'no-speech') return;
        
        // Reset error count if enough time has passed
        const currentTime = Date.now();
        if (currentTime - this.lastErrorTime > this.errorResetInterval) {
            this.errorCount = 0;
        }
        
        this.errorCount++;
        this.lastErrorTime = currentTime;
        
        // Stop if too many REAL errors (not no-speech)
        if (this.errorCount > this.maxErrors) {
            console.error(`Too many errors (${this.errorCount}). Stopping voice recognition.`);
            this.isListening = false;
            this.isActive = false;
            if (this.voiceButton) {
                this.voiceButton.classList.remove('listening', 'active');
            }
            this.showFeedback('Voice recognition stopped. Click button to restart.', 'error');
            return;
        }
        
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            this.showFeedback('Microphone access denied. Check browser settings.', 'error');
            this.isListening = false;
            this.isActive = false;
            if (this.voiceButton) {
                this.voiceButton.classList.remove('listening', 'active');
            }
            this.continuousMode = false;
            return;
        }
        
        if (event.error === 'network') {
            this.showFeedback('Network error. Check connection.', 'warning');
            this.isListening = false;
            if (this.voiceButton) {
                this.voiceButton.classList.remove('listening');
            }
            return;
        }
        
        if (event.error === 'aborted') {
            // Don't log or restart on abort - let onRecognitionEnd handle it
            // This prevents the restart loop shown in console
            return;
        }
    }

    /**
     * Process Voice Command
     */
    async processVoiceCommand(command) {
        // Check for activation phrase
        if (!this.isActive) {
            if (command.includes('voice command') || command.includes('voice control')) {
                this.isActive = true;
                this.voiceButton.classList.add('active');
                this.showFeedback('✅ Activated!', 'success');
                this.speak('Activated');
                return;
            }
            return; // Ignore until activated
        }

        // Deactivation
        if (command.includes('stop voice') || command.includes('deactivate') || command.includes('voice off')) {
            this.isActive = false;
            this.voiceButton.classList.remove('active');
            this.showFeedback('Voice control deactivated', 'info');
            this.speak('Voice control deactivated');
            return;
        }

        // Navigation Commands
        if (this.handleNavigation(command)) return;

        // Restaurant Commands
        if (await this.handleRestaurantCommands(command)) return;

        // Search Commands
        if (await this.handleSearchCommands(command)) return;

        // AI-Powered Add to Cart (Voice Optimized) - Check FIRST for natural language
        if (await this.handleVoiceAddToCart(command)) return;

        // Cart Commands
        if (await this.handleCartCommands(command)) return;

        // AI Order Assistant Commands
        if (await this.handleAiOrderAssistant(command)) return;

        // Unknown command
        this.showFeedback('Sorry, I didn\'t understand that command. Say "help" for available commands.', 'error');
        this.speak('Sorry, I didn\'t understand that command');
    }

    /**
     * Handle Navigation Commands
     */
    handleNavigation(command) {
        // Home
        if (command.includes('go home') || command.includes('home page') || command.includes('main page')) {
            this.navigateTo('index.html', 'Going to home page');
            return true;
        }

        // Cart
        if (command.includes('cart') || command.includes('shopping cart') || command.includes('view cart')) {
            this.navigateTo('cart.html', 'Opening your cart');
            return true;
        }

        // Orders
        if (command.includes('my orders') || command.includes('order history') || command.includes('view orders')) {
            this.navigateTo('my_orders.html', 'Opening your orders');
            return true;
        }

        // Profile
        if (command.includes('profile') || command.includes('my account') || command.includes('account settings')) {
            this.navigateTo('profile.html', 'Opening your profile');
            return true;
        }

        // Track Order
        if (command.includes('track order') || command.includes('track my order') || command.includes('order tracking')) {
            this.navigateTo('track_order.html', 'Opening order tracking');
            return true;
        }

        // Go Back
        if (command.includes('go back') || command.includes('previous page') || command.includes('back')) {
            window.history.back();
            this.showFeedback('Going back', 'info');
            this.speak('Going back');
            return true;
        }

        return false;
    }

    /**
     * Handle Restaurant Commands
     */
    async handleRestaurantCommands(command) {
        // List all restaurants
        if (command.includes('list restaurants') || command.includes('show restaurants') || 
            command.includes('all restaurants') || command.includes('show all restaurants')) {
            this.listRestaurants();
            return true;
        }

        // Close restaurant/menu
        if (command.includes('close restaurant') || command.includes('close menu') || 
            command.includes('exit restaurant') || command.includes('exit menu')) {
            if (this.currentPage === 'menu') {
                this.navigateTo('index.html', 'Closing restaurant menu');
            } else {
                this.showFeedback('No restaurant menu is currently open', 'info');
                this.speak('No restaurant menu is currently open');
            }
            return true;
        }

        // Open specific restaurant
        const openMatch = command.match(/open\s+(.+?)(?:\s+restaurant|\s+menu|$)/i);
        if (openMatch) {
            const restaurantName = openMatch[1].trim();
            await this.openRestaurant(restaurantName);
            return true;
        }

        // Show menu (context-aware)
        if ((command.includes('show menu') || command.includes('open menu') || command.includes('view menu')) 
            && !command.includes('restaurant')) {
            if (this.currentRestaurantId) {
                this.showFeedback('Menu is already displayed', 'info');
                this.speak('Menu is already displayed');
            } else {
                this.showFeedback('Please specify which restaurant menu to open', 'info');
                this.speak('Please specify which restaurant menu to open');
            }
            return true;
        }

        return false;
    }

    /**
     * Handle Search Commands
     */
    async handleSearchCommands(command) {
        // Search in restaurants
        if (command.includes('search') && command.includes('in restaurant')) {
            const searchMatch = command.match(/search\s+(.+?)\s+in\s+restaurant/i);
            if (searchMatch) {
                const searchTerm = searchMatch[1].trim();
                await this.searchInRestaurants(searchTerm);
                return true;
            }
        }

        // General search
        if (command.includes('search') || command.includes('find')) {
            const searchMatch = command.match(/(?:search|find)\s+(.+)/i);
            if (searchMatch) {
                const searchTerm = searchMatch[1].trim();
                await this.performSearch(searchTerm);
                return true;
            }
        }

        // Category searches
        if (command.includes('show') && (command.includes('dishes') || command.includes('items') || command.includes('food'))) {
            const categoryMatch = command.match(/show\s+(.+?)\s+(?:dishes|items|food)/i);
            if (categoryMatch) {
                const category = categoryMatch[1].trim();
                await this.searchByCategory(category);
                return true;
            }
        }

        // Vegetarian filter
        if (command.includes('veg') || command.includes('vegetarian')) {
            await this.filterVegetarian();
            return true;
        }

        return false;
    }

    /**
     * Handle AI Order Assistant Commands
     */
    async handleAiOrderAssistant(command) {
        // Commands to open AI Order Assistant
        if (command.includes('open ai order') || 
            command.includes('ai order assistant') ||
            command.includes('open order assistant') ||
            command.includes('show order assistant')) {
            
            const assistantPanel = document.getElementById('ai-order-assistant-panel');
            if (assistantPanel) {
                assistantPanel.style.display = 'flex';
                this.speak('Opening AI Order Assistant');
                this.showFeedback('AI Order Assistant opened', 'success');
                return true;
            } else {
                this.speak('AI Order Assistant not found on this page');
                this.showFeedback('AI Order Assistant not available', 'error');
                return true;
            }
        }
        
        return false;
    }

    /**
     * Handle AI Order Assistant Commands
     */
    async handleAiOrderAssistant(command) {
        // Commands to open AI Order Assistant
        if (command.includes('open ai order') || 
            command.includes('ai order assistant') ||
            command.includes('open order assistant') ||
            command.includes('show order assistant') ||
            command.includes('order assistant')) {
            
            const assistantPanel = document.getElementById('ai-order-assistant-panel');
            if (assistantPanel) {
                assistantPanel.style.display = 'flex';
                this.speak('Opening AI Order Assistant');
                this.showFeedback('AI Order Assistant opened', 'success');
                return true;
            } else {
                this.speak('AI Order Assistant not found on this page');
                this.showFeedback('AI Order Assistant not available', 'error');
                return true;
            }
        }
        
        return false;
    }

    /**
     * Handle Voice Add to Cart (AI-Powered)
     * Voice commands: "I like egg biryani", "Add dosa to cart", "Cart la biryani podunga"
     */
    async handleVoiceAddToCart(command) {
        // Detect add to cart intent
        const addToCartKeywords = [
            'i like', 'like', 'add to cart', 'cart la', 'add', 'podungo', 'podunga',
            'want this', 'i want', 'get me'
        ];
        
        const hasCartIntent = addToCartKeywords.some(keyword => command.includes(keyword));
        
        if (!hasCartIntent) {
            return false;
        }
        
        // Show processing feedback
        this.showFeedback('🤖 AI analyzing your request...', 'info');
        
        try {
            // Get logged-in user
            const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
            if (!loggedInUser || !loggedInUser.id) {
                this.showFeedback('⚠️ Please login first', 'error');
                this.speak('Please login first to add items to cart');
                return true;
            }
            
            // Get current restaurant ID if on menu page
            let restaurantId = null;
            if (this.currentPage === 'menu' && this.currentRestaurantId) {
                restaurantId = this.currentRestaurantId;
            }
            
            // Call AI Order Assistant API
            const response = await fetch('/api/ai/order/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    command: command,
                    restaurantId: restaurantId,
                    language: this.language,
                    userId: loggedInUser.id
                })
            });
            
            if (!response.ok) {
                throw new Error('AI request failed');
            }
            
            const result = await response.json();
            
            // Handle add_to_cart response
            if (result.intent === 'add_to_cart' && result.success) {
                if (result.data && result.data.cartItems && Array.isArray(result.data.cartItems)) {
                    // Add items to cart
                    result.data.cartItems.forEach(cartItem => {
                        this.addItemToCartHelper(
                            cartItem.id,
                            cartItem.name,
                            cartItem.price,
                            cartItem.restaurantId,
                            cartItem.restaurantName,
                            cartItem.preparationTime,
                            cartItem.quantity
                        );
                    });
                    
                    // Voice feedback
                    const itemName = result.data.cartItems[0].name;
                    const voiceMsg = this.language === 'kovai'
                        ? `${itemName} cart la add aayiduchu machi!`
                        : `${itemName} added to cart!`;
                    
                    this.showFeedback('✅ ' + result.message, 'success');
                    this.speak(voiceMsg);
                } else {
                    this.showFeedback(result.message, 'error');
                    this.speak(result.message);
                }
            } else if (result.intent === 'search_dishes' && result.success) {
                // If AI returned search results, inform user
                this.showFeedback('🔍 ' + result.message + ' (Say item name to add)', 'info');
                this.speak(result.message);
            } else {
                this.showFeedback(result.message || 'Could not process request', 'info');
                this.speak(result.message || 'Could not process request');
            }
            
            return true;
            
        } catch (error) {
            console.error('Voice add to cart error:', error);
            this.showFeedback('⚠️ Failed to add item. Please try again.', 'error');
            this.speak('Failed to add item. Please try again.');
            return true;
        }
    }

    /**
     * Add item to cart (helper method)
     */
    addItemToCartHelper(itemId, itemName, price, restaurantId, restaurantName, prepTime, quantity = 1) {
        // Get or create cart
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Check if item already exists in cart
        const existingItemIndex = cart.findIndex(item => item.id === itemId);
        
        if (existingItemIndex !== -1) {
            // Increment quantity if item exists
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Add new item to cart
            cart.push({
                id: itemId,
                name: itemName,
                price: price,
                quantity: quantity,
                restaurantId: restaurantId,
                restaurantName: restaurantName,
                preparationTime: prepTime
            });
        }
        
        // Save cart to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart badge
        this.updateCartBadge();
        
        // Show toast notification
        if (typeof Toastify !== 'undefined') {
            const successMsg = this.language === 'kovai'
                ? `✅ ${itemName} cart la add aayiduchu! 🛒`
                : `✅ ${itemName} added to cart! 🛒`;
            
            Toastify({
                text: successMsg,
                duration: 3000,
                gravity: 'top',
                position: 'right',
                style: { background: 'linear-gradient(to right, #00b09b, #96c93d)' }
            }).showToast();
        }
    }

    /**
     * Update cart badge
     */
    updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
        }
    }

    /**
     * Handle Cart Commands
     */
    async handleCartCommands(command) {
        // Add to cart
        if (command.includes('add') && command.includes('to cart')) {
            const itemMatch = command.match(/add\s+(.+?)\s+to\s+cart/i);
            if (itemMatch) {
                const itemName = itemMatch[1].trim();
                await this.addToCart(itemName);
                return true;
            }
        }

        // Remove from cart
        if (command.includes('remove') && command.includes('from cart')) {
            const itemMatch = command.match(/remove\s+(.+?)\s+from\s+cart/i);
            if (itemMatch) {
                const itemName = itemMatch[1].trim();
                await this.removeFromCart(itemName);
                return true;
            }
        }

        // Clear cart
        if (command.includes('clear cart') || command.includes('empty cart')) {
            this.clearCart();
            return true;
        }

        // Checkout
        if (command.includes('checkout') || command.includes('place order') || command.includes('confirm order')) {
            this.checkout();
            return true;
        }

        return false;
    }

    /**
     * Navigate to Page
     */
    navigateTo(page, message) {
        this.showFeedback(message, 'success');
        this.speak(message);
        setTimeout(() => {
            window.location.href = page;
        }, 500);
    }

    /**
     * List All Restaurants
     */
    listRestaurants() {
        if (this.restaurants.length === 0) {
            this.showFeedback('No restaurants available', 'info');
            this.speak('No restaurants available');
            return;
        }

        const restaurantNames = this.restaurants.map(r => r.name).join(', ');
        this.showFeedback(`Available restaurants: ${restaurantNames}`, 'success');
        this.speak(`Available restaurants are: ${restaurantNames}`);
    }

    /**
     * Open Restaurant by Name
     */
    async openRestaurant(restaurantName) {
        // Find restaurant (fuzzy matching)
        const restaurant = this.findRestaurant(restaurantName);

        if (!restaurant) {
            this.showFeedback(`Sorry, I couldn't find a restaurant named "${restaurantName}"`, 'error');
            this.speak(`Sorry, I couldn't find a restaurant named ${restaurantName}`);
            return;
        }

        // Navigate to menu
        this.showFeedback(`Opening ${restaurant.name}`, 'success');
        this.speak(`Opening ${restaurant.name}`);
        
        setTimeout(() => {
            window.location.href = `menu.html?restaurantId=${restaurant.id}`;
        }, 500);
    }

    /**
     * Find Restaurant (Fuzzy Matching)
     */
    findRestaurant(searchName) {
        searchName = searchName.toLowerCase().trim();
        
        // Exact match
        let restaurant = this.restaurants.find(r => 
            r.name.toLowerCase() === searchName
        );
        if (restaurant) return restaurant;

        // Partial match
        restaurant = this.restaurants.find(r => 
            r.name.toLowerCase().includes(searchName) ||
            searchName.includes(r.name.toLowerCase())
        );
        if (restaurant) return restaurant;

        // Fuzzy match (word-based)
        const searchWords = searchName.split(' ');
        restaurant = this.restaurants.find(r => {
            const restaurantWords = r.name.toLowerCase().split(' ');
            return searchWords.some(sw => restaurantWords.some(rw => rw.includes(sw) || sw.includes(rw)));
        });

        return restaurant;
    }

    /**
     * Perform Search (AI-Powered with Visual Results)
     */
    async performSearch(searchTerm) {
        this.showFeedback(`🔍 Searching for "${searchTerm}"...`, 'info');
        
        try {
            // Get logged-in user
            const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
            if (!loggedInUser || !loggedInUser.id) {
                // Fallback to basic search if not logged in
                await this.basicSearch(searchTerm);
                return;
            }
            
            // Get current restaurant ID if on menu page
            let restaurantId = null;
            if (this.currentPage === 'menu' && this.currentRestaurantId) {
                restaurantId = this.currentRestaurantId;
            }
            
            // Call AI Order Assistant API for smart search
            const response = await fetch('/api/ai/order/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    command: `Search ${searchTerm}`,
                    restaurantId: restaurantId,
                    language: this.language,
                    userId: loggedInUser.id
                })
            });
            
            if (!response.ok) {
                throw new Error('Search failed');
            }
            
            const result = await response.json();
            
            // Handle search results
            if (result.intent === 'search_dishes' && result.success) {
                if (result.data && result.data.dishes && Array.isArray(result.data.dishes)) {
                    this.displaySearchResults(result.data.dishes, searchTerm);
                    
                    const voiceMsg = this.language === 'kovai'
                        ? `${result.data.totalFound} dishes kandupidichiten machi!`
                        : `Found ${result.data.totalFound} dishes!`;
                    
                    this.showFeedback(`✅ ${voiceMsg}`, 'success');
                    this.speak(voiceMsg);
                } else {
                    this.showFeedback(`No results found for "${searchTerm}"`, 'info');
                    this.speak(`No results found for ${searchTerm}`);
                }
            } else {
                await this.basicSearch(searchTerm);
            }
            
        } catch (error) {
            console.error('AI search error:', error);
            await this.basicSearch(searchTerm);
        }
    }
    
    /**
     * Basic search fallback (no AI)
     */
    async basicSearch(searchTerm) {
        if (this.currentPage === 'menu' && this.menuItems.length > 0) {
            // Search in current menu
            await this.searchInMenu(searchTerm);
        } else {
            // Search across all restaurants
            await this.searchInRestaurants(searchTerm);
        }
    }
    
    /**
     * Display AI Search Results with Add to Cart buttons
     */
    displaySearchResults(dishes, searchTerm) {
        // Create or get results panel
        let resultsPanel = document.getElementById('voice-search-results-panel');
        
        if (!resultsPanel) {
            resultsPanel = document.createElement('div');
            resultsPanel.id = 'voice-search-results-panel';
            resultsPanel.className = 'voice-search-results-panel';
            document.body.appendChild(resultsPanel);
        }
        
        // Build results HTML
        let resultsHTML = `
            <div class="search-results-header">
                <h3>🔍 Search Results for "${searchTerm}"</h3>
                <button class="close-search-results" onclick="document.getElementById('voice-search-results-panel').style.display='none'">✕</button>
            </div>
            <div class="search-results-list">
        `;
        
        dishes.forEach(dish => {
            const availabilityIcon = dish.available ? '✅' : '❌';
            const restaurantStatus = dish.restaurantOpen ? '🟢 Open' : '🔴 Closed';
            const statusColor = dish.restaurantOpen ? '#2ecc71' : '#e74c3c';
            const canOrder = dish.available && dish.restaurantOpen;
            
            resultsHTML += `
                <div class="search-result-card">
                    <div class="result-card-header">
                        <div>
                            <h4>${availabilityIcon} ${dish.name}</h4>
                            <p class="restaurant-name">🏪 ${dish.restaurantName}</p>
                            <p class="restaurant-status" style="color: ${statusColor}">${restaurantStatus}</p>
                        </div>
                        <div class="result-card-price">
                            <p class="price">₹${dish.price}</p>
                            <p class="prep-time">⏱️ ${dish.prepTime} min</p>
                        </div>
                    </div>
                    ${dish.description ? `<p class="result-description">${dish.description}</p>` : ''}
                    ${canOrder ? `
                        <button class="voice-add-to-cart-btn" onclick="voiceController.addItemToCartHelper(${dish.id}, '${dish.name.replace(/'/g, "\\'")}', ${dish.price}, ${dish.restaurantId}, '${dish.restaurantName.replace(/'/g, "\\'")}', ${dish.prepTime}, 1)">
                            🛒 Add to Cart
                        </button>
                    ` : `
                        <button class="voice-add-to-cart-btn" disabled>
                            ❌ Cannot Order
                        </button>
                    `}
                </div>
            `;
        });
        
        resultsHTML += '</div>';
        resultsPanel.innerHTML = resultsHTML;
        resultsPanel.style.display = 'block';
        
        // Add CSS if not exists
        if (!document.getElementById('voice-search-results-styles')) {
            const style = document.createElement('style');
            style.id = 'voice-search-results-styles';
            style.textContent = `
                .voice-search-results-panel {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 90%;
                    max-width: 600px;
                    max-height: 80vh;
                    background: white;
                    border-radius: 20px;
                    box-shadow: 0 10px 50px rgba(0,0,0,0.3);
                    z-index: 10000;
                    display: none;
                    overflow: hidden;
                }
                .search-results-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .search-results-header h3 {
                    margin: 0;
                    font-size: 18px;
                }
                .close-search-results {
                    background: transparent;
                    border: 2px solid white;
                    color: white;
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 20px;
                    font-weight: bold;
                }
                .close-search-results:hover {
                    background: rgba(255,255,255,0.2);
                }
                .search-results-list {
                    padding: 20px;
                    max-height: calc(80vh - 80px);
                    overflow-y: auto;
                }
                .search-result-card {
                    background: #f8f9fa;
                    border-radius: 15px;
                    padding: 15px;
                    margin-bottom: 15px;
                    border-left: 4px solid #667eea;
                }
                .result-card-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 10px;
                }
                .result-card-header h4 {
                    margin: 0 0 5px 0;
                    font-size: 16px;
                    color: #2c3e50;
                }
                .restaurant-name {
                    margin: 3px 0;
                    font-size: 13px;
                    color: #7f8c8d;
                }
                .restaurant-status {
                    margin: 3px 0;
                    font-size: 12px;
                    font-weight: 600;
                }
                .result-card-price {
                    text-align: right;
                }
                .result-card-price .price {
                    margin: 0;
                    font-size: 20px;
                    font-weight: 700;
                    color: #27ae60;
                }
                .result-card-price .prep-time {
                    margin: 3px 0 0 0;
                    font-size: 11px;
                    color: #95a5a6;
                }
                .result-description {
                    margin: 10px 0;
                    font-size: 13px;
                    color: #7f8c8d;
                    line-height: 1.4;
                }
                .voice-add-to-cart-btn {
                    width: 100%;
                    padding: 12px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    font-weight: 600;
                    font-size: 14px;
                    cursor: pointer;
                    transition: transform 0.2s;
                }
                .voice-add-to-cart-btn:hover:not(:disabled) {
                    transform: scale(1.02);
                }
                .voice-add-to-cart-btn:disabled {
                    background: #95a5a6;
                    cursor: not-allowed;
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Search in Current Menu
     */
    async searchInMenu(searchTerm) {
        const results = this.menuItems.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
        );

        if (results.length === 0) {
            this.showFeedback(`No items found matching "${searchTerm}"`, 'info');
            this.speak(`No items found matching ${searchTerm}`);
            return;
        }

        // Highlight results in UI
        this.highlightSearchResults(results);
        
        const resultCount = results.length;
        const message = `Found ${resultCount} item${resultCount > 1 ? 's' : ''} matching "${searchTerm}"`;
        this.showFeedback(message, 'success');
        this.speak(message);
    }

    /**
     * Search Across Restaurants
     */
    async searchInRestaurants(searchTerm) {
        this.showFeedback(`Searching for "${searchTerm}" in all restaurants...`, 'info');
        this.speak(`Searching for ${searchTerm}`);

        // This would ideally call a backend API
        // For now, navigate to home and trigger search
        if (this.currentPage !== 'home') {
            window.location.href = `index.html?search=${encodeURIComponent(searchTerm)}`;
        } else {
            // Trigger search on current page
            const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
            if (searchInput) {
                searchInput.value = searchTerm;
                searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }
    }

    /**
     * Search by Category
     */
    async searchByCategory(category) {
        await this.performSearch(category);
    }

    /**
     * Filter Vegetarian Items
     */
    async filterVegetarian() {
        if (this.currentPage === 'menu') {
            this.showFeedback('Showing vegetarian items', 'success');
            this.speak('Showing vegetarian items');
            
            // Trigger vegetarian filter
            const vegFilter = document.querySelector('input[type="checkbox"][id*="veg"], button[data-filter="veg"]');
            if (vegFilter) {
                vegFilter.click();
            }
        } else {
            this.showFeedback('Please open a restaurant menu first', 'info');
            this.speak('Please open a restaurant menu first');
        }
    }

    /**
     * Highlight Search Results
     */
    highlightSearchResults(results) {
        // Remove previous highlights
        document.querySelectorAll('.voice-search-highlight').forEach(el => {
            el.classList.remove('voice-search-highlight');
        });

        // Highlight matching items
        results.forEach(item => {
            const itemElement = document.querySelector(`[data-item-id="${item.id}"], [data-menu-item-id="${item.id}"]`);
            if (itemElement) {
                itemElement.classList.add('voice-search-highlight');
                itemElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });

        // Remove highlights after delay
        setTimeout(() => {
            document.querySelectorAll('.voice-search-highlight').forEach(el => {
                el.classList.remove('voice-search-highlight');
            });
        }, 5000);
    }

    /**
     * Add Item to Cart
     */
    async addToCart(itemName) {
        if (this.currentPage !== 'menu') {
            this.showFeedback('Please open a restaurant menu to add items', 'info');
            this.speak('Please open a restaurant menu to add items');
            return;
        }

        // Find item with fuzzy matching
        const searchLower = itemName.toLowerCase();
        let item = this.menuItems.find(i => 
            i.name.toLowerCase() === searchLower
        );
        
        if (!item) {
            item = this.menuItems.find(i => 
                i.name.toLowerCase().includes(searchLower) ||
                searchLower.includes(i.name.toLowerCase())
            );
        }

        if (!item) {
            this.showFeedback(`Item "${itemName}" not found in menu`, 'error');
            this.speak(`Item ${itemName} not found in menu`);
            return;
        }

        // Try multiple selector strategies
        let addButton = document.querySelector(`[data-item-id="${item.id}"] .add-to-cart-btn`);
        
        if (!addButton) {
            addButton = document.querySelector(`[data-menu-item-id="${item.id}"] button`);
        }
        
        if (!addButton) {
            // Find by button text content
            const buttons = document.querySelectorAll('button');
            for (let btn of buttons) {
                if (btn.textContent.includes('Add to Cart') && 
                    btn.closest('.menu-item-card, .card')?.textContent.includes(item.name)) {
                    addButton = btn;
                    break;
                }
            }
        }
        
        if (addButton) {
            addButton.click();
            this.showFeedback(`Added ${item.name} to cart`, 'success');
            this.speak(`Added ${item.name} to cart`);
        } else {
            console.error('Add to cart button not found for item:', item);
            this.showFeedback(`Could not add ${item.name}. Please try clicking manually.`, 'error');
            this.speak(`Could not add ${item.name}. Please try clicking manually.`);
        }
    }

    /**
     * Remove Item from Cart
     */
    async removeFromCart(itemName) {
        // This requires cart context - would be implemented based on cart structure
        this.showFeedback(`Removing ${itemName} from cart`, 'info');
        this.speak(`Removing ${itemName} from cart`);
    }

    /**
     * Clear Cart
     */
    clearCart() {
        if (confirm('Are you sure you want to clear your cart?')) {
            localStorage.removeItem('cart');
            this.showFeedback('Cart cleared', 'success');
            this.speak('Cart cleared');
            
            if (this.currentPage === 'cart') {
                window.location.reload();
            }
        }
    }

    /**
     * Checkout
     */
    checkout() {
        if (this.currentPage === 'cart') {
            const checkoutButton = document.querySelector('button[onclick*="checkout"], .checkout-btn');
            if (checkoutButton) {
                checkoutButton.click();
                this.speak('Proceeding to checkout');
            }
        } else {
            this.navigateTo('cart.html', 'Opening cart for checkout');
        }
    }

    /**
     * Show Feedback Message
     */
    showFeedback(message, type = 'info') {
        if (!this.voiceFeedback || !this.feedbackText) return;
        this.feedbackText.textContent = message;
        this.voiceFeedback.className = `voice-feedback show ${type}`;

        // Update icon based on type
        const icon = this.voiceFeedback.querySelector('.feedback-icon');
        if (!icon) return;
        if (type === 'success') {
            icon.innerHTML = '<path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>';
        } else if (type === 'error') {
            icon.innerHTML = '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>';
        } else {
            icon.innerHTML = '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>';
        }

        // Auto-hide after delay
        setTimeout(() => {
            this.voiceFeedback.classList.remove('show');
        }, 4000);
    }

    /**
     * Show Notification
     */
    showNotification(message, type = 'info') {
        // Create notification element if it doesn't exist
        let notification = document.getElementById('voice-notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'voice-notification';
            notification.className = 'voice-notification';
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.className = `voice-notification show ${type}`;

        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    /**
     * Text-to-Speech
     */
    speak(text) {
        if (!text || !this.synthesis) return;
        // Cancel any ongoing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.1;
        utterance.pitch = 1.0;
        utterance.volume = 0.9;
        utterance.lang = 'en-US';

        this.synthesis.speak(utterance);
    }
}

// Initialize Voice Controller when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.voiceController = new VoiceController();
    });
} else {
    window.voiceController = new VoiceController();
}
