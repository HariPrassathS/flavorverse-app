// PHASE 6: Customer Tracking UI - JavaScript
// SDRS Live Order Tracking Page

let orderId = new URLSearchParams(window.location.search).get('id');
let map, marker, restaurantMarker;
let etaCountdown = 0;
let refreshInterval;

document.addEventListener('DOMContentLoaded', () => {
    if (!orderId) {
        showError('No order ID provided in URL');
        return;
    }
    
    initMap();
    loadTrackingData();
    
    // Refresh every 5 seconds
    refreshInterval = setInterval(loadTrackingData, 5000);
    
    // Update ETA countdown every second
    setInterval(updateETACountdown, 1000);
});

/**
 * Initialize Google Map
 */
function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: { lat: 13.0827, lng: 80.2707 }, // Chennai default
        styles: [
            { featureType: 'all', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
            { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9d3dd' }] }
        ]
    });
}

/**
 * Load tracking data from backend
 */
function loadTrackingData() {
    Promise.all([
        fetch(`/api/orders/${orderId}/tracking`).then(r => {
            if (!r.ok) throw new Error('Tracking data failed');
            return r.json();
        }),
        fetch(`/api/orders/${orderId}/distance-pricing`).then(r => {
            if (!r.ok) throw new Error('Pricing data failed');
            return r.json();
        })
    ])
    .then(([trackingData, pricingData]) => {
        displayTracking(trackingData, pricingData);
    })
    .catch(error => {
        console.error('Error loading tracking:', error);
        showError('Failed to load tracking data: ' + error.message);
    });
}

/**
 * Display all tracking information
 */
function displayTracking(tracking, pricing) {
    // Hide loading, show content
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('tracking-data').style.display = 'block';
    
    // Order ID
    document.getElementById('order-id-display').textContent = '#' + tracking.orderId;
    
    // DRS Badge
    const drsDiv = document.getElementById('drs-badge');
    let drsClass = 'drs-high';
    if (tracking.drsScore < 40) drsClass = 'drs-low';
    else if (tracking.drsScore < 60) drsClass = 'drs-medium';
    drsDiv.className = 'drs-badge ' + drsClass;
    drsDiv.innerHTML = `<strong>DRS Score: ${tracking.drsScore}/100</strong> - ${tracking.drsStatus}`;
    
    // Agent Info
    document.getElementById('agent-name').textContent = tracking.agentName || '---';
    document.getElementById('agent-score').textContent = tracking.agentPerformanceScore || '---';
    document.getElementById('agent-phone').textContent = tracking.agentPhone || '---';
    document.getElementById('agent-vehicle').textContent = '---'; // From DeliveryPartner fields
    
    // Update map marker
    if (tracking.currentLatitude && tracking.currentLongitude) {
        const agentLocation = {
            lat: tracking.currentLatitude,
            lng: tracking.currentLongitude
        };
        
        if (marker) {
            marker.setPosition(agentLocation);
        } else {
            marker = new google.maps.Marker({
                position: agentLocation,
                map: map,
                title: tracking.agentName,
                icon: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            });
        }
        
        map.setCenter(agentLocation);
    }
    
    // ETA Countdown
    etaCountdown = tracking.etaMinutes * 60; // Convert to seconds
    document.getElementById('eta-message').textContent = `Expected delivery in ${tracking.etaMinutes} minutes`;
    
    // Pricing Breakdown
    document.getElementById('distance').textContent = tracking.distanceKm.toFixed(2);
    document.getElementById('base-charge').textContent = '50';
    document.getElementById('distance-charge').textContent = (pricing.perKmCharge || 0).toFixed(2);
    document.getElementById('subtotal').textContent = (pricing.subtotal || 0).toFixed(2);
    document.getElementById('discount').textContent = (pricing.loyaltyDiscount || 0).toFixed(2);
    document.getElementById('final-charge').textContent = (pricing.finalCharge || 0).toFixed(2);
    
    // Status Timeline
    updateStatusTimeline(tracking.orderStatus);
    
    // QR Code
    document.getElementById('qr-code').src = `/api/orders/${orderId}/qr-code`;
}

/**
 * Update ETA countdown display (MM:SS format)
 */
function updateETACountdown() {
    if (etaCountdown > 0) {
        let mins = Math.floor(etaCountdown / 60);
        let secs = etaCountdown % 60;
        document.getElementById('eta-display').textContent = 
            `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        etaCountdown--;
    }
}

/**
 * Update status timeline based on order status
 */
function updateStatusTimeline(status) {
    // Reset all
    document.getElementById('placed-time').textContent = 'Order confirmed';
    document.getElementById('preparing-item').classList.remove('active');
    document.getElementById('delivery-item').classList.remove('active');
    document.getElementById('delivered-item').classList.remove('active');
    
    // Update based on status
    if (status.toUpperCase() === 'PLACED' || status.toUpperCase() === 'PREPARING') {
        document.getElementById('preparing-item').classList.add('active');
    } else if (status.toUpperCase() === 'OUT FOR DELIVERY') {
        document.getElementById('delivery-item').classList.add('active');
    } else if (status.toUpperCase() === 'DELIVERED') {
        document.getElementById('delivered-item').classList.add('active');
    }
}

/**
 * Show error message
 */
function displayTracking(tracking, pricing) {
    // Hide loading, show content
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('tracking-data').style.display = 'block';
    
    // Order ID
    document.getElementById('order-id-display').textContent = '#' + tracking.orderId;
    
    // DRS Badge
    const drsDiv = document.getElementById('drs-badge');
    let drsClass = 'drs-high';
    if (tracking.drsScore < 40) drsClass = 'drs-low';
    else if (tracking.drsScore < 60) drsClass = 'drs-medium';
    drsDiv.className = 'drs-badge ' + drsClass;
    drsDiv.innerHTML = `<strong>DRS Score: ${tracking.drsScore}/100</strong> - ${tracking.drsStatus}`;
    
    // Agent Info
    document.getElementById('agent-name').textContent = tracking.agentName || '---';
    document.getElementById('agent-score').textContent = tracking.agentPerformanceScore || '---';
    document.getElementById('agent-phone').textContent = tracking.agentPhone || '---';
    document.getElementById('agent-vehicle').textContent = '---';
    
    // Update map marker
    if (tracking.currentLatitude && tracking.currentLongitude) {
        const agentLocation = {
            lat: tracking.currentLatitude,
            lng: tracking.currentLongitude
        };
        
        if (marker) {
            marker.setPosition(agentLocation);
        } else {
            marker = new google.maps.Marker({
                position: agentLocation,
                map: map,
                title: tracking.agentName,
                icon: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            });
        }
        
        map.setCenter(agentLocation);
    }
    
    // ETA Countdown
    etaCountdown = tracking.etaMinutes * 60;
    document.getElementById('eta-message').textContent = `Expected delivery in ${tracking.etaMinutes} minutes`;
    
    // Pricing Breakdown
    document.getElementById('distance').textContent = tracking.distanceKm.toFixed(2);
    document.getElementById('base-charge').textContent = '50';
    document.getElementById('distance-charge').textContent = (pricing.perKmCharge || 0).toFixed(2);
    document.getElementById('subtotal').textContent = (pricing.subtotal || 0).toFixed(2);
    document.getElementById('discount').textContent = (pricing.loyaltyDiscount || 0).toFixed(2);
    document.getElementById('final-charge').textContent = (pricing.finalCharge || 0).toFixed(2);
    
    // Status Timeline
    updateStatusTimeline(tracking.orderStatus);
    
    // QR Code
    document.getElementById('qr-code').src = `/api/orders/${orderId}/qr-code`;
}

/**
 * Show error message
 */
function showError(message) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tracking-data').style.display = 'none';
    document.getElementById('error-message').style.display = 'block';
    document.getElementById('error-text').textContent = message;
    
    clearInterval(refreshInterval);
    
    Toastify({
        text: 'Error: ' + message,
        duration: 5000,
        gravity: 'bottom',
        position: 'right',
        style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
    }).showToast();
}

/**
 * Update ETA countdown display (MM:SS format)
 */
function updateETACountdown() {
    if (etaCountdown > 0) {
        let mins = Math.floor(etaCountdown / 60);
        let secs = etaCountdown % 60;
        document.getElementById('eta-display').textContent = 
            `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        etaCountdown--;
    }
}

/**
 * Update status timeline based on order status
 */
function updateStatusTimeline(status) {
    // Reset all
    document.getElementById('placed-time').textContent = 'Order confirmed';
    document.getElementById('preparing-item').classList.remove('active');
    document.getElementById('delivery-item').classList.remove('active');
    document.getElementById('delivered-item').classList.remove('active');
    
    // Update based on status
    if (status.toUpperCase() === 'PLACED' || status.toUpperCase() === 'PREPARING') {
        document.getElementById('preparing-item').classList.add('active');
    } else if (status.toUpperCase() === 'OUT FOR DELIVERY') {
        document.getElementById('delivery-item').classList.add('active');
    } else if (status.toUpperCase() === 'DELIVERED') {
        document.getElementById('delivered-item').classList.add('active');
    }
}
