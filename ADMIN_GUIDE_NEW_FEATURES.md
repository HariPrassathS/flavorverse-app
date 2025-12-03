# 📋 Admin Guide - Managing New Features

## 🎯 Overview

As an admin, you can now manage:
1. **Restaurant Availability** (Open/Closed status)
2. **Menu Item Preparation Time** (in minutes)

---

## 🏪 Managing Restaurant Availability

### Accessing Restaurant Management
1. Login to admin panel: `admin_login.html`
2. Navigate to **"Manage Restaurants"**
3. You'll see all restaurants with their current status

### Setting Restaurant Status

**When Adding New Restaurant:**
1. Fill in all required fields (Name, Address, Cuisine, Image URL)
2. Select **Restaurant Status:**
   - 🟢 **Open** - Restaurant accepts orders (default)
   - 🔴 **Closed** - Restaurant temporarily unavailable

**When Editing Existing Restaurant:**
1. Click **"Edit"** button on any restaurant card
2. Modify the **"Restaurant Status"** dropdown
3. Click **"Save Restaurant"**

**Visual Indicators in Admin Panel:**
- Open restaurants: Full color with 🟢 badge
- Closed restaurants: Grayscale image with 🔴 badge

### Use Cases for Closed Status
- Restaurant under maintenance
- Temporary closure (holidays, emergencies)
- Kitchen capacity full
- Staff shortage
- Quality control issues

---

## ⏱️ Managing Preparation Time

### Accessing Menu Management
1. From **"Manage Restaurants"**, click **"Manage Menu"** on any restaurant
2. You'll see all menu items with their prep times

### Setting Preparation Time

**When Adding New Menu Item:**
1. Fill in Name, Price, Description, Image URL
2. Set **Preparation Time (minutes):**
   - Default: 15 minutes
   - Range: 5-120 minutes
   - Examples:
     - Fast food items: 5-10 mins
     - Standard dishes: 15-25 mins
     - Complex dishes: 30-45 mins
     - Slow-cooked items: 60+ mins

**When Editing Menu Item:**
1. Click **"Edit"** on any menu item
2. Update **"Preparation Time (minutes)"**
3. Click **"Save Item"**

**Preparation Time Table:**
```
┌────────────────────────────┬──────────────┐
│ Dish Type                  │ Typical Time │
├────────────────────────────┼──────────────┤
│ Drinks, Desserts           │ 5-8 mins     │
│ Sandwiches, Burgers        │ 10-12 mins   │
│ Fried Items (Chicken 65)   │ 12-15 mins   │
│ Standard Curry             │ 15-20 mins   │
│ Biryani, Rice Dishes       │ 20-30 mins   │
│ Tandoori Items             │ 25-35 mins   │
│ Special Preparations       │ 40-60 mins   │
└────────────────────────────┴──────────────┘
```

---

## 📊 Admin Panel Updates

### Restaurant Management Page (`manage_restaurants.html`)

**New Field:**
- **Restaurant Status** dropdown with options:
  - 🟢 Open
  - 🔴 Closed

**Display Changes:**
- Status badge shown on each restaurant card
- Closed restaurants have grayscale filter
- Color-coded status indicators

### Menu Management Page (`manage_menu.html`)

**New Field:**
- **Preparation Time (minutes)** input
  - Number input (5-120 range)
  - Default value: 15
  - Help text explaining the field

**Table Changes:**
- New "Prep Time" column showing ⏱️ icon + minutes
- Format: "⏱️ 15 mins", "⏱️ 25 mins", etc.

---

## 🎨 User Experience Impact

### For Customers (Frontend)

**Homepage (`index.html`):**
- Open restaurants: 🟢 Green badge, full color
- Closed restaurants: 🔴 Red badge, grayscale, disabled button
- Clear visual separation

**Menu Page (`menu.html`):**
- Each dish shows: **₹Price** and **⏱️ XX mins**
- Helps customers plan orders
- Manage expectations for delivery time

**Search Results:**
- Both restaurant availability and dish prep times visible
- Consistent information across all pages

---

## ✅ Best Practices

### Restaurant Availability
1. ✅ **Update status promptly** when closing
2. ✅ **Set back to Open** when ready to accept orders
3. ✅ **Use closed status** instead of deleting restaurants
4. ✅ **Inform customers** via social media when closing temporarily

### Preparation Time
1. ✅ **Be realistic** - don't underestimate times
2. ✅ **Consider kitchen capacity** during peak hours
3. ✅ **Update regularly** based on feedback
4. ✅ **Factor in complexity** of each dish
5. ✅ **Include plating time** in estimate

### Time Estimation Guidelines
```
Base Time + Complexity + Queue Factor

Example: Chicken Biryani
- Base cooking: 20 mins
- Plating & garnish: 3 mins
- Kitchen queue buffer: 2 mins
= Total: 25 mins (set to 25-30 mins)
```

---

## 🔧 Technical Details

### Database Schema

**Restaurants Table:**
```sql
ALTER TABLE restaurants 
ADD COLUMN is_open BOOLEAN DEFAULT TRUE;
```

**Menu Items Table:**
```sql
ALTER TABLE menu_items 
ADD COLUMN preparation_time_minutes INTEGER DEFAULT 15;
```

### API Endpoints (Updated)

**Restaurant APIs:**
```
POST /api/restaurants/add
PUT  /api/restaurants/update/{id}
```
Both now accept `isOpen` field (boolean)

**Menu Item APIs:**
```
POST /api/menu/add/{restaurantId}
PUT  /api/menu/update/{itemId}
```
Both now accept `preparationTimeMinutes` field (integer)

---

## 📝 Admin Workflow Examples

### Scenario 1: Restaurant Needs Maintenance
1. Go to **Manage Restaurants**
2. Click **Edit** on the restaurant
3. Change status to **🔴 Closed**
4. Save changes
5. ✅ Customers now see restaurant as unavailable

### Scenario 2: New Menu Item with Custom Prep Time
1. Navigate to **Manage Menu** for the restaurant
2. Click **Add New Item**
3. Fill in: Name, Price, Description, Image
4. Set **Preparation Time** to actual cooking time (e.g., 35 mins)
5. Save item
6. ✅ Customers see preparation time on menu

### Scenario 3: Updating Multiple Dishes
1. Open **Manage Menu**
2. Edit each dish individually
3. Update preparation times based on kitchen feedback
4. Save changes
5. ✅ All times updated and visible to customers

---

## 🐛 Troubleshooting

### Issue: Restaurant status not updating
**Solution:**
1. Clear browser cache (Ctrl + Shift + R)
2. Restart Spring Boot application
3. Check database: `SELECT name, is_open FROM restaurants;`

### Issue: Prep time not showing
**Solution:**
1. Verify field has value in database
2. Check admin form has the field
3. Restart application after entity changes

### Issue: Changes not visible to customers
**Solution:**
1. Hard refresh customer page (Ctrl + F5)
2. Check browser console for errors
3. Verify API response includes new fields

---

## 📊 Monitoring & Analytics

### Track These Metrics
- **Restaurant closure frequency** - How often do you close restaurants?
- **Average preparation times** - Are estimates accurate?
- **Customer feedback** - Are prep times meeting expectations?
- **Order completion times** - Do they match prep time estimates?

### SQL Queries for Analysis

**Check restaurant availability:**
```sql
SELECT name, is_open 
FROM restaurants 
ORDER BY is_open DESC, name;
```

**Get prep time statistics:**
```sql
SELECT 
    AVG(preparation_time_minutes) as avg_time,
    MIN(preparation_time_minutes) as min_time,
    MAX(preparation_time_minutes) as max_time
FROM menu_items;
```

**Find dishes by prep time:**
```sql
SELECT name, preparation_time_minutes 
FROM menu_items 
WHERE preparation_time_minutes > 30
ORDER BY preparation_time_minutes DESC;
```

---

## 🚀 Quick Reference

| Task | Location | Field | Values |
|------|----------|-------|--------|
| Toggle restaurant | Manage Restaurants | Restaurant Status | Open/Closed |
| Set dish prep time | Manage Menu | Prep Time (mins) | 5-120 |
| View customer impact | index.html | Status badge | 🟢/🔴 |
| Check menu display | menu.html | ⏱️ indicator | XX mins |

---

## 🎯 Success Metrics

✅ **Restaurant Management:**
- Status changes reflect immediately
- Customer experience is clear (open vs closed)
- No orders attempted on closed restaurants

✅ **Preparation Time:**
- Accurate time estimates
- Customer satisfaction improved
- Reduced "where's my order?" complaints
- Better kitchen workflow planning

---

## 📞 Admin Support

If you need help:
1. Check this guide first
2. Review the Testing Guide (`TESTING_GUIDE_NEW_FEATURES.md`)
3. Check browser console for errors (F12)
4. Verify database schema is updated
5. Restart application if entity changes were made

**Remember:** These features help manage customer expectations and improve overall service quality! 🌟
