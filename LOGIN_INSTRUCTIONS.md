# 🔐 FlavorVerse Login Instructions

## Default Password Setup

All users have been set with the default password: **`password123`**

---

## 🎯 Login Credentials

### 1️⃣ Super Admin Login
- **URL**: http://localhost:8080/admin_login.html
- **Username**: `superadmin`
- **Password**: `password123`
- **Features**: Manage restaurants, view all orders, manage users

### 2️⃣ Delivery Partner Login
- **URL**: http://localhost:8080/delivery_login.html
- **Username**: `raja_delivery`
- **Password**: `password123`
- **Features**: View assigned deliveries, update delivery status, manage availability

### 3️⃣ Customer Login
- **URL**: http://localhost:8080/login.html
- **Username**: (any registered customer username)
- **Password**: `password123`
- **Features**: Browse restaurants, place orders, track orders

---

## 📝 How to Setup

### Step 1: Run the SQL Script
Open your MySQL client and run the `update_passwords.sql` file:

```bash
mysql -u root -p flavorverse_db < update_passwords.sql
```

Or copy-paste the SQL commands directly into MySQL Workbench/phpMyAdmin.

### Step 2: Start the Server
The server should already be running on port 8080. If not:

```bash
cd "c:\flavorverse 3.0 to work"
.\mvnw.cmd spring-boot:run
```

### Step 3: Login & Change Password
1. Go to the appropriate login page
2. Login with username and `password123`
3. Click "My Profile" button in the dashboard
4. Scroll to "Change Password" section
5. Enter:
   - Current Password: `password123`
   - New Password: (your secure password)
   - Confirm Password: (same as above)
6. Click "Change Password" button
7. ✅ Done! Logout and login with new password

---

## 🔒 Security Notes

- ✅ All passwords are encrypted using BCrypt
- ✅ Passwords are validated on login
- ✅ Minimum 6 characters required for new passwords
- ✅ Current password must be verified before changing
- ✅ Passwords are never exposed in API responses

---

## 🐛 Troubleshooting

**Problem**: Login fails with "Invalid username or password"
- **Solution**: Make sure you ran the `update_passwords.sql` script
- **Check**: Verify the user exists in the database

**Problem**: Can't access profile page
- **Solution**: Check if role names are correct (ROLE_SUPER_ADMIN, ROLE_DELIVERY_PARTNER, ROLE_CUSTOMER)

**Problem**: Change password not working
- **Solution**: Make sure current password is exactly `password123`

---

## 📞 Support

For any issues, check the server logs in the terminal where Spring Boot is running.

**Server URL**: http://localhost:8080
**Status**: ✅ Running (Started FlavorverseApplication successfully)
