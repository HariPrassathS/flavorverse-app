// --- Global variable for our partner ID ---
let deliveryPartnerId = null;

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Login Check ---
    const loggedInUserStr = sessionStorage.getItem('loggedInUser');
    console.log('Checking login status...', loggedInUserStr);
    
    if (!loggedInUserStr) {
        console.error('No logged in user found in sessionStorage');
        Toastify({ text: 'You must be logged in as a delivery partner.', duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        setTimeout(() => { window.location.replace('/delivery_login.html'); }, 2000);
        return;
    }
    
    const loggedInUser = JSON.parse(loggedInUserStr);
    console.log('Logged in user:', loggedInUser);
    
    if (loggedInUser.role !== 'ROLE_DELIVERY_PARTNER' && loggedInUser.role !== 'DELIVERY') {
        console.error('User does not have delivery partner role:', loggedInUser.role);
        Toastify({ text: 'You must be logged in as a delivery partner.', duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        setTimeout(() => { window.location.replace('/delivery_login.html'); }, 2000);
        return;
    }

    // --- 2. Load Partner Profile from sessionStorage ---
    const partnerData = sessionStorage.getItem('deliveryPartner');
    
    if (!partnerData) {
        console.error('No partner data found');
        Toastify({ text: 'Partner profile not found. Please login again.', duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        setTimeout(() => { window.location.replace('/delivery_login.html'); }, 2000);
        return;
    }
    
    const partner = JSON.parse(partnerData);
    deliveryPartnerId = partner.id;
    
    console.log('Loaded partner profile:', partner);
    
    // Display welcome message
    if (loggedInUser.fullName) {
        document.getElementById('welcome-message').textContent = `Welcome, ${loggedInUser.fullName}!`;
    } else {
        document.getElementById('welcome-message').textContent = `Welcome, ${loggedInUser.username}!`;
    }

    // 3. Start GPS Tracking
    startGpsTracking();

    // 4. Fetch assigned orders initially
    fetchMyOrders();

    // 5. Refresh orders every 15 seconds
    setInterval(fetchMyOrders, 15000);
});

// 1. GPS TRACKING FUNCTION (No changes)
function startGpsTracking() {
    if (!navigator.geolocation) {
        Toastify({ text: "Browser doesn't support GPS tracking.", duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        document.getElementById('status-message').textContent = "GPS NOT SUPPORTED";
        return;
    }
    navigator.geolocation.watchPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            document.getElementById('coords').textContent = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
            if (deliveryPartnerId) {
                sendLocationToBackend(deliveryPartnerId, latitude, longitude);
            }
        },
        (error) => {
            console.error("Error getting GPS location:", error);
            document.getElementById('coords').textContent = `Error: ${error.message}`;
            Toastify({ text: `GPS Error: ${error.message}`, duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        },
        { enableHighAccuracy: true }
    );
}

function sendLocationToBackend(partnerId, lat, lng) {
    fetch(`/api/delivery/update-location/${partnerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude: lat, longitude: lng })
    }).catch(error => console.error("Network error while updating location:", error));
}


// 2. ORDER FETCHING FUNCTIONS (No changes)
function fetchMyOrders() {
    if (!deliveryPartnerId) return;

    fetch(`/api/delivery/my-orders/${deliveryPartnerId}`)
        .then(response => response.ok ? response.json() : Promise.reject('Failed to load orders'))
        .then(orders => {
            displayOrders(orders);
        })
        .catch(error => {
            console.error("Error fetching my orders:", error);
             Toastify({ text: `Error fetching orders: ${error}`, duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
}

function displayOrders(orders) {
    const container = document.getElementById('active-orders');

    if (orders.length === 0) {
        container.innerHTML = "<p>No active orders assigned to you.</p>";
        return;
    }

    container.innerHTML = '';
    
    const gridContainer = document.createElement('div');
    gridContainer.className = 'grid-container';

    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';

        let statusClass = '';
        let statusText = order.orderStatus;
        
        if (order.orderStatus === 'OUT FOR DELIVERY') {
            statusClass = 'status-out-for-delivery';
            statusText = '🚴 Out for Delivery';
        } else if (order.orderStatus === 'PICKED UP') {
            statusClass = 'status-picked-up';
            statusText = '📦 Picked Up';
        }

        let buttonsHtml = '';
        if (order.orderStatus === 'OUT FOR DELIVERY') {
            buttonsHtml = `<button class="btn" onclick="pickupOrder(${order.orderId})">✓ Mark as Picked Up</button>`;
        } else if (order.orderStatus === 'PICKED UP') {
            buttonsHtml = `<button class="btn" onclick="deliveredOrder(${order.orderId})">✓ Mark as Delivered</button>`;
        }

        orderCard.innerHTML = `
            <h3>Order #${order.orderId} <span class="status-badge ${statusClass}">${statusText}</span></h3>
            
            <div class="order-section">
                <h4>📍 Pickup From</h4>
                <p><strong>${order.restaurantName || 'Restaurant'}</strong></p>
                <p><small>${order.restaurantAddress || 'Address not available'}</small></p>
            </div>
            
            <div class="order-section">
                <h4>🏠 Deliver To</h4>
                <p><strong>${order.customerName || 'Customer'}</strong></p>
                <p><small>${order.customerAddress || 'Address not available'}</small></p>
            </div>
            
            ${buttonsHtml}
        `;
        gridContainer.appendChild(orderCard);
    });
    
    container.appendChild(gridContainer);
}

// --- 3. API CALL FUNCTIONS (Updated - Removed confirm()) ---
function pickupOrder(orderId) {
    // REMOVED: if (!confirm("Are you sure you have picked up this order?")) return;

    fetch(`/api/delivery/pickup/${orderId}`, { method: 'PUT' })
        .then(response => {
             if (!response.ok) {
                return response.text().then(text => { throw new Error(text || 'Update failed') });
            }
            return response.json();
        })
        .then(data => {
            Toastify({ text: "Order marked as PICKED UP.", duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }}).showToast();
            fetchMyOrders();
        })
        .catch(error => {
             Toastify({ text: `Failed to update status: ${error.message}`, duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
}

function deliveredOrder(orderId) {
    // REMOVED: if (!confirm("Are you sure you have delivered this order?")) return;

    fetch(`/api/delivery/delivered/${orderId}`, { method: 'PUT' })
         .then(response => {
             if (!response.ok) {
                return response.text().then(text => { throw new Error(text || 'Update failed') });
            }
            return response.json();
        })
        .then(data => {
            Toastify({ text: "Order marked as DELIVERED. Well done!", duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }}).showToast();
            fetchMyOrders();
        })
        .catch(error => {
             Toastify({ text: `Failed to update status: ${error.message}`, duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
}

function logout() {
    sessionStorage.removeItem('loggedInUser');
    window.location.href = '/delivery_login.html';
}