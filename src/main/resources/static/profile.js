// profile.js - Customer Profile Management
let isEditMode = false;
let originalData = {};

// Load user profile on page load
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    loadUserStats();
    setupFormSubmit();
});

// Fetch user profile from backend
async function loadUserProfile() {
    try {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.username) {
            window.location.href = '/login.html';
            return;
        }
        
        const username = loggedInUser.username;
        const response = await fetch(`/api/users/profile?username=${username}`);
        
        if (!response.ok) {
            throw new Error('Failed to load profile');
        }

        const userData = await response.json();
        populateProfile(userData);
        originalData = { ...userData }; // Store original data
    } catch (error) {
        console.error('Error loading profile:', error);
        Toastify({
            text: "Failed to load profile. Please try again.",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
        }).showToast();
    }
}

// Populate form fields with user data
function populateProfile(userData) {
    // Header display
    document.getElementById('display-name').textContent = userData.fullName || 'User';
    document.getElementById('display-username').textContent = '@' + (userData.username || 'username');

    // Form fields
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
    
    console.log('Container:', container);
    console.log('Edit Button:', editBtn);
    console.log('Action Buttons:', actionButtons);

    // Switch to edit mode
    container.classList.remove('view-mode');
    container.classList.add('edit-mode');

    // Enable form fields (except username)
    document.getElementById('fullName').disabled = false;
    document.getElementById('phoneNo').disabled = false;
    document.getElementById('email').disabled = false;
    document.getElementById('address').disabled = false;

    // Hide edit button, show action buttons
    editBtn.style.display = 'none';
    actionButtons.style.display = 'flex';
}

// Cancel edit and restore original data
function cancelEdit() {
    isEditMode = false;
    const container = document.getElementById('profile-form-container');
    const editBtn = document.getElementById('edit-btn');
    const actionButtons = document.getElementById('action-buttons');

    // Switch back to view mode
    container.classList.remove('edit-mode');
    container.classList.add('view-mode');

    // Restore original data
    populateProfile(originalData);

    // Disable form fields
    document.getElementById('fullName').disabled = true;
    document.getElementById('phoneNo').disabled = true;
    document.getElementById('email').disabled = true;
    document.getElementById('address').disabled = true;

    // Show edit button, hide action buttons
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
            window.location.href = '/login.html';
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
        if (!updatedData.fullName || !updatedData.phoneNo || !updatedData.address) {
            Toastify({
                text: "Please fill all required fields!",
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "#f59e0b",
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
        
        // Update success
        originalData = { ...updatedData };
        
        Toastify({
            text: "✅ Profile updated successfully!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#2ecc71",
        }).showToast();

        // Exit edit mode
        cancelEdit();
        
        // Refresh display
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

// Load user statistics (orders count)
async function loadUserStats() {
    try {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.username) return;
        
        const username = loggedInUser.username;

        const response = await fetch(`/api/orders/customer/${username}`);
        
        if (!response.ok) {
            throw new Error('Failed to load stats');
        }

        const orders = await response.json();
        
        // Calculate stats
        const totalOrders = orders.length;
        const pendingOrders = orders.filter(o => 
            o.status === 'PLACED' || o.status === 'PREPARING' || o.status === 'OUT_FOR_DELIVERY'
        ).length;
        const completedOrders = orders.filter(o => o.status === 'DELIVERED').length;

        // Update stats display
        document.getElementById('total-orders').textContent = totalOrders;
        document.getElementById('pending-orders').textContent = pendingOrders;
        document.getElementById('completed-orders').textContent = completedOrders;

    } catch (error) {
        console.error('Error loading stats:', error);
        // Keep default 0 values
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
                backgroundColor: "#2ecc71",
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
        backgroundColor: "#2ecc71",
    }).showToast();
    setTimeout(() => {
        window.location.href = '/login.html';
    }, 1000);
}
