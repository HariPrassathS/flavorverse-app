/* === AI-Powered Automated Order Assistant === */
/* Handles: Voice/Text Order Placement, Tracking, Review, Cancellation */

// Voice Recognition Setup
let orderRecognition;
let isOrderListening = false;

// Language preference (sync with chatbot)
let orderLanguage = localStorage.getItem('chatLanguage') || 'kovai';

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    orderRecognition = new SpeechRecognition();
    orderRecognition.lang = orderLanguage === 'kovai' ? 'ta-IN' : 'en-US';
    orderRecognition.continuous = false;
    orderRecognition.interimResults = true; // Enable interim results for faster feedback
    orderRecognition.maxAlternatives = 1; // Only get top result for speed
}

document.addEventListener('DOMContentLoaded', () => {
    
    // Create AI Order Assistant UI (Floating Button)
    const assistantButton = document.createElement('div');
    assistantButton.id = 'ai-order-assistant-btn';
    assistantButton.innerHTML = '🤖';
    assistantButton.title = 'AI Order Assistant (Voice Commands)';
    assistantButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        z-index: 999;
        transition: all 0.3s ease;
        animation: pulse 2s infinite;
    `;

    // Create Order Assistant Panel
    const assistantPanel = document.createElement('div');
    assistantPanel.id = 'ai-order-assistant-panel';
    assistantPanel.style.display = 'none';
    assistantPanel.innerHTML = `
        <div id="ai-order-header">
            <span>🤖 AI Order Assistant</span>
            <div style="display: flex; gap: 5px; align-items: center;">
                <button id="ai-order-sort-btn" title="Sort Results" style="background: transparent; border: 2px solid white; color: white; border-radius: 50%; padding: 5px 8px; font-size: 14px; cursor: pointer; position: relative;">
                    <span class="material-icons" style="font-size: 16px;">sort</span>
                </button>
                <button id="ai-order-filter-btn" title="Filter by Prep Time" style="background: transparent; border: 2px solid white; color: white; border-radius: 50%; padding: 5px 8px; font-size: 14px; cursor: pointer; position: relative;">
                    <span class="material-icons" style="font-size: 16px;">filter_list</span>
                </button>
                <button id="ai-order-lang-toggle" title="Switch Language" style="background: transparent; border: 2px solid white; color: white; border-radius: 15px; padding: 5px 10px; font-size: 11px; cursor: pointer; font-weight: 600;">
                    ${orderLanguage === 'kovai' ? '🇮🇳 Tamil' : '🇬🇧 English'}
                </button>
                <span id="ai-order-close-btn" style="cursor: pointer; font-size: 24px;">&times;</span>
            </div>
        </div>
        <div id="ai-order-body">
            <div class="ai-order-intro">
                <h3>${orderLanguage === 'kovai' ? '🎤 Voice la sollungo machi!' : '🎤 Give Voice Commands!'}</h3>
                <p>${orderLanguage === 'kovai' 
                    ? 'Mic button ah press panni pesungo:'
                    : 'Press the mic button and speak:'}</p>
                <ul style="text-align: left; padding-left: 20px; margin: 10px 0;">
                    ${orderLanguage === 'kovai' ? `
                        <li>"Biryani irukka?" / "Search biryani"</li>
                        <li>"Quick dishes" / "Fast cooking"</li>
                        <li>"Cheap first" / "Best rated"</li>
                        <li>"2 biryani, 1 dosa order pannu"</li>
                        <li>"En order enna aachu?"</li>
                        <li>"5 stars kudukkanum"</li>
                    ` : `
                        <li>"Search biryani" / "Find pizza"</li>
                        <li>"Quick dishes" / "Fast cooking"</li>
                        <li>"Cheap first" / "Best rated"</li>
                        <li>"Order 2 biryani and 1 dosa"</li>
                        <li>"Track my order"</li>
                        <li>"Give 5 stars, excellent"</li>
                    `}
                </ul>
            </div>
            <div id="ai-order-messages"></div>
        </div>
        <div id="ai-order-footer">
            <button id="ai-order-voice-btn" title="Voice Command">🎤</button>
            <input type="text" id="ai-order-text-input" placeholder="${orderLanguage === 'kovai' ? 'Type command...' : 'Type your command...'}">
            <button id="ai-order-send-btn">Send</button>
        </div>
    `;

    // Add CSS for assistant panel
    const assistantStyle = document.createElement('style');
    assistantStyle.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        #ai-order-assistant-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
        }

        .ai-order-dropdown {
            position: absolute;
            top: 50px;
            right: 120px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1001;
            min-width: 180px;
            display: none;
            animation: slideDown 0.3s ease;
        }

        .ai-order-dropdown.show {
            display: block;
        }

        .ai-order-dropdown button {
            width: 100%;
            padding: 12px 16px;
            border: none;
            background: white;
            text-align: left;
            cursor: pointer;
            font-size: 14px;
            color: #2c3e50;
            transition: background 0.2s;
            border-bottom: 1px solid #ecf0f1;
        }

        .ai-order-dropdown button:hover {
            background: #f8f9fa;
        }

        .ai-order-dropdown button.active {
            background: #e8f4f8;
            color: #667eea;
            font-weight: 600;
        }

        .ai-order-dropdown button:first-child {
            border-top-left-radius: 8px;
            border-top-right-radius: 8px;
        }

        .ai-order-dropdown button:last-child {
            border-bottom: none;
            border-bottom-left-radius: 8px;
            border-bottom-right-radius: 8px;
        }

        #ai-order-assistant-btn.listening {
            background: linear-gradient(135deg, #f44336 0%, #e91e63 100%);
            animation: pulse 0.5s infinite;
        }

        #ai-order-assistant-panel {
            position: fixed;
            bottom: 90px;
            left: 20px;
            width: 480px;
            max-width: calc(100vw - 40px);
            height: 650px;
            background: white;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 1000;
        }

        #ai-order-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: bold;
            flex-shrink: 0;
        }

        #ai-order-body {
            flex-grow: 1;
            overflow-y: auto;
            padding: 15px;
            background: #f8f9fa;
        }

        .ai-order-intro {
            background: white;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 15px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .ai-order-intro h3 {
            margin: 0 0 10px 0;
            color: #667eea;
        }

        .ai-order-intro p {
            margin: 5px 0;
            color: #666;
        }

        .ai-order-intro ul {
            font-size: 13px;
            color: #555;
            line-height: 1.6;
        }

        #ai-order-messages {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .order-message {
            padding: 12px 15px;
            border-radius: 15px;
            max-width: 85%;
            word-wrap: break-word;
            animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .order-message.user {
            background: #667eea;
            color: white;
            align-self: flex-end;
            margin-left: auto;
        }

        .order-message.assistant {
            background: white;
            color: #333;
            align-self: flex-start;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .order-message.success {
            background: #28a745;
            color: white;
        }

        .order-message.error {
            background: #dc3545;
            color: white;
        }

        .order-message.loading {
            background: white;
            color: #999;
            font-style: italic;
        }

        #ai-order-footer {
            padding: 15px;
            background: white;
            border-top: 1px solid #e0e0e0;
            display: flex;
            gap: 10px;
            flex-shrink: 0;
        }

        #ai-order-voice-btn {
            width: 45px;
            height: 45px;
            border-radius: 50%;
            border: 2px solid #667eea;
            background: white;
            color: #667eea;
            font-size: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        #ai-order-voice-btn:hover {
            background: #667eea;
            color: white;
            transform: scale(1.05);
        }

        #ai-order-voice-btn.recording {
            background: #f44336;
            color: white;
            border-color: #f44336;
            animation: pulse 0.8s infinite;
        }

        #ai-order-text-input {
            flex-grow: 1;
            padding: 10px 15px;
            border: 2px solid #e0e0e0;
            border-radius: 25px;
            outline: none;
            font-size: 14px;
        }

        #ai-order-text-input:focus {
            border-color: #667eea;
        }

        #ai-order-send-btn {
            padding: 10px 20px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 25px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        #ai-order-send-btn:hover {
            background: #764ba2;
            transform: translateY(-2px);
        }

        @media (max-width: 768px) {
            #ai-order-assistant-panel {
                width: calc(100vw - 40px);
                height: 500px;
                bottom: 90px;
            }
        }
    `;

    document.head.appendChild(assistantStyle);
    document.body.appendChild(assistantButton);
    document.body.appendChild(assistantPanel);

    // === Event Listeners ===
    const voiceBtn = document.getElementById('ai-order-voice-btn');
    const sendBtn = document.getElementById('ai-order-send-btn');
    const textInput = document.getElementById('ai-order-text-input');
    const closeBtn = document.getElementById('ai-order-close-btn');
    const langToggle = document.getElementById('ai-order-lang-toggle');
    const messagesContainer = document.getElementById('ai-order-messages');

    // Toggle panel - NO LOGIN CHECK (backend handles auth)
    assistantButton.addEventListener('click', () => {
        const isHidden = assistantPanel.style.display === 'none';
        assistantPanel.style.display = isHidden ? 'flex' : 'none';
    });

    closeBtn.addEventListener('click', () => {
        assistantPanel.style.display = 'none';
    });

    // Language toggle
    langToggle.addEventListener('click', () => {
        orderLanguage = orderLanguage === 'kovai' ? 'english' : 'kovai';
        localStorage.setItem('chatLanguage', orderLanguage);
        langToggle.innerHTML = orderLanguage === 'kovai' ? '🇮🇳 Tamil' : '🇬🇧 English';
        textInput.placeholder = orderLanguage === 'kovai' ? 'Type command...' : 'Type your command...';
        
        // Update speech recognition language
        if (orderRecognition) {
            orderRecognition.lang = orderLanguage === 'kovai' ? 'ta-IN' : 'en-US';
        }
        
        const langMsg = orderLanguage === 'kovai' 
            ? '🇮🇳 Language changed to Tamil!' 
            : '🇬🇧 Language changed to English!';
        showToast(langMsg, 'success');
        
        // Update intro
        updateIntroMessage();
    });

    // Voice button
    voiceBtn.addEventListener('click', startOrderVoiceInput);

    // Send button
    sendBtn.addEventListener('click', () => sendOrderCommand(textInput.value));

    // Enter key
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendOrderCommand(textInput.value);
        }
    });

    // Sort and Filter dropdowns
    const sortBtn = document.getElementById('ai-order-sort-btn');
    const filterBtn = document.getElementById('ai-order-filter-btn');
    
    // Create sort dropdown
    const sortDropdown = document.createElement('div');
    sortDropdown.className = 'ai-order-dropdown';
    sortDropdown.id = 'ai-order-sort-dropdown';
    sortDropdown.innerHTML = `
        <button data-sort="price-low">💰 Price: Low to High</button>
        <button data-sort="price-high">💰 Price: High to Low</button>
        <button data-sort="rating-high">⭐ Rating: High to Low</button>
        <button data-sort="rating-low">⭐ Rating: Low to High</button>
        <button data-sort="prep-time-low">⏱️ Quick First</button>
        <button data-sort="prep-time-high">⏱️ Slow First</button>
    `;
    assistantPanel.appendChild(sortDropdown);
    
    // Create filter dropdown
    const filterDropdown = document.createElement('div');
    filterDropdown.className = 'ai-order-dropdown';
    filterDropdown.id = 'ai-order-filter-dropdown';
    filterDropdown.innerHTML = `
        <button data-filter="all">🍽️ All Dishes</button>
        <button data-filter="quick">⚡ Quick (&lt;15 min)</button>
        <button data-filter="medium">⏱️ Medium (15-30 min)</button>
        <button data-filter="slow">🐌 Slow (&gt;30 min)</button>
    `;
    assistantPanel.appendChild(filterDropdown);
    
    // Sort button click
    sortBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sortDropdown.classList.toggle('show');
        filterDropdown.classList.remove('show');
    });
    
    // Filter button click
    filterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        filterDropdown.classList.toggle('show');
        sortDropdown.classList.remove('show');
    });
    
    // Sort dropdown clicks
    sortDropdown.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            const sortMode = btn.dataset.sort;
            applyAISorting(sortMode);
            sortDropdown.classList.remove('show');
            
            // Update active state
            sortDropdown.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Voice feedback
            const sortMsg = orderLanguage === 'kovai' 
                ? `✅ ${btn.textContent} sort panna arambichiruchu!`
                : `✅ Sorting by ${btn.textContent}`;
            speakMessage(sortMsg);
            showToast(sortMsg, 'success');
        });
    });
    
    // Filter dropdown clicks
    filterDropdown.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            const filterMode = btn.dataset.filter;
            applyAIPrepTimeFilter(filterMode);
            filterDropdown.classList.remove('show');
            
            // Update active state
            filterDropdown.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Voice feedback
            const filterMsg = orderLanguage === 'kovai'
                ? `✅ ${btn.textContent} filter panna arambichiruchu!`
                : `✅ Filtered to ${btn.textContent}`;
            speakMessage(filterMsg);
            showToast(filterMsg, 'success');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        sortDropdown.classList.remove('show');
        filterDropdown.classList.remove('show');
    });

    // Voice recognition events
    if (orderRecognition) {
        orderRecognition.onresult = (event) => {
            const result = event.results[event.results.length - 1];
            const transcript = result[0].transcript;
            
            // Show interim results in input for immediate feedback
            textInput.value = transcript;
            
            // Only process and send when result is final
            if (result.isFinal) {
                isOrderListening = false;
                voiceBtn.classList.remove('recording');
                assistantButton.classList.remove('listening');
                
                // Send immediately when speech is finalized for fastest response
                sendOrderCommand(transcript);
            }
        };

        orderRecognition.onerror = (event) => {
            console.error('Voice recognition error:', event.error);
            isOrderListening = false;
            voiceBtn.classList.remove('recording');
            assistantButton.classList.remove('listening');
            showToast('Voice input failed. Try again! 🎤', 'error');
        };

        orderRecognition.onend = () => {
            isOrderListening = false;
            voiceBtn.classList.remove('recording');
            assistantButton.classList.remove('listening');
        };
    }

    // === Core Functions ===

    function startOrderVoiceInput() {
        if (!orderRecognition) {
            showToast('Voice input not supported in this browser 😢', 'error');
            return;
        }

        if (isOrderListening) {
            orderRecognition.stop();
            return;
        }

        try {
            orderRecognition.start();
            isOrderListening = true;
            voiceBtn.classList.add('recording');
            assistantButton.classList.add('listening');
            showToast(orderLanguage === 'kovai' ? '🎤 Listening... Pesungo machi!' : '🎤 Listening... Speak now!', 'info');
        } catch (error) {
            console.error('Voice start error:', error);
            showToast('Voice input failed. Try again! 😅', 'error');
        }
    }

    async function sendOrderCommand(command) {
        if (!command || command.trim() === '') return;

        // Check for voice sort/filter commands first
        if (handleAIVoiceSortFilterCommand(command)) {
            textInput.value = ''; // Clear input after command
            showToast('✅ Voice command executed!', 'success');
            return; // Command handled, no need to send to backend
        }

        // Add user message
        addOrderMessage(command, 'user');
        textInput.value = '';

        // Show loading
        const loadingMsg = orderLanguage === 'kovai' 
            ? 'Processing... konjam wait pannungo ⏳' 
            : 'Processing your command... ⏳';
        const loadingId = addOrderMessage(loadingMsg, 'loading');

        // Get current restaurant ID if on menu page
        let restaurantId = null;
        if (window.location.pathname.endsWith('menu.html')) {
            const params = new URLSearchParams(window.location.search);
            restaurantId = params.get('id');
        }

        // Get logged-in user from sessionStorage
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.id) {
            const authMsg = orderLanguage === 'kovai'
                ? '⚠️ Login pannanum machi! First ah login pannitu try pannungo. 🔐'
                : '⚠️ Please login first to use AI Order Assistant! 🔐';
            addOrderMessage(authMsg, 'error');
            removeOrderMessage(loadingId);
            
            // Redirect to login after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
            }, 2000);
            return;
        }

        try {
            const response = await fetch('/api/ai/order/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    command: command,
                    restaurantId: restaurantId ? parseInt(restaurantId) : null,
                    language: orderLanguage,
                    userId: loggedInUser.id // Send userId from sessionStorage
                })
            });

            // Remove loading message
            removeOrderMessage(loadingId);

            if (!response.ok) {
                // Handle authentication error
                if (response.status === 401) {
                    const authMsg = orderLanguage === 'kovai'
                        ? '⚠️ Login pannanum machi! First ah login pannitu try pannungo. 🔐'
                        : '⚠️ Please login first to use AI Order Assistant! 🔐';
                    addOrderMessage(authMsg, 'error');
                    
                    // Redirect to login after 2 seconds
                    setTimeout(() => {
                        window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
                    }, 2000);
                    return;
                }
                throw new Error('Command processing failed');
            }

            const result = await response.json();

            // Display response
            if (result.success) {
                addOrderMessage(result.message, 'success');
                
                // Speak the message in selected language
                speakMessage(result.message);
                
                // Show additional data if available
                if (result.data) {
                    // Handle ADD TO CART response (Voice Optimized)
                    if (result.intent === 'add_to_cart' && result.data.cartItems && Array.isArray(result.data.cartItems)) {
                        result.data.cartItems.forEach(cartItem => {
                            // Add to cart using global function
                            addItemToCartDirectly(
                                cartItem.id,
                                cartItem.name,
                                cartItem.price,
                                cartItem.restaurantId,
                                cartItem.restaurantName,
                                cartItem.preparationTime,
                                cartItem.quantity
                            );
                        });
                        
                        // Show success feedback with voice
                        const totalItems = result.data.totalItems || 1;
                        const voiceMsg = orderLanguage === 'kovai'
                            ? `${totalItems} item cart la add aagiduchu machi! 🛒`
                            : `${totalItems} item added to cart! 🛒`;
                        speakMessage(voiceMsg);
                    }
                    
                    // Display dish search results with details and Add to Cart buttons
                    if (result.data.dishes && Array.isArray(result.data.dishes)) {
                        result.data.dishes.forEach(dish => {
                            addDishCard(dish);
                        });
                    }
                    
                    // Display order confirmation details
                    if (result.data.orderId) {
                        const dataMsg = orderLanguage === 'kovai'
                            ? `📦 Order ID: #${result.data.orderId}`
                            : `📦 Order ID: #${result.data.orderId}`;
                        addOrderMessage(dataMsg, 'assistant');
                    }
                    if (result.data.totalPrice) {
                        const priceMsg = `💰 Total: ₹${result.data.totalPrice.toFixed(2)}`;
                        addOrderMessage(priceMsg, 'assistant');
                    }
                    if (result.data.estimatedTime) {
                        const timeMsg = orderLanguage === 'kovai'
                            ? `⏱️ ${result.data.estimatedTime} mins la ready aagidum!`
                            : `⏱️ Ready in ${result.data.estimatedTime} minutes!`;
                        addOrderMessage(timeMsg, 'assistant');
                    }
                }

                // Auto-refresh relevant pages
                if (result.intent === 'place_order') {
                    setTimeout(() => {
                        if (window.location.pathname.endsWith('my_orders.html')) {
                            location.reload();
                        }
                    }, 2000);
                }

            } else {
                addOrderMessage(result.message, 'assistant');
                // Speak clarification/error messages too
                speakMessage(result.message);
            }

        } catch (error) {
            console.error('Order command error:', error);
            removeOrderMessage(loadingId);
            
            // Show more specific error message
            let errorMsg;
            if (error.message && error.message.includes('Failed to fetch')) {
                errorMsg = orderLanguage === 'kovai'
                    ? '⚠️ Server connect panna mudiyala machi! Server start pannirukingala? 🔌'
                    : '⚠️ Cannot connect to server! Is the server running? 🔌';
            } else {
                errorMsg = orderLanguage === 'kovai'
                    ? 'Ayyo! Problem iruku machi 😅 Marupadiyum try pannungo!'
                    : 'Sorry, an error occurred. Please try again! 😅';
            }
            addOrderMessage(errorMsg, 'error');
        }
    }

    function addOrderMessage(text, type) {
        const messageId = 'msg-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.className = `order-message ${type}`;
        messageDiv.id = messageId;
        
        // Support multi-line text with proper formatting
        messageDiv.style.whiteSpace = 'pre-line';
        messageDiv.textContent = text;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        return messageId;
    }

    function removeOrderMessage(messageId) {
        const msgElement = document.getElementById(messageId);
        if (msgElement) {
            msgElement.remove();
        }
    }

    function addDishCard(dish) {
        const availabilityIcon = dish.available ? '✅' : '❌';
        const restaurantStatus = dish.restaurantOpen ? '🟢 Open' : '🔴 Closed';
        const statusColor = dish.restaurantOpen ? '#2ecc71' : '#e74c3c';
        const canOrder = dish.available && dish.restaurantOpen;
        
        const cardDiv = document.createElement('div');
        cardDiv.className = 'order-dish-card';
        cardDiv.innerHTML = `
            <div style="background: white; border-radius: 12px; padding: 15px; margin: 10px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.1); border-left: 4px solid ${statusColor};">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <div style="flex: 1;">
                        <h4 style="margin: 0 0 5px 0; color: #2c3e50; font-size: 16px;">${availabilityIcon} ${dish.name}</h4>
                        <p style="margin: 3px 0; color: #7f8c8d; font-size: 13px;">🏪 ${dish.restaurantName}</p>
                        <p style="margin: 3px 0; color: ${statusColor}; font-size: 12px; font-weight: 600;">${restaurantStatus}</p>
                    </div>
                    <div style="text-align: right;">
                        <p style="margin: 0; color: #27ae60; font-size: 18px; font-weight: 700;">₹${dish.price}</p>
                        <p style="margin: 3px 0 0 0; color: #95a5a6; font-size: 11px;">⏱️ ${dish.prepTime} min</p>
                    </div>
                </div>
                ${dish.description ? `<p style="margin: 8px 0; color: #7f8c8d; font-size: 13px; line-height: 1.4;">${dish.description}</p>` : ''}
                ${canOrder ? `
                    <button onclick="addToCartFromAI(${dish.id}, '${dish.name.replace(/'/g, "\\'")}', ${dish.price}, ${dish.restaurantId}, '${dish.restaurantName.replace(/'/g, "\\'")}', ${dish.prepTime})" 
                        style="width: 100%; margin-top: 10px; padding: 10px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 14px; transition: transform 0.2s;"
                        onmouseover="this.style.transform='scale(1.02)'" 
                        onmouseout="this.style.transform='scale(1)'">
                        🛒 ${orderLanguage === 'kovai' ? 'Cart la podunga!' : 'Add to Cart'}
                    </button>
                ` : `
                    <button disabled style="width: 100%; margin-top: 10px; padding: 10px; background: #95a5a6; color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 14px; cursor: not-allowed;">
                        ${orderLanguage === 'kovai' ? '❌ Order panna mudiyathu' : '❌ Cannot Order'}
                    </button>
                `}
            </div>
        `;
        
        messagesContainer.appendChild(cardDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function updateIntroMessage() {
        const intro = document.querySelector('.ai-order-intro');
        if (intro) {
            intro.innerHTML = `
                <h3>${orderLanguage === 'kovai' ? '🎤 Voice la sollungo machi!' : '🎤 Give Voice Commands!'}</h3>
                <p>${orderLanguage === 'kovai' 
                    ? 'Mic button ah press panni pesungo:'
                    : 'Press the mic button and speak:'}</p>
                <ul style="text-align: left; padding-left: 20px; margin: 10px 0;">
                    ${orderLanguage === 'kovai' ? `
                        <li>"Biryani irukka?" / "Search biryani"</li>
                        <li>"Quick dishes" / "Fast cooking"</li>
                        <li>"Cheap first" / "Best rated"</li>
                        <li>"2 biryani, 1 dosa order pannu"</li>
                        <li>"En order enna aachu?"</li>
                        <li>"5 stars kudukkanum"</li>
                    ` : `
                        <li>"Search biryani" / "Find pizza"</li>
                        <li>"Quick dishes" / "Fast cooking"</li>
                        <li>"Cheap first" / "Best rated"</li>
                        <li>"Order 2 biryani and 1 dosa"</li>
                        <li>"Track my order"</li>
                        <li>"Give 5 stars, excellent"</li>
                    `}
                </ul>
            `;
        }
    }

    function showToast(message, type = 'info') {
        if (typeof Toastify !== 'undefined') {
            const bgColors = {
                success: 'linear-gradient(to right, #00b09b, #96c93d)',
                error: 'linear-gradient(to right, #ff5f6d, #ffc371)',
                info: 'linear-gradient(to right, #667eea, #764ba2)'
            };
            Toastify({
                text: message,
                duration: 3000,
                gravity: 'top',
                position: 'right',
                style: { background: bgColors[type] || bgColors.info }
            }).showToast();
        }
    }

    // Text-to-Speech function
    function speakMessage(text) {
        if (!text || !('speechSynthesis' in window)) return;
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        // Create utterance with optimized settings for speed
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set language based on current preference
        utterance.lang = orderLanguage === 'kovai' ? 'ta-IN' : 'en-US';
        utterance.rate = 1.3; // Faster speech rate for quicker responses
        utterance.pitch = 1.0;
        utterance.volume = 1.0; // Max volume for clarity
        
        // Speak immediately
        window.speechSynthesis.speak(utterance);
    }

    // === Quick Action Buttons (Optional - for My Orders page) ===
    if (window.location.pathname.endsWith('my_orders.html')) {
        addQuickActionButtons();
    }
});

// Add quick action buttons to order cards
function addQuickActionButtons() {
    setTimeout(() => {
        const orderCards = document.querySelectorAll('.order-card');
        orderCards.forEach(card => {
            // Check if buttons already added
            if (card.querySelector('.ai-quick-actions')) return;

            const orderId = card.getAttribute('data-order-id');
            const status = card.getAttribute('data-order-status');

            if (orderId) {
                const actionsDiv = document.createElement('div');
                actionsDiv.className = 'ai-quick-actions';
                actionsDiv.style.cssText = 'display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap;';

                // Track button
                const trackBtn = document.createElement('button');
                trackBtn.className = 'btn btn-small';
                trackBtn.textContent = '📍 Track';
                trackBtn.onclick = () => quickTrackOrder(orderId);
                actionsDiv.appendChild(trackBtn);

                // Cancel button (only for pending/preparing orders)
                if (status && (status === 'PENDING' || status === 'PREPARING')) {
                    const cancelBtn = document.createElement('button');
                    cancelBtn.className = 'btn btn-small btn-delete';
                    cancelBtn.textContent = '❌ Cancel';
                    cancelBtn.onclick = () => quickCancelOrder(orderId);
                    actionsDiv.appendChild(cancelBtn);
                }

                // Review button (only for delivered orders)
                if (status && status === 'DELIVERED') {
                    const reviewBtn = document.createElement('button');
                    reviewBtn.className = 'btn btn-small btn-secondary';
                    reviewBtn.textContent = '⭐ Review';
                    reviewBtn.onclick = () => quickReviewOrder(orderId);
                    actionsDiv.appendChild(reviewBtn);
                }

                const orderActions = card.querySelector('.order-card-actions');
                if (orderActions) {
                    orderActions.appendChild(actionsDiv);
                }
            }
        });
    }, 1000);
}

// Quick action functions
async function quickTrackOrder(orderId) {
    const command = orderLanguage === 'kovai' 
        ? `Order ${orderId} track pannu`
        : `Track order ${orderId}`;
    
    // Open assistant panel and send command
    document.getElementById('ai-order-assistant-panel').style.display = 'flex';
    document.getElementById('ai-order-text-input').value = command;
    document.getElementById('ai-order-send-btn').click();
}

async function quickCancelOrder(orderId) {
    const confirmMsg = orderLanguage === 'kovai'
        ? 'Order cancel pannalama machi?'
        : 'Are you sure you want to cancel this order?';
    
    if (confirm(confirmMsg)) {
        const command = orderLanguage === 'kovai'
            ? `Order ${orderId} cancel pannu`
            : `Cancel order ${orderId}`;
        
        document.getElementById('ai-order-assistant-panel').style.display = 'flex';
        document.getElementById('ai-order-text-input').value = command;
        document.getElementById('ai-order-send-btn').click();
    }
}

// Check if user is logged in
async function checkLoginStatus() {
    // Check BOTH localStorage AND sessionStorage
    const username = localStorage.getItem('username') || sessionStorage.getItem('username');
    const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');
    
    // Also check loggedInUser from sessionStorage
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        try {
            const user = JSON.parse(loggedInUser);
            if (user && user.username && user.id) {
                // Sync to localStorage
                localStorage.setItem('username', user.username);
                localStorage.setItem('userId', user.id);
                return true;
            }
        } catch (e) {
            console.error('Error parsing loggedInUser:', e);
        }
    }
    
    // Simple check - if username exists, consider logged in
    if (username && userId) {
        return true;
    }
    
    console.log('Login check failed - username:', username, 'userId:', userId);
    return false;
}

async function quickReviewOrder(orderId) {
    const rating = prompt(orderLanguage === 'kovai' 
        ? 'Rating kudunga (1-5 stars):'
        : 'Enter rating (1-5 stars):');
    
    if (rating && rating >= 1 && rating <= 5) {
        const comment = prompt(orderLanguage === 'kovai'
            ? 'Review comment (optional):'
            : 'Review comment (optional):') || 'Good experience';
        
        const command = orderLanguage === 'kovai'
            ? `Order ${orderId} ku ${rating} stars. ${comment}`
            : `Give ${rating} stars for order ${orderId}. ${comment}`;
        
        document.getElementById('ai-order-assistant-panel').style.display = 'flex';
        document.getElementById('ai-order-text-input').value = command;
        document.getElementById('ai-order-send-btn').click();
    }
}

// Global function to add items to cart from AI Order Assistant (Button Click)
window.addToCartFromAI = function(itemId, itemName, price, restaurantId, restaurantName, prepTime) {
    addItemToCartDirectly(itemId, itemName, price, restaurantId, restaurantName, prepTime, 1);
};

// Core function to add items directly to cart (used by both voice and button)
function addItemToCartDirectly(itemId, itemName, price, restaurantId, restaurantName, prepTime, quantity = 1) {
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
    
    // Update cart badge if exists
    updateCartBadge();
    
    // Get current language preference
    const orderLanguage = localStorage.getItem('chatLanguage') || 'kovai';
    
    // Show success toast
    const successMsg = orderLanguage === 'kovai'
        ? `✅ ${itemName} cart la add aayiduchu! 🛒`
        : `✅ ${itemName} added to cart! 🛒`;
    
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: successMsg,
            duration: 3000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #00b09b, #96c93d)' }
        }).showToast();
    } else {
        alert(successMsg);
    }
    
    // Trigger cart update event if on menu page
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
};

// Helper function to update cart badge
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update badge in header if it exists
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// ===============================================
// === VOICE SORT & FILTER COMMANDS ===
// ===============================================

function handleAIVoiceSortFilterCommand(command) {
    const lowerCommand = command.toLowerCase();
    
    // Sort command patterns - expanded with more variations
    const sortPatterns = {
        'price-low': ['cheap first', 'low price', 'cheapest', 'affordable first', 'budget friendly', 'price low', 'cheap to expensive'],
        'price-high': ['expensive first', 'high price', 'costly first', 'premium first', 'price high', 'expensive to cheap'],
        'rating-high': ['best rated', 'high rating', 'top rated', 'best first', 'highest rating', 'rating high'],
        'rating-low': ['low rating', 'worst first', 'lowest rating', 'rating low'],
        'prep-time-low': ['quick first', 'fast first', 'quick preparation', 'fast cooking', 'quick cooking', 'speedy first', 'fastest first', 'fast preparation'],
        'prep-time-high': ['slow first', 'long preparation', 'slow cooking', 'takes time', 'slowest first']
    };
    
    // Filter command patterns - expanded with more variations
    const filterPatterns = {
        'quick': ['quick dishes', 'fast dishes', 'quick food', 'fast food', 'under 15', 'speedy dishes', 'fast cooking'],
        'medium': ['medium dishes', 'moderate time', '15 to 30', 'normal time', 'medium time'],
        'slow': ['slow dishes', 'long dishes', 'over 30', 'takes time dishes', 'slow cooking'],
        'all': ['all dishes', 'show all', 'remove filter', 'clear filter', 'everything', 'show everything']
    };
    
    // Check sort patterns
    for (const [sortMode, patterns] of Object.entries(sortPatterns)) {
        if (patterns.some(pattern => lowerCommand.includes(pattern))) {
            applyAISorting(sortMode);
            updateAISortUI(sortMode);
            
            // Specific voice feedback based on sort mode
            let sortMsg = '';
            if (orderLanguage === 'kovai') {
                switch(sortMode) {
                    case 'price-low': sortMsg = 'குறைஞ்ச விலையில் இருந்து sort பண்ணிருச்சு!'; break;
                    case 'price-high': sortMsg = 'அதிக விலையில் இருந்து sort பண்ணிருச்சு!'; break;
                    case 'rating-high': sortMsg = 'நல்ல rating இருந்து sort பண்ணிருச்சு!'; break;
                    case 'prep-time-low': sortMsg = 'Fast cooking dishes first!'; break;
                    default: sortMsg = 'Sort பண்ணிருச்சு மாச்சி!';
                }
            } else {
                switch(sortMode) {
                    case 'price-low': sortMsg = 'Sorted by price, cheapest first!'; break;
                    case 'price-high': sortMsg = 'Sorted by price, expensive first!'; break;
                    case 'rating-high': sortMsg = 'Sorted by rating, best first!'; break;
                    case 'rating-low': sortMsg = 'Sorted by rating, lowest first!'; break;
                    case 'prep-time-low': sortMsg = 'Sorted by prep time, quickest first!'; break;
                    case 'prep-time-high': sortMsg = 'Sorted by prep time, slowest first!'; break;
                    default: sortMsg = 'Sorting applied!';
                }
            }
            speakMessage(sortMsg);
            showToast(sortMsg, 'success');
            return true;
        }
    }
    
    // Check filter patterns
    for (const [filterMode, patterns] of Object.entries(filterPatterns)) {
        if (patterns.some(pattern => lowerCommand.includes(pattern))) {
            applyAIPrepTimeFilter(filterMode);
            updateAIFilterUI(filterMode);
            
            // Specific voice feedback based on filter
            let filterMsg = '';
            if (orderLanguage === 'kovai') {
                switch(filterMode) {
                    case 'quick': filterMsg = 'Quick dishes filter பண்ணிருச்சு! 15 நிமிஷத்துக்கு கீழ!'; break;
                    case 'medium': filterMsg = 'Medium dishes filter பண்ணிருச்சு! 15 to 30 நிமிஷம்!'; break;
                    case 'slow': filterMsg = 'Slow dishes filter பண்ணிருச்சு! 30 நிமிஷத்துக்கு மேல!'; break;
                    case 'all': filterMsg = 'எல்லா dishes யும் காட்டுது!'; break;
                }
            } else {
                switch(filterMode) {
                    case 'quick': filterMsg = 'Filtering quick dishes under 15 minutes!'; break;
                    case 'medium': filterMsg = 'Filtering medium dishes, 15 to 30 minutes!'; break;
                    case 'slow': filterMsg = 'Filtering slow dishes over 30 minutes!'; break;
                    case 'all': filterMsg = 'Showing all dishes!'; break;
                }
            }
            speakMessage(filterMsg);
            showToast(filterMsg, 'success');
            return true;
        }
    }
    
    return false; // No sort/filter command detected
}

function applyAISorting(sortMode) {
    const dishCards = Array.from(document.querySelectorAll('.order-dish-card'));
    
    if (dishCards.length === 0) {
        const noResultsMsg = orderLanguage === 'kovai'
            ? '⚠️ Search pannittu sort pannungo machi! First ah biryani, pizza nu search pannungo!'
            : '⚠️ Please search for dishes first! Try searching for biryani, pizza, or dosa.';
        
        if (typeof Toastify !== 'undefined') {
            Toastify({
                text: noResultsMsg,
                duration: 5000,
                gravity: 'top',
                position: 'right',
                style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
            }).showToast();
        }
        speakMessage(noResultsMsg);
        return;
    }
    
    const parent = dishCards[0].parentElement;
    
    dishCards.sort((a, b) => {
        // Extract price
        const priceA = parseFloat(a.querySelector('p[style*="color: #27ae60"]')?.textContent.replace(/[₹,]/g, '') || 0);
        const priceB = parseFloat(b.querySelector('p[style*="color: #27ae60"]')?.textContent.replace(/[₹,]/g, '') || 0);
        
        // Extract prep time
        const prepTimeA = parseInt(a.querySelector('p[style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || 15);
        const prepTimeB = parseInt(b.querySelector('p[style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || 15);
        
        // Extract rating (if available) - check for star emoji or rating text
        const ratingTextA = a.textContent;
        const ratingTextB = b.textContent;
        const ratingA = parseFloat(ratingTextA.match(/(\d+\.?\d*)\s*(?:stars?|⭐)/i)?.[1] || 4.0);
        const ratingB = parseFloat(ratingTextB.match(/(\d+\.?\d*)\s*(?:stars?|⭐)/i)?.[1] || 4.0);
        
        switch(sortMode) {
            case 'price-low': return priceA - priceB;
            case 'price-high': return priceB - priceA;
            case 'rating-high': return ratingB - ratingA;
            case 'rating-low': return ratingA - ratingB;
            case 'prep-time-low': return prepTimeA - prepTimeB;
            case 'prep-time-high': return prepTimeB - prepTimeA;
            default: return 0;
        }
    });
    
    // Re-append sorted cards
    dishCards.forEach(card => parent.appendChild(card));
}

function applyAIPrepTimeFilter(filterMode) {
    const dishCards = document.querySelectorAll('.order-dish-card');
    
    // Check if there are any dishes to filter
    if (dishCards.length === 0) {
        const noResultsMsg = orderLanguage === 'kovai'
            ? '⚠️ Search pannittu filter pannungo machi! First ah biryani, pizza nu search pannungo!'
            : '⚠️ Please search for dishes first! Try searching for biryani, pizza, or dosa.';
        
        if (typeof Toastify !== 'undefined') {
            Toastify({
                text: noResultsMsg,
                duration: 5000,
                gravity: 'top',
                position: 'right',
                style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
            }).showToast();
        }
        speakMessage(noResultsMsg);
        return;
    }
    
    dishCards.forEach(card => {
        const prepTimeText = card.querySelector('p[style*="⏱️"]')?.textContent || '';
        const prepTime = parseInt(prepTimeText.match(/\d+/)?.[0] || 15);
        
        let shouldShow = false;
        switch(filterMode) {
            case 'quick':
                shouldShow = prepTime < 15;
                break;
            case 'medium':
                shouldShow = prepTime >= 15 && prepTime <= 30;
                break;
            case 'slow':
                shouldShow = prepTime > 30;
                break;
            case 'all':
            default:
                shouldShow = true;
        }
        
        card.style.display = shouldShow ? 'block' : 'none';
    });
    
    // Announce filtered count
    const visibleCount = Array.from(dishCards).filter(card => card.style.display !== 'none').length;
    const countMsg = orderLanguage === 'kovai'
        ? `${visibleCount} dishes kanduchu!`
        : `Found ${visibleCount} dishes!`;
    speakMessage(countMsg);
}

function updateAISortUI(sortMode) {
    const sortDropdown = document.getElementById('ai-order-sort-dropdown');
    if (sortDropdown) {
        sortDropdown.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.sort === sortMode) {
                btn.classList.add('active');
            }
        });
    }
}

function updateAIFilterUI(filterMode) {
    const filterDropdown = document.getElementById('ai-order-filter-dropdown');
    if (filterDropdown) {
        filterDropdown.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filterMode) {
                btn.classList.add('active');
            }
        });
    }
}
