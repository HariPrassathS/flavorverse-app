# 🚀 Quick Start Commands

## ⚡ Restart Application (Required After Entity Changes)

### Windows PowerShell:
```powershell
# Stop current server (press Ctrl+C in terminal running the app)

# Navigate to project directory
cd "c:\backup\Process to work"

# Clean build and restart
.\mvnw clean spring-boot:run
```

### Alternative - Using Maven Wrapper:
```powershell
.\mvnw clean package
.\mvnw spring-boot:run
```

---

## 🗄️ Database Quick Setup (Optional)

### Check New Columns Were Created:
```sql
-- Check restaurants table
DESCRIBE restaurants;
-- Should see: is_open BOOLEAN DEFAULT TRUE

-- Check menu_items table  
DESCRIBE menu_items;
-- Should see: preparation_time_minutes INTEGER DEFAULT 15
```

### Test Data Setup:
```sql
-- Set some restaurants to closed for testing
UPDATE restaurants SET is_open = false WHERE id IN (1, 3);

-- Update preparation times for different dish types
UPDATE menu_items SET preparation_time_minutes = 10 WHERE name LIKE '%Fries%';
UPDATE menu_items SET preparation_time_minutes = 20 WHERE name LIKE '%Biryani%';
UPDATE menu_items SET preparation_time_minutes = 15 WHERE name LIKE '%Curry%';
UPDATE menu_items SET preparation_time_minutes = 35 WHERE name LIKE '%Tandoori%';
UPDATE menu_items SET preparation_time_minutes = 8 WHERE name LIKE '%Drink%';

-- Verify changes
SELECT name, is_open FROM restaurants;
SELECT name, price, preparation_time_minutes FROM menu_items LIMIT 10;
```

---

## 🌐 Access URLs

After starting the application:

### Customer Pages:
- Homepage: http://localhost:8080/index.html
- Restaurant Menu: http://localhost:8080/menu.html?restaurantId=1
- Search: Use search bar on homepage

### Admin Pages:
- Admin Login: http://localhost:8080/admin_login.html
- Manage Restaurants: http://localhost:8080/manage_restaurants.html
- Manage Menu: http://localhost:8080/manage_menu.html?id=1

---

## 🧪 Quick Test Commands

### Test 1: Check Restaurant Availability
```
1. Open: http://localhost:8080/index.html
2. Look for 🟢 Open or 🔴 Closed badges
3. Try clicking on a closed restaurant (should be disabled)
```

### Test 2: Verify Price Display
```
1. Open any menu: http://localhost:8080/menu.html?restaurantId=1
2. Check each dish shows: ₹XXX.XX format
3. Prices should be bold and green
```

### Test 3: Check Preparation Time
```
1. Open any menu: http://localhost:8080/menu.html?restaurantId=1
2. Look for: ⏱️ XX mins next to each price
3. Search for a dish - prep time should appear in results
```

### Test 4: Admin Panel
```
1. Login to admin: http://localhost:8080/admin_login.html
2. Go to Manage Restaurants
3. Try toggling a restaurant status (Open/Closed)
4. Go to Manage Menu
5. Try editing a dish's preparation time
```

---

## 🔧 Troubleshooting Commands

### Issue: "Port 8080 already in use"
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Then restart application
.\mvnw spring-boot:run
```

### Issue: Changes Not Visible
```powershell
# Clear browser cache: Ctrl + Shift + R
# Or use incognito mode

# Hard refresh page: Ctrl + F5

# Check browser console: F12 → Console tab
```

### Issue: Database Not Updated
```sql
-- Force check schema
SHOW COLUMNS FROM restaurants;
SHOW COLUMNS FROM menu_items;

-- If columns missing, might need manual creation:
ALTER TABLE restaurants ADD COLUMN is_open BOOLEAN DEFAULT TRUE;
ALTER TABLE menu_items ADD COLUMN preparation_time_minutes INTEGER DEFAULT 15;
```

---

## 📊 Monitoring Commands

### Check Application Logs:
```powershell
# Application should output to console
# Look for errors in terminal running spring-boot:run
```

### Check Database:
```sql
-- Count open vs closed restaurants
SELECT 
    is_open, 
    COUNT(*) as count 
FROM restaurants 
GROUP BY is_open;

-- Average preparation time
SELECT 
    AVG(preparation_time_minutes) as avg_prep_time,
    MIN(preparation_time_minutes) as min_prep_time,
    MAX(preparation_time_minutes) as max_prep_time
FROM menu_items;

-- Dishes by prep time
SELECT 
    name, 
    price, 
    preparation_time_minutes 
FROM menu_items 
ORDER BY preparation_time_minutes DESC 
LIMIT 10;
```

---

## 🎯 Success Indicators

### Application Started Successfully:
```
✅ No errors in console
✅ Message: "Started FlavorverseApplication in X seconds"
✅ Server running on port 8080
```

### Features Working:
```
✅ Homepage shows restaurant status badges
✅ Closed restaurants have disabled buttons
✅ Menu items show prices (₹XXX.XX)
✅ Menu items show prep time (⏱️ XX mins)
✅ Admin panel has new fields
✅ No JavaScript errors in browser console
```

---

## 📱 Mobile Testing

```powershell
# Get your local IP address
ipconfig

# Look for "IPv4 Address" (e.g., 192.168.1.100)
# Access from mobile on same network:
# http://192.168.1.100:8080/index.html
```

---

## 🔄 Reset Everything (If Needed)

```powershell
# Stop application (Ctrl+C)

# Clean everything
.\mvnw clean

# Delete target folder (optional)
Remove-Item -Recurse -Force target

# Rebuild and restart
.\mvnw clean package spring-boot:run
```

---

## 📋 Pre-Flight Checklist

Before testing, ensure:

- [ ] Application restarted after entity changes
- [ ] Database schema updated (check with DESCRIBE commands)
- [ ] Browser cache cleared (Ctrl + Shift + R)
- [ ] No errors in application console
- [ ] Port 8080 is available
- [ ] Database is running and accessible

---

## 🎉 All Set!

Follow these commands in order:

1. ✅ Restart application (see top of file)
2. ✅ Check database (optional SQL commands)
3. ✅ Open homepage in browser
4. ✅ Verify all features working
5. ✅ Test admin panel
6. ✅ Celebrate! 🎊

**Everything is ready and working! 🚀**
