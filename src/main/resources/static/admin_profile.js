// admin_profile.js - Admin Profile Management
let isEditMode = false;
let originalData = {};

// Load admin profile on page load
document.addEventListener('DOMContentLoaded', () => {
    loadAdminProfile();
    loadAdminStats();
    setupFormSubmit();
});

// Fetch admin profile from backend
async function loadAdminProfile() {
    try {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.username || (loggedInUser.role !== 'ADMIN' && loggedInUser.role !== 'ROLE_SUPER_ADMIN')) {
            window.location.href = '/admin_login.html';
            return;
        }
        
        const username = loggedInUser.username;
        const response = await fetch(`/api/users/profile?username=${username}`);
        
        if (!response.ok) {
            throw new Error('Failed to load profile');
        }

        const userData = await response.json();
        populateProfile(userData);
        originalData = { ...userData };
    } catch (error) {
        console.error('Error loading profile:', error);
        Toastify({
            text: "Failed to load profile data",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
        }).showToast();
    }
}

// Populate form fields with user data
function populateProfile(userData) {
    document.getElementById('display-name').textContent = userData.fullName || 'Admin';
    document.getElementById('display-username').textContent = '@' + (userData.username || 'admin');

    document.getElementById('fullName').value = userData.fullName || '';
    document.getElementById('username').value = userData.username || '';
    document.getElementById('phoneNo').value = userData.phoneNo || '';
    document.getElementById('email').value = userData.email || '';
    document.getElementById('address').value = userData.address || '';
}

// Toggle between view and edit mode
function toggleEditMode() {
    console.log('toggleEditMode called');
    isEditMode = true;
    const container = document.getElementById('profile-form-container');
    const editBtn = document.getElementById('edit-btn');
    const actionButtons = document.getElementById('action-buttons');

    container.classList.remove('view-mode');
    container.classList.add('edit-mode');

    document.getElementById('fullName').disabled = false;
    document.getElementById('phoneNo').disabled = false;
    document.getElementById('email').disabled = false;
    document.getElementById('address').disabled = false;

    editBtn.style.display = 'none';
    actionButtons.style.display = 'flex';
}

// Cancel edit and restore original data
function cancelEdit() {
    isEditMode = false;
    const container = document.getElementById('profile-form-container');
    const editBtn = document.getElementById('edit-btn');
    const actionButtons = document.getElementById('action-buttons');

    container.classList.remove('edit-mode');
    container.classList.add('view-mode');

    populateProfile(originalData);

    document.getElementById('fullName').disabled = true;
    document.getElementById('phoneNo').disabled = true;
    document.getElementById('email').disabled = true;
    document.getElementById('address').disabled = true;

    editBtn.style.display = 'flex';
    actionButtons.style.display = 'none';
}

// Setup form submission
function setupFormSubmit() {
    const form = document.getElementById('profile-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await saveProfile();
    });
}

// Save updated profile
async function saveProfile() {
    try {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.username) {
            window.location.href = '/admin_login.html';
            return;
        }
        
        const username = loggedInUser.username;
        
        const updatedData = {
            username: document.getElementById('username').value,
            fullName: document.getElementById('fullName').value,
            phoneNo: document.getElementById('phoneNo').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value
        };

        // Validation
        if (!updatedData.fullName || !updatedData.phoneNo) {
            Toastify({
                text: "Please fill all required fields!",
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#ef4444",
            }).showToast();
            return;
        }

        if (updatedData.phoneNo && !/^\d{10}$/.test(updatedData.phoneNo)) {
            Toastify({
                text: "Phone number must be 10 digits",
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#ef4444",
            }).showToast();
            return;
        }

        if (updatedData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedData.email)) {
            Toastify({
                text: "Please enter a valid email address",
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#ef4444",
            }).showToast();
            return;
        }

        const response = await fetch(`/api/users/profile/${username}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) {
            throw new Error('Failed to update profile');
        }

        const result = await response.json();
        originalData = { ...result };

        Toastify({
            text: "✅ Profile updated successfully!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#667eea",
        }).showToast();

        cancelEdit();
        document.getElementById('display-name').textContent = updatedData.fullName;

    } catch (error) {
        console.error('Error saving profile:', error);
        Toastify({
            text: "Failed to save profile. Please try again.",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
        }).showToast();
    }
}

// Load admin statistics
async function loadAdminStats() {
    try {
        // Fetch restaurants count
        const restaurantsResponse = await fetch('/api/restaurants');
        if (restaurantsResponse.ok) {
            const restaurants = await restaurantsResponse.json();
            document.getElementById('total-restaurants').textContent = restaurants.length;
        }

        // Fetch orders count
        const ordersResponse = await fetch('/api/orders');
        if (ordersResponse.ok) {
            const orders = await ordersResponse.json();
            document.getElementById('total-orders').textContent = orders.length;
        }

        // Fetch users count
        const usersResponse = await fetch('/api/users');
        if (usersResponse.ok) {
            const users = await usersResponse.json();
            document.getElementById('total-users').textContent = users.length;
        }

    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Change password form handler
document.getElementById('change-password-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate new passwords match
    if (newPassword !== confirmPassword) {
        Toastify({
            text: "❌ New passwords do not match!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#e74c3c",
        }).showToast();
        return;
    }
    
    // Validate password length
    if (newPassword.length < 6) {
        Toastify({
            text: "❌ Password must be at least 6 characters!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#e74c3c",
        }).showToast();
        return;
    }
    
    try {
        const response = await fetch('/api/users/change-password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: loggedInUser.username,
                currentPassword: currentPassword,
                newPassword: newPassword
            })
        });
        
        const message = await response.text();
        
        if (response.ok) {
            Toastify({
                text: "✅ Password changed successfully!",
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#667eea",
            }).showToast();
            
            // Clear form
            document.getElementById('change-password-form').reset();
        } else {
            Toastify({
                text: `❌ ${message}`,
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#e74c3c",
            }).showToast();
        }
    } catch (error) {
        console.error('Error changing password:', error);
        Toastify({
            text: "❌ Failed to change password!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#e74c3c",
        }).showToast();
    }
});

// Logout function
function logout() {
    sessionStorage.clear();
    Toastify({
        text: "👋 Logged out successfully!",
        duration: 2000,
        gravity: "top",
        position: "right",
        backgroundColor: "#667eea",
    }).showToast();
    setTimeout(() => {
        window.location.href = '/admin_login.html';
    }, 1000);
}
