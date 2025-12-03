# 🔧 Voice Control - Troubleshooting & Fixes Applied

## ✅ Issues Fixed

### **1. Microphone Permission Handling**
**Problem:** Voice control would fail silently if microphone access was denied.

**Fix Applied:**
- Added specific error handling for `not-allowed` and `service-not-allowed` errors
- Shows clear error message: "Microphone access denied. Please allow microphone in browser settings."
- Provides voice feedback for the error
- Stops listening state properly

### **2. Recognition Restart Logic**
**Problem:** Voice recognition would sometimes fail to restart after errors or interruptions.

**Fix Applied:**
- Improved `onRecognitionEnd()` with better error handling
- Added retry logic with exponential backoff (100ms, then 1000ms)
- Checks `isListening` state before attempting restart
- Handles `aborted` errors gracefully

### **3. Add to Cart Functionality**
**Problem:** Voice command "add [item] to cart" couldn't find the buttons in the DOM.

**Fix Applied:**
- Added `data-item-id` and `data-item-name` attributes to menu item cards
- Added `menu-item-card` class for better targeting
- Added `.add-to-cart-btn` class to buttons
- Implemented multiple selector strategies (fallback chain)
- Added fuzzy matching for item names
- Better error messages and logging

### **4. Restaurant Cards**
**Problem:** Voice control couldn't identify restaurants on home page.

**Fix Applied:**
- Added `data-restaurant-id` and `data-restaurant-name` attributes to restaurant cards
- Enables voice commands like "open [restaurant name]"

### **5. Recognition Already Running Error**
**Problem:** Attempting to start recognition when already running caused crashes.

**Fix Applied:**
- Added check for `isListening` state before starting
- Catches "already started" error gracefully
- Better state management

### **6. Debugging and Logging**
**Problem:** Hard to diagnose issues without proper logging.

**Fix Applied:**
- Added comprehensive console logging
- Shows activation status
- Logs command processing
- Logs restaurant and menu item loading

---

## 🧪 How to Test

### **Step 1: Test Page**
Navigate to: **http://localhost:8080/voice_test.html**

This page shows:
- ✅ System status (browser support, VoiceController loaded)
- ✅ Real-time console output
- ✅ Quick test buttons
- ✅ Live status updates

### **Step 2: Check Browser Console**
Open browser DevTools (F12) and look for:
```
Voice recognition started successfully
Loaded X restaurants
Voice control activated
Processing command: [your command]
```

### **Step 3: Test on Actual Pages**

#### **Home Page Test:**
1. Go to http://localhost:8080/index.html
2. Allow microphone when prompted
3. Look for purple voice button (bottom-right)
4. Say: "voice command"
5. Button should turn blue
6. Say: "list restaurants"
7. Should hear restaurant names

#### **Menu Page Test:**
1. Click any restaurant to open menu
2. Say: "voice command"
3. Say: "search biryani"
4. Items should highlight
5. Say: "add chicken biryani to cart"
6. Item should be added to cart

---

## 🐛 Common Issues & Solutions

### **Issue 1: Voice button not visible**

**Symptoms:** No floating button on page

**Solutions:**
1. Check browser console for errors
2. Verify `voice_styles.css` is loaded
3. Hard refresh: `Ctrl + Shift + R`
4. Check if CSS is cached: `Ctrl + F5`

**Test:**
```javascript
// In browser console:
document.querySelector('.voice-control-btn')
// Should return: <button id="voice-control-btn"...>
```

---

### **Issue 2: Microphone not working**

**Symptoms:** Commands not recognized, no transcript shown

**Solutions:**
1. **Check browser permissions:**
   - Chrome: `chrome://settings/content/microphone`
   - Edge: `edge://settings/content/microphone`
   - Allow for `localhost`

2. **Test microphone:**
   - Try other voice apps (Google search voice)
   - Check Windows sound settings
   - Test with online microphone test

3. **Browser console check:**
```javascript
navigator.mediaDevices.getUserMedia({ audio: true })
  .then(() => console.log('✓ Microphone access granted'))
  .catch(err => console.error('✗ Microphone error:', err));
```

---

### **Issue 3: Commands not recognized**

**Symptoms:** Transcript shows but no action happens

**Solutions:**
1. **Ensure activation:**
   - Say "voice command" first
   - Button should turn blue (not just purple)
   - Check console: "Voice control activated"

2. **Check command syntax:**
   ```
   ✓ "voice command"
   ✓ "open kovai kitchen"
   ✓ "search biryani"
   
   ✗ "open menu" (needs restaurant name)
   ✗ "search" (needs search term)
   ```

3. **Debug in console:**
```javascript
// Check if active:
window.voiceController.isActive
// Should return: true

// Check if listening:
window.voiceController.isListening
// Should return: true

// Manual test:
window.voiceController.processVoiceCommand('list restaurants');
```

---

### **Issue 4: "Add to cart" not working**

**Symptoms:** Voice says "Added" but cart doesn't update

**Solutions:**
1. **Verify you're on menu page:**
   - URL should be: `menu.html?id=X`
   - Menu items should be visible

2. **Check item name:**
   ```
   ✓ "add biryani to cart" (partial match works)
   ✓ "add chicken biryani to cart" (exact match)
   
   ✗ "add food to cart" (too generic)
   ```

3. **Debug:**
```javascript
// Check if menu items loaded:
window.voiceController.menuItems
// Should return: Array of menu items

// Check button exists:
document.querySelector('.add-to-cart-btn')
// Should return: <button class="btn add-to-cart-btn"...>
```

---

### **Issue 5: Recognition stops working**

**Symptoms:** Was working, then stopped

**Solutions:**
1. **Reload page:** `F5`
2. **Check recognition state:**
```javascript
window.voiceController.isListening
// If false, manually restart:
window.voiceController.startListening();
```

3. **Check for errors:**
   - Open browser console
   - Look for red error messages
   - Check for "not-allowed" or "network" errors

4. **Clear browser data:**
   - `Ctrl + Shift + Delete`
   - Clear "Cached images and files"
   - Clear "Site settings"

---

### **Issue 6: Restaurant not found**

**Symptoms:** "Sorry, I couldn't find restaurant..."

**Solutions:**
1. **Check exact name:**
```javascript
// Get list of restaurants:
window.voiceController.restaurants
// Will show: [{ id: 1, name: "Kovai Kitchen", ... }, ...]
```

2. **Use fuzzy matching:**
   ```
   ✓ "open kovai" → Matches "Kovai Kitchen"
   ✓ "open biryani place" → Matches "Paradise Biryani Palace"
   ✓ "open pizza" → Matches "Pizza Corner"
   ```

3. **List all restaurants first:**
   - Say: "list restaurants"
   - Listen to names
   - Use exact or partial name

---

## 🔍 Debug Commands

Run these in browser console to diagnose issues:

```javascript
// 1. Check VoiceController exists
typeof window.voiceController
// Expected: "object"

// 2. Check recognition support
'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
// Expected: true

// 3. Check current state
console.log('Is Listening:', window.voiceController.isListening);
console.log('Is Active:', window.voiceController.isActive);
console.log('Current Page:', window.voiceController.currentPage);

// 4. Check loaded data
console.log('Restaurants:', window.voiceController.restaurants.length);
console.log('Menu Items:', window.voiceController.menuItems.length);

// 5. Manual command test
window.voiceController.processVoiceCommand('voice command');
window.voiceController.processVoiceCommand('list restaurants');

// 6. Force recognition restart
window.voiceController.stopListening();
setTimeout(() => window.voiceController.startListening(), 500);

// 7. Check UI elements
console.log('Voice Button:', document.querySelector('.voice-control-btn'));
console.log('Voice Indicator:', document.querySelector('.voice-indicator'));

// 8. Test speech synthesis
window.voiceController.speak('Testing voice output');
```

---

## 📊 Performance Checks

```javascript
// Memory usage
console.log('Recognition object:', !!window.voiceController.recognition);
console.log('Synthesis object:', !!window.voiceController.synthesis);

// Event listeners
console.log('Button listeners:', window.voiceController.voiceButton);

// Data size
console.log('Restaurants:', window.voiceController.restaurants.length);
console.log('Menu items:', window.voiceController.menuItems.length);
```

---

## 🎯 Expected Behavior

### **Successful Flow:**

1. **Page Load:**
   ```
   [INFO] Voice recognition started successfully
   [INFO] Loaded X restaurants
   [INFO] VoiceController initialized
   ```

2. **Activation:**
   ```
   User: "voice command"
   [INFO] Processing command: voice command
   [INFO] Voice control activated
   System: 🔊 "Voice control activated. How can I help you?"
   Button: 🟣 → 🔵 (Purple to Blue)
   ```

3. **Command Execution:**
   ```
   User: "list restaurants"
   [INFO] Processing command: list restaurants
   System: 🔊 "Available restaurants are: [names]"
   Feedback: ✅ Green notification
   ```

4. **Navigation:**
   ```
   User: "open kovai kitchen"
   [INFO] Opening Kovai Kitchen
   System: 🌐 Navigates to menu.html?id=X
   ```

---

## 🆘 Still Not Working?

### **Emergency Reset:**

1. **Clear everything:**
```javascript
// In browser console:
localStorage.clear();
sessionStorage.clear();
location.reload(true);
```

2. **Rebuild Maven:**
```powershell
cd "c:\Starkbites to work 1"
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

3. **Check file permissions:**
   - Ensure `VoiceController.js` is in: `src/main/resources/static/`
   - Ensure `voice_styles.css` is in: `src/main/resources/static/`

4. **Verify integration:**
   - Open `index.html` source (Ctrl+U)
   - Check for: `<script src="VoiceController.js"`
   - Check for: `<link rel="stylesheet" href="voice_styles.css"`

---

## 📞 Contact & Support

If issues persist:
1. Check browser console (F12) → Console tab
2. Copy all error messages
3. Note: Browser name & version
4. Note: What command you tried
5. Note: Expected vs actual behavior

---

## ✅ Quick Verification Checklist

- [ ] Microphone permission granted
- [ ] Chrome or Edge browser (latest)
- [ ] Application running on localhost:8080
- [ ] Voice button visible (bottom-right)
- [ ] Browser console shows no errors
- [ ] Can say "voice command" and button turns blue
- [ ] Test page (voice_test.html) shows all green checkmarks

---

**Last Updated:** November 18, 2025  
**Status:** All known issues fixed ✅  
**Test URL:** http://localhost:8080/voice_test.html
