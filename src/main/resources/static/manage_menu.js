document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const restaurantId = params.get('id');

    if (!restaurantId) {
        document.querySelector('main').innerHTML = '<h1>No restaurant selected.</h1>';
         // Show error toast if no ID
        Toastify({ text: 'No restaurant ID provided.', duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        return;
    }

    fetchRestaurantName(restaurantId);
    loadMenuItems(restaurantId);

    const form = document.getElementById('menu-item-form');
    form.addEventListener('submit', (event) => handleFormSubmit(event, restaurantId));
});

function fetchRestaurantName(id) {
    fetch(`/api/restaurants/${id}`)
        .then(response => response.ok ? response.json() : Promise.reject('Failed to load restaurant name'))
        .then(restaurant => {
            document.getElementById('restaurant-name-title').innerText = `Manage Menu for ${restaurant.name}`;
        })
        .catch(error => {
            console.error('Error fetching restaurant name:', error);
            Toastify({ text: `Error: ${error}`, duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
        });
}

function loadMenuItems(restaurantId) {
    fetch(`/api/menu/${restaurantId}`)
        .then(response => response.ok ? response.json() : Promise.reject('Failed to load menu items'))
        .then(data => displayMenuTable(data, restaurantId))
         .catch(error => { // Add error handling for load
             console.error('Error loading menu:', error);
             Toastify({ text: `Failed to load menu: ${error}`, duration: 3000, gravity: "bottom", position: "right", style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }}).showToast();
             document.getElementById('menu-table-container').innerHTML = '<p>Could not load menu items.</p>';
        });
}

function displayMenuTable(menuItems, restaurantId) {
    const container = document.getElementById('menu-table-container');
    container.innerHTML = '';
    
    if (menuItems.length === 0) {
        container.innerHTML = '<p>No menu items found. Add your first item above!</p>';
        return;
    }
    
    const table = document.createElement('table');
    table.innerHTML = `
        <thead>
            <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Prep Time</th>
                <th>Description</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody');

    menuItems.forEach(item => {
        const row = document.createElement('tr');
        const imageUrl = item.imageUrl || 'https://via.placeholder.com/100x50.png?text=No+Image';
        
        // Escape quotes in JSON string for data attribute
        const itemJson = JSON.stringify(item).replace(/"/g, '&quot;');

        row.innerHTML = `
            <td>
                <img src="${imageUrl}" alt="${item.name}" style="width: 60px; height: 40px; object-fit: cover; border-radius: 5px;">
            </td>
            <td>${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>⏱️ ${item.preparationTimeMinutes || 15} mins</td>
            <td>${item.description}</td>
            <td class="action-cell">
                <button class="btn btn-small btn-edit" onclick="editMenuItem(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.description.replace(/'/g, "\\'")}', '${(item.imageUrl || '').replace(/'/g, "\\'")}', ${item.preparationTimeMinutes || 15})">Edit</button>
                <button class="btn btn-small btn-delete" onclick="deleteMenuItem(${item.id}, ${restaurantId})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    container.appendChild(table);
}

function handleFormSubmit(event, restaurantId) {
    event.preventDefault();
    const itemId = document.getElementById('itemId').value;
    
    const itemData = {
        name: document.getElementById('name').value.trim(),
        price: parseFloat(document.getElementById('price').value),
        description: document.getElementById('description').value.trim(),
        imageUrl: document.getElementById('imageUrl').value.trim(),
        preparationTimeMinutes: parseInt(document.getElementById('preparationTimeMinutes').value) || 15,
        available: true
    };

    const isUpdate = itemId && itemId.length > 0;
    const url = isUpdate ? `/api/menu/update/${itemId}` : `/api/menu/add/${restaurantId}`;
    const method = isUpdate ? 'PUT' : 'POST';

    console.log('Submitting:', method, url, itemData);

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData)
    })
    .then(response => {
        console.log('Response status:', response.status);
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(text || `HTTP ${response.status}: Save failed`);
            });
        }
        return response.json();
    })
    .then(() => {
        Toastify({ 
            text: `Menu item ${isUpdate ? 'updated' : 'added'} successfully!`, 
            duration: 3000, 
            gravity: "top", 
            position: "right", 
            style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
        }).showToast();
        
        document.getElementById('menu-item-form').reset();
        document.getElementById('itemId').value = '';
        document.getElementById('form-title').innerText = 'Add New Item';
        loadMenuItems(restaurantId);
    })
    .catch(error => {
        console.error('Error saving menu item:', error);
        Toastify({ 
            text: `Failed to save item: ${error.message}`, 
            duration: 3000, 
            gravity: "top", 
            position: "right", 
            style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
        }).showToast();
    });
}

// Global functions for onclick handlers
function editMenuItem(id, name, price, description, imageUrl, preparationTimeMinutes) {
    console.log('Edit menu item called:', id, name, price);
    document.getElementById('form-title').innerText = 'Edit Menu Item';
    document.getElementById('itemId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('price').value = price;
    document.getElementById('description').value = description;
    document.getElementById('imageUrl').value = imageUrl || '';
    document.getElementById('preparationTimeMinutes').value = preparationTimeMinutes || 15;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteMenuItem(itemId, restaurantId) {
    console.log('Delete menu item called:', itemId, 'from restaurant:', restaurantId);
    
    if (confirm('Are you sure you want to delete this menu item?')) {
        fetch(`/api/menu/delete/${itemId}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { throw new Error(text || 'Delete failed') });
            }
            Toastify({ 
                text: 'Menu item deleted successfully!', 
                duration: 3000, 
                gravity: "top", 
                position: "right", 
                style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
            }).showToast();
            loadMenuItems(restaurantId);
        })
        .catch(error => {
            console.error('Error deleting menu item:', error);
            Toastify({ 
                text: `Failed to delete item: ${error.message}`, 
                duration: 3000, 
                gravity: "top", 
                position: "right", 
                style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
            }).showToast();
        });
    }
}