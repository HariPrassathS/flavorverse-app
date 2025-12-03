// PHASE 6: Customer Tracking UI - JavaScript
// SDRS Live Order Tracking Page - Real-time Updates

let orderId = new URLSearchParams(window.location.search).get('orderId') || new URLSearchParams(window.location.search).get('id');
let map, deliveryMarker;
let etaCountdown = 0;
let refreshInterval;

document.addEventListener('DOMContentLoaded', () => {
    if (!orderId) {
        showError('No order ID provided in URL. Use ?orderId=ORDER_ID or ?id=ORDER_ID');
        return;
    }
    
    console.log('Initializing tracking for order:', orderId);
    initMap();
    loadTrackingData();
    
    // Refresh tracking data every 5 seconds
    refreshInterval = setInterval(loadTrackingData, 5000);
    
    // Update ETA countdown every second
    setInterval(updateETACountdown, 1000);
});

/**
 * Initialize Leaflet Map
 */
function initMap() {
    try {
        // Initialize Leaflet map
        map = L.map('map').setView([13.0827, 80.2707], 15);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        console.log('Map initialized successfully');
    } catch (error) {
        console.error('Map initialization error:', error);
    }
}

/**
 * Load tracking data from backend
 */
function loadTrackingData() {
    const trackingUrl = `/api/orders/${orderId}/tracking`;
    const pricingUrl = `/api/orders/${orderId}/distance-pricing`;
    
    Promise.all([
        fetch(trackingUrl)
            .then(r => {
                if (!r.ok) throw new Error(`Tracking failed: ${r.status}`);
                return r.json();
            })
            .catch(e => {
                console.error('Tracking fetch error:', e);
                throw e;
            }),
        fetch(pricingUrl)
            .then(r => {
                if (!r.ok) throw new Error(`Pricing failed: ${r.status}`);
                return r.json();
            })
            .catch(e => {
                console.error('Pricing fetch error:', e);
                throw e;
            })
    ])
    .then(([trackingData, pricingData]) => {
        console.log('Tracking data received:', trackingData);
        console.log('Pricing data received:', pricingData);
        displayTracking(trackingData, pricingData);
    })
    .catch(error => {
        console.error('Error loading tracking:', error);
        showError('Failed to load tracking data. Please refresh.');
    });
}

/**
 * Display all tracking information on page
 */
function displayTracking(tracking, pricing) {
    // Hide loading, show content
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('tracking-data').style.display = 'block';
    
    // === Order ID Header ===
    document.getElementById('order-id-display').textContent = '#' + tracking.orderId;
    
    // === DRS Badge ===
    const drsDiv = document.getElementById('drs-badge');
    let drsClass = 'drs-high';
    let drsIcon = '✅';
    
    if (tracking.drsScore < 40) {
        drsClass = 'drs-low';
        drsIcon = '❌';
    } else if (tracking.drsScore < 60) {
        drsClass = 'drs-medium';
        drsIcon = '⚠️';
    }
    
    drsDiv.className = 'drs-badge ' + drsClass;
    drsDiv.innerHTML = `${drsIcon} <strong>DRS: ${tracking.drsScore}/100</strong> - ${tracking.drsStatus}`;
    
    // === Agent Information Card ===
    document.getElementById('agent-name').textContent = tracking.agentName || 'Not assigned';
    document.getElementById('agent-score').textContent = (tracking.agentPerformanceScore || 80) + '%';
    document.getElementById('agent-phone').textContent = tracking.agentPhone || '+91-XXXXX-XXXXX';
    document.getElementById('agent-vehicle').textContent = 'Two-wheeler';
    
    // === EFFICIENT MAP MARKER - DELIVERY PARTNER ONLY ===
    if (tracking.currentLatitude && tracking.currentLongitude) {
        const agentLocation = [parseFloat(tracking.currentLatitude), parseFloat(tracking.currentLongitude)];
        
        if (deliveryMarker) {
            // Update existing marker - smooth & efficient!
            deliveryMarker.setLatLng(agentLocation);
        } else {
            // Create delivery partner marker (one time only)
            const deliveryIcon = L.divIcon({
                className: 'delivery-marker',
                html: '<div style="background: linear-gradient(135deg, #10b981, #059669); width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(16,185,129,0.4); border: 4px solid white; animation: pulse 2s infinite;"><i class="fas fa-motorcycle" style="color: white; font-size: 22px;"></i></div><style>@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }</style>',
                iconSize: [50, 50],
                iconAnchor: [25, 25]
            });
            
            deliveryMarker = L.marker(agentLocation, {
                icon: deliveryIcon,
                title: tracking.agentName || 'Delivery Partner'
            }).addTo(map);
            
            // Popup with agent info
            deliveryMarker.bindPopup(
                `<div style="text-align: center; padding: 5px;"><b>🛵 ${tracking.agentName || 'Delivery Partner'}</b><br><span style="color: #10b981; font-weight: 600;">● On the way!</span></div>`
            );
        }
        
        // Center map on delivery partner - smooth animation
        map.setView(agentLocation, 16, { animate: true, duration: 1 });
    }
    
    // === ETA Section ===
    etaCountdown = (tracking.etaMinutes || 30) * 60;
    document.getElementById('eta-message').textContent = 
        `Expected delivery in ${tracking.etaMinutes || 30} minutes`;
    
    // === Pricing Breakdown ===
    document.getElementById('distance').textContent = (tracking.distanceKm || 0).toFixed(2);
    document.getElementById('base-charge').textContent = '50.00';
    document.getElementById('distance-charge').textContent = 
        ((tracking.distanceKm || 0) * 10).toFixed(2);
    document.getElementById('subtotal').textContent = 
        (pricing.subtotal || 50).toFixed(2);
    document.getElementById('discount').textContent = 
        (pricing.loyaltyDiscount || 0).toFixed(2);
    document.getElementById('final-charge').textContent = 
        (pricing.finalCharge || 50).toFixed(2);
    
    // === Status Timeline ===
    updateStatusTimeline(tracking.orderStatus);
    
    // === QR Code Display ===
    try {
        document.getElementById('qr-code').src = `/api/orders/${orderId}/qr-code`;
    } catch (e) {
        console.warn('QR code image load skipped:', e);
    }
}

/**
 * Update ETA countdown display (MM:SS format)
 */
function updateETACountdown() {
    if (etaCountdown > 0) {
        let mins = Math.floor(etaCountdown / 60);
        let secs = etaCountdown % 60;
        let display = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        
        const etaDisplay = document.getElementById('eta-display');
        if (etaDisplay) {
            etaDisplay.textContent = display;
        }
        
        etaCountdown--;
    }
}

/**
 * Update status timeline based on order status
 */
function updateStatusTimeline(status) {
    if (!status) return;
    
    const upperStatus = status.toUpperCase();
    
    // Remove active class from all
    document.getElementById('preparing-item')?.classList.remove('active');
    document.getElementById('delivery-item')?.classList.remove('active');
    document.getElementById('delivered-item')?.classList.remove('active');
    
    // Add active class based on status
    if (upperStatus.includes('PLACED') || upperStatus.includes('PREPARING')) {
        document.getElementById('preparing-item')?.classList.add('active');
    }
    
    if (upperStatus.includes('DELIVERY') || upperStatus.includes('OUT')) {
        document.getElementById('delivery-item')?.classList.add('active');
    }
    
    if (upperStatus.includes('DELIVERED')) {
        document.getElementById('delivered-item')?.classList.add('active');
    }
}

/**
 * Show error message
 */
function showError(message) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tracking-data').style.display = 'none';
    document.getElementById('error-message').style.display = 'block';
    
    const errorText = document.getElementById('error-text');
    if (errorText) {
        errorText.textContent = message;
    }
    
    clearInterval(refreshInterval);
    
    // Show toast notification if available
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: '❌ Error: ' + message,
            duration: 5000,
            gravity: 'bottom',
            position: 'right',
            style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
        }).showToast();
    }
    
    console.error('Tracking Error:', message);
}

// Handle page visibility changes to pause/resume tracking
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        clearInterval(refreshInterval);
    } else {
        loadTrackingData();
        refreshInterval = setInterval(loadTrackingData, 5000);
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    clearInterval(refreshInterval);
});