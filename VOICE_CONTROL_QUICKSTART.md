
# 🎤 QUICK START: Voice Control Testing

## 🚀 Steps to Test Voice Control

### 1️⃣ **Start the Application**

```powershell
cd "c:\Starkbites to work 1"
.\mvnw.cmd spring-boot:run
```

Wait for: `Started FlavorverseApplication in X seconds`

---

### 2️⃣ **Open Browser**

Navigate to: **http://localhost:8080/index.html**

Browser: **Chrome** or **Edge** (recommended)

---

### 3️⃣ **Allow Microphone Access**

When prompted, click **"Allow"** for microphone permissions

---

### 4️⃣ **Locate Voice Button**

Look for the **floating purple button** at bottom-right corner:

```
🎤 Voice Ready
```

---

### 5️⃣ **Activate Voice Control**

**Say clearly**: `"voice command"`

Button should turn **blue** and you'll hear: 
> "Voice control activated. How can I help you?"

---

## 🎯 Test Commands

### ✅ **Test 1: Navigation**
```
Say: "go home"
Expected: Page refreshes or stays on home
```

### ✅ **Test 2: List Restaurants**
```
Say: "list restaurants"
Expected: Voice reads available restaurants
```

### ✅ **Test 3: Open Restaurant**
```
Say: "open [restaurant name from your database]"
Example: "open Kovai Kitchen"
Expected: Menu page opens
```

### ✅ **Test 4: Restaurant Not Found**
```
Say: "open NonExistentPlace"
Expected: Error notification + voice feedback
```

### ✅ **Test 5: Search**
```
1. Open a restaurant menu first
2. Say: "search biryani"
Expected: Matching items highlight
```

### ✅ **Test 6: Cart Navigation**
```
Say: "open cart"
Expected: Cart page opens
```

### ✅ **Test 7: Go Back**
```
Say: "go back"
Expected: Previous page loads
```

---

## 🎨 Visual Indicators

### **Button States**:
- 🟣 **Purple**: Ready (continuous listening)
- 🔵 **Blue**: Activated (ready for commands)
- 🔴 **Pink**: Processing (pulsing animation)

### **Feedback Panels**:
- 🟢 **Green**: Success
- 🔴 **Red**: Error
- 🔵 **Blue**: Info

---

## 🛠️ Troubleshooting

### **Problem**: Voice button not visible
**Solution**: 
- Check browser console (F12)
- Verify `voice_styles.css` loaded
- Hard refresh (Ctrl + Shift + R)

### **Problem**: Commands not recognized
**Solution**:
- Ensure microphone is working
- Speak clearly, no need to shout
- Reduce background noise
- Check if you said "voice command" first

### **Problem**: Restaurant not opening
**Solution**:
- Check restaurant name matches database
- Use fuzzy matching: "biryani" matches "Biryani Palace"
- Say "list restaurants" to hear available options

---

## 🎓 Pro Tips

1. **Speak naturally** - System handles variations
2. **Wait for feedback** - Each command gives visual confirmation
3. **Use help panel** - Click "?" button for full command list
4. **Manual navigation works** - You can mix voice + clicking
5. **Deactivate anytime** - Say "voice off" or click button

---

## 📋 Full Command Reference

### **Navigation**
- "go home"
- "open cart" / "view cart"
- "my orders"
- "profile"
- "track order"
- "go back"

### **Restaurants**
- "list restaurants"
- "open [restaurant name]"
- "close restaurant"
- "close menu"

### **Search**
- "search [item]"
- "find [category]"
- "show chicken dishes"
- "veg items"
- "search biryani in restaurants"

### **Cart**
- "add [item] to cart"
- "remove [item]"
- "clear cart"
- "checkout"

---

## 🎉 Expected Experience

```
User: "voice command"
System: 🔵 Button turns blue
System: 🔊 "Voice control activated. How can I help you?"

User: "open Kovai Kitchen"
System: ✅ Green notification: "Opening Kovai Kitchen"
System: 🔊 "Opening Kovai Kitchen"
System: 🌐 Page navigates to menu.html?restaurantId=X

User: "search biryani"
System: ✅ Items with "biryani" highlight with purple glow
System: 📢 "Found 2 items matching 'biryani'"
System: 🔊 "Found 2 items matching biryani"

User: "add chicken biryani to cart"
System: ✅ Cart count updates
System: 🔊 "Added Chicken Biryani to cart"
```

---

## 📞 Need Help?

1. **Click the "?" button** on voice panel for built-in help
2. **Check browser console** (F12) for errors
3. **Review**: `VOICE_CONTROL_SYSTEM.md` for detailed docs

---

**Ready to test? Start the app and say "voice command"!** 🎤✨
