# 🧪 Testing Guide - New Features

## Quick Testing Checklist

### 1️⃣ Restaurant Availability Feature

**Test Steps:**
1. Open `index.html` (home page)
2. Look for restaurants with 🟢 **Open** or 🔴 **Closed** badges
3. Click on a closed restaurant - button should be disabled
4. Click on an open restaurant - should navigate to menu page

**Expected Results:**
- ✅ Open restaurants: Full color, green badge, clickable
- ✅ Closed restaurants: Grayscale, red badge, "🔒 CLOSED" overlay, disabled button
- ✅ Search results also show availability status

**Database Test (Optional):**
```sql
-- Set a restaurant to closed
UPDATE restaurants SET is_open = false WHERE id = 1;

-- Set back to open
UPDATE restaurants SET is_open = true WHERE id = 1;
```

---

### 2️⃣ Price Display Feature

**Test Steps:**
1. Open any restaurant menu (`menu.html?restaurantId=X`)
2. Verify each dish shows price in format: **₹XXX.XX**
3. Search for a dish (use search bar on home page)
4. Verify prices appear in search results

**Expected Results:**
- ✅ Menu page: Prices shown in bold green above "Add to Cart" button
- ✅ Search results: Prices shown alongside dish info
- ✅ Consistent formatting: `₹249.99` (2 decimal places)
- ✅ All prices use green color (#2ecc71)

---

### 3️⃣ Preparation Time Feature

**Test Steps:**
1. Open any restaurant menu (`menu.html?restaurantId=X`)
2. Look for **⏱️ XX mins** next to each dish price
3. Search for dishes and verify prep time shows in results

**Expected Results:**
- ✅ Menu page: Preparation time shown next to price
- ✅ Format: "⏱️ 15 mins" or "⏱️ 20 mins" etc.
- ✅ Search results also display prep time
- ✅ Gray color (#64748b) for subtle appearance

**Database Test (Optional):**
```sql
-- Update preparation time for a dish
UPDATE menu_items SET preparation_time_minutes = 25 WHERE id = 101;

-- Check current values
SELECT name, price, preparation_time_minutes FROM menu_items LIMIT 10;
```

---

## 🔄 Restart Instructions

**Important:** After modifying entity files (`Restaurant.java`, `MenuItem.java`), you need to restart the application:

### Using Maven (Windows):
```powershell
# Stop current server (Ctrl+C in terminal)

# Clean and restart
mvnw clean spring-boot:run
```

### Using Terminal:
```bash
# Navigate to project root
cd "c:\backup\Process to work"

# Restart application
.\mvnw spring-boot:run
```

---

## 🎨 Visual Verification

### Homepage (index.html)
```
Expected Layout:
┌─────────────────────────────┐
│  [Restaurant Image]         │ ← Grayscale if closed
│  🔒 CLOSED (if closed)      │
├─────────────────────────────┤
│  Restaurant Name      🟢 Open │ ← or 🔴 Closed
│  Italian Cuisine            │
│  [View Menu] or [Closed]    │
└─────────────────────────────┘
```

### Menu Page (menu.html)
```
Expected Layout:
┌─────────────────────────────┐
│  [Dish Image]               │
├─────────────────────────────┤
│  Dish Name                  │
│  Description here...        │
│  ₹249.99      ⏱️ 20 mins   │ ← Price & Time
│  [Add to Cart]              │
└─────────────────────────────┘
```

### Search Results
```
Expected Layout:
┌────────────────────────────────────┐
│  🔍 Search Results for "biryani"   │
├────────────────────────────────────┤
│  🏪 Restaurant Name    🟢 Open     │
│  📍 Address                         │
│  🍽️ Cuisine Type                   │
│  [View Menu]                       │
├────────────────────────────────────┤
│  🍽️ Matching Dishes                │
│  ┌──────────────────────────────┐  │
│  │ [IMG] Dish Name              │  │
│  │       Description            │  │
│  │       ₹249.99  ⏱️ 20 mins   │  │
│  └──────────────────────────────┘  │
└────────────────────────────────────┘
```

---

## 🐛 Troubleshooting

### Issue: Prices not showing
**Solution:** Ensure dishes have `price` field set in database
```sql
SELECT name, price FROM menu_items WHERE price IS NULL OR price = 0;
```

### Issue: Prep time showing as "undefined mins"
**Solution:** Database migration needed. Default value should be applied:
```sql
UPDATE menu_items SET preparation_time_minutes = 15 WHERE preparation_time_minutes IS NULL;
```

### Issue: Availability not working
**Solution:** Check if `isOpen` field exists:
```sql
SELECT name, is_open FROM restaurants LIMIT 5;
```

### Issue: Changes not visible
**Solutions:**
1. Hard refresh browser: `Ctrl + Shift + R`
2. Clear browser cache
3. Restart Spring Boot application
4. Check browser console for JavaScript errors (F12 → Console)

---

## ✅ Feature Verification Checklist

Use this checklist to verify all features are working:

- [ ] Restaurant cards show 🟢 Open or 🔴 Closed badges
- [ ] Closed restaurants have grayscale images
- [ ] Closed restaurant buttons are disabled
- [ ] All menu items show prices in ₹XXX.XX format
- [ ] All menu items show ⏱️ XX mins preparation time
- [ ] Search results display availability status
- [ ] Search results show prices for dishes
- [ ] Search results show preparation time
- [ ] No console errors in browser (F12 → Console)
- [ ] Mobile responsive design works correctly

---

## 📱 Mobile Testing

**Test on mobile devices or responsive mode (F12 → Toggle Device Toolbar):**

1. Verify availability badges are visible
2. Check price and prep time don't wrap awkwardly
3. Ensure closed restaurant overlay is readable
4. Test search functionality on small screens

---

## 🎯 Success Criteria

All features are working correctly when:

1. ✅ Restaurant availability is clearly visible
2. ✅ Prices display consistently everywhere
3. ✅ Preparation times help users make informed decisions
4. ✅ Visual indicators are intuitive and user-friendly
5. ✅ No JavaScript errors in console
6. ✅ All pages load without issues

---

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Verify database schema is updated
3. Ensure application restarted after entity changes
4. Clear browser cache and cookies
5. Test in incognito/private browsing mode

**All features are production-ready! 🚀**
