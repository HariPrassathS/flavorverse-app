// delivery_profile.js - Delivery Partner Profile Management
let isEditMode = false;
let originalData = {};
let partnerId = null;

// Load delivery partner profile on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDeliveryProfile();
    loadDeliveryStats();
    setupFormSubmit();
});

// Fetch delivery partner profile from backend
async function loadDeliveryProfile() {
    try {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!loggedInUser || !loggedInUser.username || (loggedInUser.role !== 'DELIVERY' && loggedInUser.role !== 'ROLE_DELIVERY_PARTNER')) {
            window.location.href = '/delivery_login.html';
            return;
        }
        
        const username = loggedInUser.username;
        
        // Fetch delivery partner details
        const partnerResponse = await fetch(`/api/delivery-partners/username/${username}`);
        if (!partnerResponse.ok) {
            throw new Error('Failed to load delivery partner profile');
        }
        
        const partnerData = await partnerResponse.json();
        partnerId = partnerData.id;
        
        // Fetch user profile details
        const userResponse = await fetch(`/api/users/profile?username=${username}`);
        if (!userResponse.ok) {
            throw new Error('Failed to load user profile');
        }
        
        const userData = await userResponse.json();
        
        // Combine data
        const combinedData = {
            ...userData,
            vehicleNumber: partnerData.vehicleNumber,
            vehicleType: partnerData.vehicleType,
            available: partnerData.available
        };
        
        populateProfile(combinedData);
        updateAvailabilityBadge(combinedData.available);
        originalData = { ...combinedData };
        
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
function populateProfile(data) {
    document.getElementById('display-name').textContent = data.fullName || 'Delivery Partner';
    document.getElementById('display-username').textContent = '@' + (data.username || 'partner');

    document.getElementById('fullName').value = data.fullName || '';
    document.getElementById('username').value = data.username || '';
    document.getElementById('phoneNo').value = data.phoneNo || '';
    document.getElementById('email').value = data.email || '';
    document.getElementById('vehicleNumber').value = data.vehicleNumber || '';
    document.getElementById('vehicleType').value = data.vehicleType || '';
    document.getElementById('address').value = data.address || '';
}

// Update availability badge
function updateAvailabilityBadge(available) {
    const badge = document.getElementById('availability-badge');
    const text = document.getElementById('availability-text');
    
    if (available) {
        badge.classList.add('available');
        badge.classList.remove('busy');
        text.textContent = 'Available';
    } else {
        badge.classList.add('busy');
        badge.classList.remove('available');
        text.textContent = 'Busy';
    }
}

// Toggle between view and edit mode
function toggleEditMode() {
    isEditMode = true;
    const container = document.getElementById('profile-form-container');
    const editBtn = document.getElementById('edit-btn');
    const actionButtons = document.getElementById('action-buttons');

    container.classList.remove('view-mode');
    container.classList.add('edit-mode');

    document.getElementById('fullName').disabled = false;
    document.getElementById('phoneNo').disabled = false;
    document.getElementById('email').disabled = false;
    document.getElementById('vehicleNumber').disabled = false;
    document.getElementById('vehicleType').disabled = false;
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
    document.getElementById('vehicleNumber').disabled = true;
    document.getElementById('vehicleType').disabled = true;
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
            window.location.href = '/delivery_login.html';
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

        const vehicleData = {
            vehicleNumber: document.getElementById('vehicleNumber').value,
            vehicleType: document.getElementById('vehicleType').value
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

        // Update user profile
        const userResponse = await fetch(`/api/users/profile/${username}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData)
        });

        if (!userResponse.ok) {
            throw new Error('Failed to update profile');
        }

        // Update delivery partner vehicle details
        if (partnerId && (vehicleData.vehicleNumber || vehicleData.vehicleType)) {
            const partnerResponse = await fetch(`/api/delivery-partners/${partnerId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(vehicleData)
            });

            if (!partnerResponse.ok) {
                console.warn('Failed to update vehicle details');
            }
        }

        const result = await userResponse.json();
        originalData = { ...result, ...vehicleData };

        Toastify({
            text: "✅ Profile updated successfully!",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#2ecc71",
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

// Load delivery statistics
async function loadDeliveryStats() {
    try {
        if (!partnerId) {
            // Wait for partnerId to be set
            setTimeout(loadDeliveryStats, 500);
            return;
        }

        const response = await fetch(`/api/delivery-partners/${partnerId}/orders`);
        
        if (!response.ok) {
            throw new Error('Failed to load delivery stats');
        }

        const orders = await response.json();
        
        // Calculate stats
        const totalDeliveries = orders.length;
        const activeDeliveries = orders.filter(o => o.status === 'OUT_FOR_DELIVERY').length;
        const completedDeliveries = orders.filter(o => o.status === 'DELIVERED').length;

        document.getElementById('total-deliveries').textContent = totalDeliveries;
        document.getElementById('active-deliveries').textContent = activeDeliveries;
        document.getElementById('completed-deliveries').textContent = completedDeliveries;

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
        window.location.href = '/delivery_login.html';
    }, 1000);
}
