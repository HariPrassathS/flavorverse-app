document.addEventListener('DOMContentLoaded', () => {
    loadRestaurants();

    const form = document.getElementById('restaurant-form');
    form.addEventListener('submit', handleFormSubmit);
});

function loadRestaurants() {
    fetch('/api/restaurants')
        .then(response => response.json())
        .then(data => displayRestaurantTable(data))
        .catch(error => { // Add error handling for initial load
             console.error('Error loading restaurants:', error);
             Toastify({ text: `Failed to load restaurants: ${error.message}`, duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
}

function displayRestaurantTable(restaurants) {
    const container = document.getElementById('restaurant-table-container');
    container.innerHTML = '';
    
    // Filter out null or invalid restaurants
    const validRestaurants = restaurants.filter(r => r && r.name && r.name !== 'null' && r.name.trim() !== '');
    
    if (validRestaurants.length === 0) {
        container.innerHTML = '<p>No restaurants found.</p>';
        return;
    }

    const gridContainer = document.createElement('div');
    gridContainer.className = 'grid-container';

    validRestaurants.forEach(r => {
        const imageUrl = r.imageUrl || 'https://via.placeholder.com/300x200.png?text=No+Image';
        const isOpen = r.isOpen !== false;
        const statusBadge = isOpen ? '🟢 Open' : '🔴 Closed';
        const statusColor = isOpen ? '#2ecc71' : '#e74c3c';
        
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <img src="${imageUrl}" alt="${r.name}" class="restaurant-image" style="${!isOpen ? 'filter: grayscale(70%);' : ''}">
            <div class="restaurant-info">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <h3>${r.name}</h3>
                    <span style="color: ${statusColor}; font-size: 0.85rem; font-weight: 600;">${statusBadge}</span>
                </div>
                <p><strong>Cuisine:</strong> ${r.cuisineType}</p>
                <p class="address"><strong>Address:</strong> ${r.address}</p>
            </div>
            <div class="restaurant-actions">
                <button class="btn btn-small" onclick="window.location.href='manage_menu.html?id=${r.id}'">Manage Menu</button>
                <button class="btn btn-small" style="background: ${isOpen ? '#e67e22' : '#2ecc71'};" onclick="toggleRestaurantStatus(${r.id}, ${isOpen})">${isOpen ? 'Close' : 'Open'}</button>
                <button class="btn btn-small btn-edit" onclick="editRestaurant(${r.id}, '${r.name.replace(/'/g, "\\'").replace(/"/g, '&quot;')}', '${r.address.replace(/'/g, "\\'").replace(/"/g, '&quot;')}', '${r.cuisineType.replace(/'/g, "\\'").replace(/"/g, '&quot;')}', '${(r.imageUrl || '').replace(/'/g, "\\'").replace(/"/g, '&quot;')}', ${isOpen})">Edit</button>
                <button class="btn btn-small btn-delete" onclick="deleteRestaurant(${r.id})">Delete</button>
            </div>
        `;
        gridContainer.appendChild(card);
    });
    container.appendChild(gridContainer);
}

// --- UPDATE PANNA FUNCTION (handleFormSubmit) ---
function handleFormSubmit(event) {
    event.preventDefault();
    const id = document.getElementById('restaurantId').value;
    const restaurant = {
        name: document.getElementById('name').value,
        address: document.getElementById('address').value,
        cuisineType: document.getElementById('cuisineType').value,
        imageUrl: document.getElementById('imageUrl').value,
        isOpen: document.getElementById('isOpen').value === 'true',
    };

    const isUpdate = !!id;
    const url = isUpdate ? `/api/restaurants/update/${id}` : '/api/restaurants/add';
    const method = isUpdate ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(restaurant)
    })
    .then(response => {
         if (!response.ok) {
            return response.text().then(text => { throw new Error(text || 'Save failed') });
        }
        return response.json(); // Or just response.ok if no body is returned
    })
    .then(() => {
        // Show success toast
        Toastify({ text: `Restaurant ${isUpdate ? 'updated' : 'added'} successfully!`, duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }}).showToast();
        // Reset form and reload list after a short delay
        document.getElementById('restaurant-form').reset();
        document.getElementById('restaurantId').value = ''; // Clear ID
        document.getElementById('form-title').innerText = 'Add New Restaurant';
        setTimeout(loadRestaurants, 500); // Reload list slightly later
    })
    .catch(error => {
        console.error('Error saving restaurant:', error);
        // Show error toast
        Toastify({ text: `Failed to save restaurant: ${error.message}`, duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
    });
}

function editRestaurant(id, name, address, cuisineType, imageUrl, isOpen) {
    document.getElementById('form-title').innerText = 'Edit Restaurant';
    document.getElementById('restaurantId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('address').value = address;
    document.getElementById('cuisineType').value = cuisineType;
    document.getElementById('imageUrl').value = imageUrl;
    document.getElementById('isOpen').value = isOpen ? 'true' : 'false';
    window.scrollTo(0, 0);
}

// --- UPDATE PANNA FUNCTION (deleteRestaurant) ---
function deleteRestaurant(id) {
    // Confirm box appadiye irukatum
    if (confirm('Are you sure you want to delete this restaurant?')) {
        fetch(`/api/restaurants/delete/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                 return response.text().then(text => { throw new Error(text || 'Delete failed') });
            }
            // Show success toast
            Toastify({ text: 'Restaurant deleted successfully!', duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }}).showToast();
            // Reload list
            loadRestaurants();
        })
        .catch(error => {
             console.error('Error deleting restaurant:', error);
            // Show error toast
            Toastify({ text: `Failed to delete restaurant: ${error.message}`, duration: 3000, gravity: "top", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
    }
}

function toggleRestaurantStatus(id, currentStatus) {
    const newStatus = !currentStatus;
    const statusText = newStatus ? 'opened' : 'closed';
    
    // First fetch the current restaurant data
    fetch(`/api/restaurants/${id}`)
        .then(response => response.json())
        .then(restaurant => {
            // Update only the isOpen status, keep all other fields
            const updatedRestaurant = {
                name: restaurant.name,
                address: restaurant.address,
                cuisineType: restaurant.cuisineType,
                imageUrl: restaurant.imageUrl,
                latitude: restaurant.latitude || 0,
                longitude: restaurant.longitude || 0,
                isOpen: newStatus
            };
            
            return fetch(`/api/restaurants/update/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedRestaurant)
            });
        })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { throw new Error(text || 'Status update failed') });
            }
            return response.json();
        })
        .then(() => {
            Toastify({ 
                text: `Restaurant ${statusText} successfully!`, 
                duration: 3000, 
                gravity: "top", 
                position: "right", 
                style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
            }).showToast();
            loadRestaurants();
        })
        .catch(error => {
            console.error('Error toggling status:', error);
            Toastify({ 
                text: `Failed to toggle status: ${error.message}`, 
                duration: 3000, 
                gravity: "top", 
                position: "right", 
                style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
            }).showToast();
        });
}

function logout() {
    sessionStorage.clear();
    window.location.href = '/';
}