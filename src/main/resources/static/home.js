document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    fetchRestaurants();
    initThemeToggle();
    initFavorites();
    setupVoiceSearchHome();
    setupSortingControls();
    setupFilterControls();
    setupKeyboardShortcuts();
    announcePageLoad();
});

// 🌙 Enhanced Theme Toggle (Light → Dark → Auto)
function initThemeToggle() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
}

function applyTheme(theme) {
    if (theme === 'auto') {
        // Detect system preference
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
    }
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const icons = {
            'light': '🌙',
            'dark': '🌓',
            'auto': '🌗'
        };
        themeToggle.innerHTML = icons[theme] || '🌙';
        themeToggle.title = `Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`;
    }
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Cycle: light → dark → auto → light
    const themeOrder = ['light', 'dark', 'auto'];
    const currentIndex = themeOrder.indexOf(currentTheme);
    const newTheme = themeOrder[(currentIndex + 1) % themeOrder.length];
    
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
    
    // Show toast notification
    const themeNames = {
        'light': '☀️ Light Mode',
        'dark': '🌙 Dark Mode',
        'auto': '🌗 Auto Mode (System)'
    };
    
    showToast(themeNames[newTheme]);
}

function showToast(message) {
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: message,
            duration: 2000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    }
}

// Listen for system theme changes when in auto mode
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'auto') {
            applyTheme('auto');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
});

// ⭐ Favorites System
function initFavorites() {
    // Check if we're on homepage
    const favoritesFilter = document.getElementById('favorites-filter');
    if (favoritesFilter) {
        updateFavoritesCount();
        favoritesFilter.addEventListener('click', toggleFavoritesFilter);
    }
}

function getFavorites() {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
}

function saveFavorites(favorites) {
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
}

function toggleFavorite(restaurantId, event) {
    // Stop event from bubbling to parent card
    event.stopPropagation();
    event.preventDefault();
    
    const favorites = getFavorites();
    const index = favorites.indexOf(restaurantId);
    
    if (index > -1) {
        favorites.splice(index, 1); // Remove from favorites
    } else {
        favorites.push(restaurantId); // Add to favorites
    }
    
    saveFavorites(favorites);
    
    // Update heart icon
    const heartIcon = event.currentTarget;
    if (heartIcon) {
        heartIcon.classList.toggle('active');
        const icon = heartIcon.querySelector('i');
        if (icon) {
            icon.textContent = heartIcon.classList.contains('active') ? 'favorite' : 'favorite_border';
        }
    }
    
    return false; // Extra safety to prevent navigation
}

function updateFavoritesCount() {
    const favoritesCount = document.getElementById('favorites-count');
    if (favoritesCount) {
        const favorites = getFavorites();
        favoritesCount.textContent = favorites.length;
    }
}

function toggleFavoritesFilter() {
    const filterBtn = document.getElementById('favorites-filter');
    const isActive = filterBtn.classList.toggle('active');
    
    if (isActive) {
        filterBtn.innerHTML = '❤️ Showing Favorites <span id="favorites-count">0</span>';
        showOnlyFavorites();
    } else {
        filterBtn.innerHTML = '⭐ Show Favorites <span id="favorites-count">0</span>';
        fetchRestaurants(); // Show all restaurants
    }
    updateFavoritesCount();
}

function showOnlyFavorites() {
    const favorites = getFavorites();
    
    if (favorites.length === 0) {
        const container = document.getElementById('restaurant-list-container');
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">No favorites yet! Click the ❤️ icon on restaurants to save them.</p>';
        return;
    }
    
    fetch('/api/restaurants')
        .then(response => response.json())
        .then(restaurants => {
            const favoriteRestaurants = restaurants.filter(r => favorites.includes(r.id));
            displayRestaurants(favoriteRestaurants);
        })
        .catch(error => {
            console.error('Error fetching favorites:', error);
        });
}

function checkLoginStatus() {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const navContainer = document.querySelector('.main-header nav');

    if (loggedInUser) {
        // Sync to localStorage for AI Order Assistant
        localStorage.setItem('username', loggedInUser.username);
        localStorage.setItem('userId', loggedInUser.id);
        localStorage.setItem('userRole', loggedInUser.role);
        
        // If a user is logged in, show their name, a "My Orders" link, "My Profile" link, and a logout button
        navContainer.innerHTML = `
            <span style="align-self: center; font-weight: 500;">Welcome, ${loggedInUser.username}!</span>
            <a href="my_orders.html" class="btn btn-secondary">My Orders</a>
            <a href="profile.html" class="btn btn-secondary">My Profile</a>
            <a href="#" onclick="logout()" class="btn">Logout</a>
        `;
    } else {
        // If no user is logged in, show the login and sign up buttons
        navContainer.innerHTML = `
            <a href="login.html" class="btn btn-secondary">Login</a>
            <a href="register.html" class="btn">Sign Up</a>
        `;
    }
}

function logout() {
    sessionStorage.removeItem('loggedInUser');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    // Redirect to the homepage to refresh the header
    window.location.href = '/';
}


function fetchRestaurants() {
    fetch('/api/restaurants')
        .then(response => response.json())
        .then(restaurants => {
            displayRestaurants(restaurants);
        })
        .catch(error => {
            console.error('Error fetching restaurants:', error);
            const container = document.getElementById('restaurant-list-container');
            container.innerHTML = '<p>Could not load restaurants.</p>';
        });
}

function displayRestaurants(restaurants) {
    const container = document.getElementById('restaurant-list-container');
    container.innerHTML = ''; 

    if (!restaurants || restaurants.length === 0) {
        container.innerHTML = '<p>No restaurants found for your search.</p>';
        return;
    }

    const favorites = getFavorites();

    // Sort: Favorite restaurants first, then others
    const sortedRestaurants = [...restaurants].sort((a, b) => {
        const aIsFav = favorites.includes(a.id);
        const bIsFav = favorites.includes(b.id);
        
        if (aIsFav && !bIsFav) return -1; // a comes first
        if (!aIsFav && bIsFav) return 1;  // b comes first
        return 0; // maintain original order
    });

    sortedRestaurants.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.style.position = 'relative'; // For heart icon positioning
        // Add data attributes for voice control
        card.setAttribute('data-restaurant-id', restaurant.id);
        card.setAttribute('data-restaurant-name', restaurant.name);
        
        const isFavorite = favorites.includes(restaurant.id);
        const isOpen = restaurant.isOpen !== false; // Default to open if not specified

        card.innerHTML = `
            <div class="favorite-icon ${isFavorite ? 'active' : ''}">
                <i class="material-icons">${isFavorite ? 'favorite' : 'favorite_border'}</i>
            </div>
            ${!isOpen ? `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.75); color: white; padding: 10px 20px; border-radius: 10px; font-weight: 700; font-size: 1.1rem; z-index: 10;">🔒 CLOSED</div>` : ''}
            <img src="${restaurant.imageUrl}" alt="${restaurant.name}" loading="lazy" style="${!isOpen ? 'filter: grayscale(80%) brightness(0.6);' : ''}">
            <div class="restaurant-card-content">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <h3>${restaurant.name}</h3>
                    ${isOpen ? '<span style="color: #2ecc71; font-size: 0.85rem; font-weight: 600;">🟢 Open</span>' : '<span style="color: #e74c3c; font-size: 0.85rem; font-weight: 600;">🔴 Closed</span>'}
                </div>
                <p>${restaurant.cuisineType}</p>
                <div style="display: flex; align-items: center; gap: 12px; margin-top: 10px; flex-wrap: wrap;">
                    <span style="color: #f39c12; font-weight: 600; font-size: 0.95rem;">⭐ ${restaurant.rating || '4.0'}</span>
                    <span style="color: #64748b; font-size: 0.9rem;">• ${restaurant.deliveryTime || '30-45'} mins</span>
                    ${restaurant.avgPrice ? `<span style="color: #2ecc71; font-weight: 600; font-size: 0.95rem; display: none;" class="price">₹${restaurant.avgPrice}</span>` : ''}
                </div>
            </div>
        `;
        
        // Add click handler to card for navigation
        card.addEventListener('click', (e) => {
            // Only navigate if not clicking on favorite icon
            if (!e.target.closest('.favorite-icon')) {
                window.location.href = `menu.html?restaurantId=${restaurant.id}`;
            }
        });
        
        // Add click handler to favorite icon
        const favoriteIcon = card.querySelector('.favorite-icon');
        if (favoriteIcon) {
            favoriteIcon.addEventListener('click', (e) => {
                toggleFavorite(restaurant.id, e);
            });
        }
        
        container.appendChild(card);
    });
}

function searchRestaurants() {
    const searchTerm = document.getElementById('search-bar').value.trim().toLowerCase();

    // If the search bar is empty, fetch all restaurants again
    if (searchTerm === '') {
        fetchRestaurants();
        return;
    }

    // Search for both restaurants and dishes simultaneously
    searchRestaurantsAndDishes(searchTerm);
}

// Combined search for both restaurants and dishes
async function searchRestaurantsAndDishes(searchTerm) {
    const container = document.getElementById('restaurant-list-container');
    container.innerHTML = '<p style="text-align: center; padding: 40px;">🔍 Searching restaurants and dishes...</p>';

    try {
        // Fetch all restaurants
        const restaurantsResponse = await fetch('/api/restaurants');
        const allRestaurants = await restaurantsResponse.json();

        // Find restaurants matching by name or cuisine
        const matchingRestaurants = allRestaurants.filter(restaurant =>
            restaurant.name.toLowerCase().includes(searchTerm) ||
            restaurant.cuisineType.toLowerCase().includes(searchTerm) ||
            (restaurant.location && restaurant.location.toLowerCase().includes(searchTerm))
        );

        // Find dishes across all restaurants
        const dishSearchResults = [];

        for (const restaurant of allRestaurants) {
            try {
                const menuResponse = await fetch(`/api/menu/${restaurant.id}`);
                if (!menuResponse.ok) {
                    console.warn(`Failed to fetch menu for ${restaurant.name}`);
                    continue;
                }
                const menuItems = await menuResponse.json();
                console.log(`Fetched ${menuItems.length} items from ${restaurant.name}`);
                
                // Log first item to see structure
                if (menuItems.length > 0) {
                    console.log('Sample item:', menuItems[0]);
                }

                // Find matching dishes (all dishes, ignoring availability for now)
                const matchingDishes = menuItems.filter(item => {
                    // Ensure name exists and convert to lowercase
                    const itemName = item.name ? item.name.toLowerCase() : '';
                    const itemDesc = item.description ? item.description.toLowerCase() : '';
                    
                    // Check if dish name or description matches search term
                    const matchesSearch = itemName.includes(searchTerm) || itemDesc.includes(searchTerm);
                    
                    // Debug log for first few items
                    if (menuItems.indexOf(item) < 2) {
                        console.log(`Checking "${item.name}": matches="${searchTerm}"=${matchesSearch}`);
                    }
                    
                    return matchesSearch; // Show all matching dishes regardless of availability
                });

                console.log(`Found ${matchingDishes.length} matching dishes in ${restaurant.name}`);

                if (matchingDishes.length > 0) {
                    // Add restaurant info to each dish
                    const dishesWithRestaurant = matchingDishes.map(dish => ({
                        ...dish,
                        restaurantId: restaurant.id,
                        restaurantName: restaurant.name,
                        preparationTimeMinutes: dish.preparationTimeMinutes || 15 // Default 15 mins
                    }));
                    
                    dishSearchResults.push({
                        restaurant: restaurant,
                        dishes: dishesWithRestaurant
                    });
                }
            } catch (error) {
                console.error(`Error fetching menu for ${restaurant.name}:`, error);
            }
        }

        // Display combined results
        displayCombinedSearchResults(matchingRestaurants, dishSearchResults, searchTerm);
        
        // Auto-apply current filter if any
        const currentFilter = document.querySelector('#filter-dropdown button.active')?.dataset.filter;
        if (currentFilter && currentFilter !== 'all') {
            setTimeout(() => applyPrepTimeFilter(currentFilter), 500);
        }

    } catch (error) {
        console.error('Error searching:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #e74c3c;">Error while searching. Please try again.</p>';
    }
}

// Display combined search results (restaurants + dishes)
function displayCombinedSearchResults(matchingRestaurants, dishSearchResults, searchTerm) {
    const container = document.getElementById('restaurant-list-container');
    container.innerHTML = '';

    const hasRestaurants = matchingRestaurants.length > 0;
    const hasDishes = dishSearchResults.length > 0;

    if (!hasRestaurants && !hasDishes) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <h2 style="color: var(--text-color); margin-bottom: 15px;">😔 No results found</h2>
                <p style="color: #64748b; font-size: 1.1rem;">No restaurants or dishes matching "${searchTerm}"</p>
                <button onclick="fetchRestaurants()" style="margin-top: 20px; padding: 12px 24px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 1rem;">
                    View All Restaurants
                </button>
            </div>
        `;
        return;
    }

    // Show search summary header
    const totalDishes = dishSearchResults.reduce((sum, r) => sum + r.dishes.length, 0);
    const header = document.createElement('div');
    header.style.cssText = 'margin-bottom: 30px; text-align: center;';
    header.innerHTML = `
        <h2 style="color: var(--text-color); margin-bottom: 10px;">
            🔍 Search Results for "${searchTerm}"
        </h2>
        <p style="color: #64748b; font-size: 1rem;">
            ${hasRestaurants ? `${matchingRestaurants.length} restaurant${matchingRestaurants.length > 1 ? 's' : ''}` : ''}
            ${hasRestaurants && hasDishes ? ' • ' : ''}
            ${hasDishes ? `${totalDishes} dish${totalDishes > 1 ? 'es' : ''} in ${dishSearchResults.length} restaurant${dishSearchResults.length > 1 ? 's' : ''}` : ''}
        </p>
        <button onclick="fetchRestaurants()" style="margin-top: 15px; padding: 10px 20px; background: white; color: #2ecc71; border: 2px solid #2ecc71; border-radius: 10px; font-weight: 600; cursor: pointer;">
            ← Back to All Restaurants
        </button>
    `;
    container.appendChild(header);

    // Show matching restaurants first
    if (hasRestaurants) {
        const restaurantSection = document.createElement('div');
        restaurantSection.style.cssText = 'margin-bottom: 40px;';
        
        const sectionTitle = document.createElement('h3');
        sectionTitle.style.cssText = 'color: var(--text-color); font-size: 1.4rem; margin-bottom: 20px; padding-left: 10px; border-left: 4px solid #2ecc71;';
        sectionTitle.textContent = `🏪 Matching Restaurants (${matchingRestaurants.length})`;
        restaurantSection.appendChild(sectionTitle);

        const restaurantGrid = document.createElement('div');
        restaurantGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px; margin-bottom: 20px;';
        
        matchingRestaurants.forEach(restaurant => {
            const restaurantCard = document.createElement('div');
            restaurantCard.className = 'restaurant-card';
            const isOpen = restaurant.isOpen !== false;
            restaurantCard.style.cssText = `background: var(--card-bg); border-radius: 15px; overflow: hidden; box-shadow: 0 8px 25px var(--shadow-color); cursor: pointer; transition: transform 0.3s ease, box-shadow 0.3s ease; ${!isOpen ? 'opacity: 0.7;' : ''}`;
            
            // Highlight matching text in name
            const highlightedName = restaurant.name.replace(
                new RegExp(searchTerm, 'gi'),
                match => `<mark style="background: #ffd93d; padding: 2px 4px; border-radius: 3px; font-weight: 600;">${match}</mark>`
            );

            restaurantCard.innerHTML = `
                <div style="position: relative;">
                    ${!isOpen ? `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.75); color: white; padding: 10px 20px; border-radius: 10px; font-weight: 700; font-size: 1.1rem; z-index: 10;">🔒 CLOSED</div>` : ''}
                    <img src="${restaurant.imageUrl || 'https://placehold.co/600x400/2c3e50/ffffff?text=Restaurant'}" 
                         alt="${restaurant.name}" 
                         style="width: 100%; height: 200px; object-fit: cover; ${!isOpen ? 'filter: grayscale(80%) brightness(0.6);' : ''}">
                </div>
                <div style="padding: 20px;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                        <h3 style="color: var(--text-color); font-size: 1.3rem;">${highlightedName}</h3>
                        ${isOpen ? '<span style="color: #2ecc71; font-size: 0.8rem; font-weight: 600;">🟢 Open</span>' : '<span style="color: #e74c3c; font-size: 0.8rem; font-weight: 600;">🔴 Closed</span>'}
                    </div>
                    <p style="color: #64748b; margin-bottom: 5px;">📍 ${restaurant.address || restaurant.location || 'Location not specified'}</p>
                    <p style="color: #64748b; margin-bottom: 12px;">🍽️ ${restaurant.cuisineType}</p>
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                        <span style="color: #f39c12; font-weight: 600;">⭐ ${restaurant.rating || 'N/A'}</span>
                        <span style="color: #64748b;">•</span>
                        <span style="color: #64748b;">${restaurant.deliveryTime || '30-45'} mins</span>
                    </div>
                    <button onclick="window.location.href='menu.html?restaurantId=${restaurant.id}'" 
                            style="width: 100%; padding: 12px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 1rem; ${!isOpen ? 'opacity: 0.6; cursor: not-allowed;' : ''}"
                            ${!isOpen ? 'disabled' : ''}>
                        ${isOpen ? 'View Menu' : 'Currently Closed'}
                    </button>
                </div>
            `;

            restaurantCard.onmouseover = () => {
                restaurantCard.style.transform = 'translateY(-8px)';
                restaurantCard.style.boxShadow = '0 15px 40px rgba(46, 204, 113, 0.25)';
            };
            restaurantCard.onmouseout = () => {
                restaurantCard.style.transform = 'translateY(0)';
                restaurantCard.style.boxShadow = '0 8px 25px var(--shadow-color)';
            };

            restaurantGrid.appendChild(restaurantCard);
        });

        restaurantSection.appendChild(restaurantGrid);
        container.appendChild(restaurantSection);
    }

    // Show dishes section
    if (hasDishes) {
        const dishesSection = document.createElement('div');
        
        const sectionTitle = document.createElement('h3');
        sectionTitle.style.cssText = 'color: var(--text-color); font-size: 1.4rem; margin-bottom: 20px; padding-left: 10px; border-left: 4px solid #e74c3c;';
        sectionTitle.textContent = `🍽️ Matching Dishes (${totalDishes})`;
        dishesSection.appendChild(sectionTitle);

        // Display each restaurant with matching dishes
        dishSearchResults.forEach(result => {
            const restaurantSection = document.createElement('div');
            restaurantSection.style.cssText = 'margin-bottom: 40px; background: var(--card-bg); border-radius: 20px; padding: 25px; box-shadow: 0 10px 35px var(--shadow-color);';

            // Restaurant header
            const isOpen = result.restaurant.isOpen !== false;
            const restaurantHeader = document.createElement('div');
            restaurantHeader.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #e2e8f0;';
            restaurantHeader.innerHTML = `
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                        <h4 style="color: var(--text-color); font-size: 1.3rem; margin: 0;">${result.restaurant.name}</h4>
                        ${isOpen ? '<span style="color: #2ecc71; font-size: 0.85rem; font-weight: 600; padding: 3px 10px; background: rgba(46, 204, 113, 0.1); border-radius: 12px;">🟢 Open</span>' : '<span style="color: #e74c3c; font-size: 0.85rem; font-weight: 600; padding: 3px 10px; background: rgba(231, 76, 60, 0.1); border-radius: 12px;">🔴 Closed</span>'}
                    </div>
                    <p style="color: #64748b; font-size: 0.95rem;">${result.restaurant.cuisineType} • ${result.dishes.length} matching dish${result.dishes.length > 1 ? 'es' : ''}</p>
                </div>
                <button onclick="window.location.href='menu.html?restaurantId=${result.restaurant.id}'" 
                        style="padding: 10px 20px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; white-space: nowrap;">
                    View Full Menu →
                </button>
            `;
            restaurantSection.appendChild(restaurantHeader);

            // Dishes grid
            const dishesGrid = document.createElement('div');
            dishesGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;';

            result.dishes.forEach(dish => {
                const dishCard = document.createElement('div');
                dishCard.className = 'dish-result-card';
                dishCard.style.cssText = 'background: var(--input-bg); border-radius: 15px; padding: 15px; border: 2px solid transparent; transition: all 0.3s ease; cursor: pointer;';
                
                // Highlight matching text
                const highlightedName = dish.name.replace(
                    new RegExp(searchTerm, 'gi'),
                    match => `<mark style="background: #ffd93d; padding: 2px 4px; border-radius: 3px; font-weight: 600;">${match}</mark>`
                );

                dishCard.innerHTML = `
                    <div style="display: flex; gap: 15px; align-items: start;">
                        ${dish.imageUrl ? `<img src="${dish.imageUrl}" alt="${dish.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px;">` : ''}
                        <div style="flex: 1;">
                            <h5 style="color: var(--text-color); font-size: 1.1rem; margin-bottom: 5px;">${highlightedName}</h5>
                            <p style="color: #64748b; font-size: 0.85rem; margin-bottom: 8px; line-height: 1.4;">${dish.description || 'Delicious dish'}</p>
                            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                                <p style="color: #2ecc71; font-weight: 700; font-size: 1.1rem; margin: 0;">₹${dish.price.toFixed(2)}</p>
                                <span style="color: #64748b; font-size: 0.85rem; font-weight: 500;">⏱️ ${dish.preparationTimeMinutes || 15} mins</span>
                            </div>
                        </div>
                    </div>
                `;

                dishCard.onmouseover = () => {
                    dishCard.style.borderColor = '#2ecc71';
                    dishCard.style.transform = 'translateY(-3px)';
                    dishCard.style.boxShadow = '0 8px 25px rgba(46, 204, 113, 0.2)';
                };
                dishCard.onmouseout = () => {
                    dishCard.style.borderColor = 'transparent';
                    dishCard.style.transform = 'translateY(0)';
                    dishCard.style.boxShadow = 'none';
                };

                dishCard.onclick = () => {
                    window.location.href = `menu.html?restaurantId=${result.restaurant.id}`;
                };

                dishesGrid.appendChild(dishCard);
            });

            restaurantSection.appendChild(dishesGrid);
            dishesSection.appendChild(restaurantSection);
        });

        container.appendChild(dishesSection);
    }
}

// Old function kept for reference
async function searchDishesInAllRestaurants(searchTerm) {
    const container = document.getElementById('restaurant-list-container');
    container.innerHTML = '<p style="text-align: center; padding: 40px;">🔍 Searching for dishes...</p>';

    try {
        // Fetch all restaurants
        const restaurantsResponse = await fetch('/api/restaurants');
        const restaurants = await restaurantsResponse.json();

        // Fetch menu items for each restaurant and search
        const searchResults = [];

        for (const restaurant of restaurants) {
            try {
                const menuResponse = await fetch(`/api/menu/restaurant/${restaurant.id}`);
                const menuItems = await menuResponse.json();

                // Find matching dishes (only available ones)
                const matchingDishes = menuItems.filter(item =>
                    (item.available !== false) && // Check if available (default true if not set)
                    (item.name.toLowerCase().includes(searchTerm) ||
                    (item.description && item.description.toLowerCase().includes(searchTerm)))
                );

                if (matchingDishes.length > 0) {
                    searchResults.push({
                        restaurant: restaurant,
                        dishes: matchingDishes
                    });
                }
            } catch (error) {
                console.error(`Error fetching menu for ${restaurant.name}:`, error);
            }
        }

        // Display results
        displayDishSearchResults(searchResults, searchTerm);

    } catch (error) {
        console.error('Error searching dishes:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #e74c3c;">Error while searching. Please try again.</p>';
    }
}

// Display dish search results
function displayDishSearchResults(results, searchTerm) {
    const container = document.getElementById('restaurant-list-container');
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <h2 style="color: var(--text-color); margin-bottom: 15px;">😔 No dishes found</h2>
                <p style="color: #64748b; font-size: 1.1rem;">No restaurants have dishes matching "${searchTerm}"</p>
                <button onclick="fetchRestaurants()" style="margin-top: 20px; padding: 12px 24px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 1rem;">
                    View All Restaurants
                </button>
            </div>
        `;
        return;
    }

    // Show search header
    const header = document.createElement('div');
    header.style.cssText = 'margin-bottom: 30px; text-align: center;';
    header.innerHTML = `
        <h2 style="color: var(--text-color); margin-bottom: 10px;">
            🍽️ Found ${results.reduce((sum, r) => sum + r.dishes.length, 0)} dish${results.reduce((sum, r) => sum + r.dishes.length, 0) > 1 ? 'es' : ''} matching "${searchTerm}"
        </h2>
        <p style="color: #64748b; font-size: 1rem;">Available in ${results.length} restaurant${results.length > 1 ? 's' : ''}</p>
        <button onclick="fetchRestaurants()" style="margin-top: 15px; padding: 10px 20px; background: white; color: #2ecc71; border: 2px solid #2ecc71; border-radius: 10px; font-weight: 600; cursor: pointer;">
            ← Back to All Restaurants
        </button>
    `;
    container.appendChild(header);

    // Display each restaurant with matching dishes
    results.forEach(result => {
        const restaurantSection = document.createElement('div');
        restaurantSection.style.cssText = 'margin-bottom: 40px; background: var(--card-bg); border-radius: 20px; padding: 25px; box-shadow: 0 10px 35px var(--shadow-color);';

        // Restaurant header
        const restaurantHeader = document.createElement('div');
        restaurantHeader.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #e2e8f0;';
        restaurantHeader.innerHTML = `
            <div style="flex: 1;">
                <h3 style="color: var(--text-color); font-size: 1.5rem; margin-bottom: 5px;">${result.restaurant.name}</h3>
                <p style="color: #64748b; font-size: 0.95rem;">${result.restaurant.cuisineType} • ${result.dishes.length} matching dish${result.dishes.length > 1 ? 'es' : ''}</p>
            </div>
            <button onclick="window.location.href='menu.html?restaurantId=${result.restaurant.id}'" 
                    style="padding: 10px 20px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; white-space: nowrap;">
                View Full Menu →
            </button>
        `;
        restaurantSection.appendChild(restaurantHeader);

        // Dishes grid
        const dishesGrid = document.createElement('div');
        dishesGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;';

        result.dishes.forEach(dish => {
            const dishCard = document.createElement('div');
            dishCard.className = 'dish-result-card';
            dishCard.style.cssText = 'background: var(--input-bg); border-radius: 15px; padding: 15px; border: 2px solid transparent; transition: all 0.3s ease; cursor: pointer;';
            
            // Highlight matching text
            const highlightedName = dish.name.replace(
                new RegExp(searchTerm, 'gi'),
                match => `<mark style="background: #ffd93d; padding: 2px 4px; border-radius: 3px; font-weight: 600;">${match}</mark>`
            );

            dishCard.innerHTML = `
                <div style="display: flex; gap: 15px; align-items: start;">
                    ${dish.imageUrl ? `<img src="${dish.imageUrl}" alt="${dish.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px;">` : ''}
                    <div style="flex: 1;">
                        <h4 style="color: var(--text-color); font-size: 1.1rem; margin-bottom: 5px;">${highlightedName}</h4>
                        <p style="color: #64748b; font-size: 0.85rem; margin-bottom: 8px; line-height: 1.4;">${dish.description || 'Delicious dish'}</p>
                        <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                            <p style="color: #2ecc71; font-weight: 700; font-size: 1.1rem; margin: 0;">₹${dish.price.toFixed(2)}</p>
                            <span style="color: #64748b; font-size: 0.85rem; font-weight: 500;">⏱️ ${dish.preparationTimeMinutes || 15} mins</span>
                        </div>
                    </div>
                </div>
            `;

            // Hover effect
            dishCard.onmouseover = () => {
                dishCard.style.borderColor = '#2ecc71';
                dishCard.style.transform = 'translateY(-3px)';
                dishCard.style.boxShadow = '0 8px 25px rgba(46, 204, 113, 0.2)';
            };
            dishCard.onmouseout = () => {
                dishCard.style.borderColor = 'transparent';
                dishCard.style.transform = 'translateY(0)';
                dishCard.style.boxShadow = 'none';
            };

            // Click to go to restaurant menu
            dishCard.onclick = () => {
                window.location.href = `menu.html?restaurantId=${result.restaurant.id}`;
            };

            dishesGrid.appendChild(dishCard);
        });

        restaurantSection.appendChild(dishesGrid);
        container.appendChild(restaurantSection);
    });
}

// ===============================================
// === VOICE SEARCH FOR HOME PAGE ===
// ===============================================
let currentSortMode = null;

function setupVoiceSearchHome() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceSearchBtn = document.getElementById('voice-search-btn-home');
    const searchBar = document.getElementById('search-bar');

    if (!voiceSearchBtn || !searchBar || !SpeechRecognition) {
        if (voiceSearchBtn) voiceSearchBtn.style.display = 'none';
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    voiceSearchBtn.addEventListener('click', () => {
        try {
            recognition.start();
            voiceSearchBtn.classList.add('recording');
            searchBar.placeholder = 'Listening...';
            
            // Voice instruction for accessibility
            speakText('Listening. You can search for dishes or sort results. For example, say biryani, or say sort by price, or say fast delivery first');
        } catch(e) {
            console.error("Voice recognition error:", e);
        }
    });

    recognition.onresult = async (event) => {
        const speechResult = event.results[0][0].transcript.toLowerCase();
        
        // Check for sorting/filtering voice commands FIRST
        if (handleVoiceSortCommand(speechResult)) {
            // Voice announcement already handled in the function
            if (typeof Toastify !== 'undefined') {
                Toastify({
                    text: '✅ Voice command executed',
                    duration: 2000,
                    gravity: 'top',
                    position: 'right',
                    style: { background: 'linear-gradient(to right, #00b09b, #96c93d)' }
                }).showToast();
            }
            return; // Sorting/filtering handled, don't search
        }
        
        // Regular search only if not a command
        searchBar.value = speechResult;
        await searchRestaurantsAndDishes(speechResult);
        
        // Voice response after search completes
        setTimeout(() => {
            announceSearchResults(speechResult);
        }, 1000);
    };

    recognition.onend = () => {
        voiceSearchBtn.classList.remove('recording');
        searchBar.placeholder = 'Search for restaurants or dishes...';
    };

    recognition.onerror = (event) => {
        console.error("Voice search error:", event.error);
        let errorMsg = "Sorry, I didn't catch that. Please try again.";
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            errorMsg = "Please allow microphone access to use voice search.";
        }
        
        if (typeof Toastify !== 'undefined') {
            Toastify({ 
                text: errorMsg, 
                duration: 3000, 
                gravity: "top", 
                position: "right",
                style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
            }).showToast();
        }
    };
}

// ===============================================
// === VOICE RESPONSE FOR SEARCH RESULTS ===
// ===============================================
function announceSearchResults(searchTerm) {
    const container = document.getElementById('restaurant-list-container');
    if (!container) return;
    
    // Count visible results
    const visibleCards = container.querySelectorAll('.restaurant-card:not([style*="display: none"]), .dish-result-card:not([style*="display: none"])');
    const restaurantCards = container.querySelectorAll('.restaurant-card:not([style*="display: none"])');
    const dishCards = container.querySelectorAll('.dish-result-card:not([style*="display: none"])');
    
    let message = '';
    
    if (visibleCards.length === 0) {
        message = `Sorry, no results found for ${searchTerm}. Please try a different search.`;
        speakText(message);
    } else {
        // Announce count first
        if (dishCards.length > 0 && restaurantCards.length > 0) {
            message = `Found ${restaurantCards.length} restaurant${restaurantCards.length > 1 ? 's' : ''} and ${dishCards.length} dish${dishCards.length > 1 ? 'es' : ''} matching ${searchTerm}.`;
        } else if (dishCards.length > 0) {
            message = `Found ${dishCards.length} dish${dishCards.length > 1 ? 'es' : ''} matching ${searchTerm}.`;
        } else if (restaurantCards.length > 0) {
            message = `Found ${restaurantCards.length} restaurant${restaurantCards.length > 1 ? 's' : ''} matching ${searchTerm}.`;
        }
        
        speakText(message);
        
        // Announce detailed content after 2 seconds
        setTimeout(() => {
            announceDetailedResults(restaurantCards, dishCards);
        }, 2000);
    }
    
    // Show toast notification
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: '🔍 ' + message,
            duration: 4000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    }
}

// Announce detailed results with all information
function announceDetailedResults(restaurantCards, dishCards) {
    let detailMessage = '';
    
    // Announce restaurants with details
    if (restaurantCards.length > 0) {
        detailMessage = 'Restaurant details. ';
        
        restaurantCards.forEach((card, index) => {
            if (index < 3) { // Announce first 3 restaurants
                const name = card.querySelector('h3')?.textContent || 'Unknown';
                const cuisine = card.querySelector('p')?.textContent || '';
                const rating = card.querySelector('[style*="color: #f39c12"]')?.textContent.replace('⭐', '').trim() || 'No rating';
                const time = card.querySelector('[style*="color: #64748b"]')?.textContent.replace('•', '').trim() || 'No time';
                const status = card.querySelector('[style*="color: #2ecc71"]') ? 'Open now' : 'Closed';
                
                detailMessage += `${index + 1}. ${name}. ${cuisine}. Rating ${rating}. Delivery time ${time}. Status ${status}. `;
            }
        });
        
        if (restaurantCards.length > 3) {
            detailMessage += `And ${restaurantCards.length - 3} more restaurants. `;
        }
    }
    
    // Announce dishes with details
    if (dishCards.length > 0) {
        detailMessage += 'Dish details. ';
        
        dishCards.forEach((card, index) => {
            if (index < 5) { // Announce first 5 dishes
                const name = card.querySelector('h4, h5')?.textContent || 'Unknown dish';
                const restaurant = card.closest('.restaurant-section')?.querySelector('h4')?.textContent || 
                                 card.querySelector('.restaurant-name')?.textContent || 'Unknown restaurant';
                const price = card.querySelector('[style*="₹"], .price')?.textContent.replace('₹', '').trim() || 'Price not available';
                const time = card.querySelector('[style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || 'Time not specified';
                
                detailMessage += `${index + 1}. ${name} from ${restaurant}. Price rupees ${price}. Preparation time ${time} minutes. `;
            }
        });
        
        if (dishCards.length > 5) {
            detailMessage += `And ${dishCards.length - 5} more dishes. `;
        }
    }
    
    speakText(detailMessage);
}

// ===============================================
// === SORTING FUNCTIONALITY ===
// ===============================================
function setupSortingControls() {
    const sortToggle = document.getElementById('sort-toggle');
    const sortDropdown = document.getElementById('sort-dropdown');
    
    if (!sortToggle || !sortDropdown) return;
    
    // Toggle dropdown
    sortToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasActive = sortDropdown.classList.contains('active');
        sortDropdown.classList.toggle('active');
        
        // Update ARIA
        sortToggle.setAttribute('aria-expanded', !wasActive);
        
        // Voice announcement for accessibility
        if (!wasActive) {
            speakText('Sort menu opened. Select price, rating, or delivery time. You can also use voice commands like sort by price or fast delivery first');
        } else {
            speakText('Sort menu closed');
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        sortDropdown.classList.remove('active');
        sortToggle.setAttribute('aria-expanded', 'false');
    });
    
    // Sort button handlers
    sortDropdown.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const sortMode = btn.dataset.sort;
            
            // Update active state
            sortDropdown.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Apply sorting
            applySorting(sortMode);
            
            // Close dropdown
            sortDropdown.classList.remove('active');
            
            // Voice announcement
            announceSorting(sortMode);
        });
    });
}

function applySorting(sortMode) {
    currentSortMode = sortMode;
    const container = document.getElementById('restaurant-list-container');
    if (!container) return;
    
    const cards = Array.from(container.querySelectorAll('.restaurant-card, .dish-result-card'));
    
    if (cards.length === 0) {
        const msg = 'Please search for dishes or restaurants first to sort results!';
        speakText(msg);
        if (typeof Toastify !== 'undefined') {
            Toastify({
                text: '⚠️ ' + msg,
                duration: 4000,
                gravity: 'top',
                position: 'right',
                style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
            }).showToast();
        }
        return;
    }
    
    // Sort cards based on mode
    cards.sort((a, b) => {
        let aValue, bValue;
        
        switch(sortMode) {
            case 'price-low':
                aValue = parseFloat(a.querySelector('.price, [style*="₹"], [style*="color: #2ecc71"]')?.textContent.replace(/[^0-9.]/g, '') || '999');
                bValue = parseFloat(b.querySelector('.price, [style*="₹"], [style*="color: #2ecc71"]')?.textContent.replace(/[^0-9.]/g, '') || '999');
                return aValue - bValue;
                
            case 'price-high':
                aValue = parseFloat(a.querySelector('.price, [style*="₹"], [style*="color: #2ecc71"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                bValue = parseFloat(b.querySelector('.price, [style*="₹"], [style*="color: #2ecc71"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                return bValue - aValue;
                
            case 'rating-low':
                aValue = parseFloat(a.querySelector('[style*="color: #f39c12"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                bValue = parseFloat(b.querySelector('[style*="color: #f39c12"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                return aValue - bValue;
                
            case 'rating-high':
                aValue = parseFloat(a.querySelector('[style*="color: #f39c12"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                bValue = parseFloat(b.querySelector('[style*="color: #f39c12"]')?.textContent.replace(/[^0-9.]/g, '') || '0');
                return bValue - aValue;
                
            case 'time-low':
                aValue = parseInt(a.querySelector('[style*="color: #64748b"]')?.textContent.match(/\d+/)?.[0] || '999');
                bValue = parseInt(b.querySelector('[style*="color: #64748b"]')?.textContent.match(/\d+/)?.[0] || '999');
                return aValue - bValue;
                
            case 'time-high':
                aValue = parseInt(a.querySelector('[style*="color: #64748b"]')?.textContent.match(/\d+/)?.[0] || '0');
                bValue = parseInt(b.querySelector('[style*="color: #64748b"]')?.textContent.match(/\d+/)?.[0] || '0');
                return bValue - aValue;
                
            case 'prep-time-low':
                // Get preparation time from data attribute or text
                aValue = parseInt(a.dataset.prepTime || a.querySelector('.prep-time, [style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || '999');
                bValue = parseInt(b.dataset.prepTime || b.querySelector('.prep-time, [style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || '999');
                return aValue - bValue;
                
            case 'prep-time-high':
                aValue = parseInt(a.dataset.prepTime || a.querySelector('.prep-time, [style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || '0');
                bValue = parseInt(b.dataset.prepTime || b.querySelector('.prep-time, [style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || '0');
                return bValue - aValue;
                
            default:
                return 0;
        }
    });
    
    // Re-append sorted cards
    const parentContainers = {};
    cards.forEach(card => {
        const parent = card.parentElement;
        if (!parentContainers[parent.id]) {
            parentContainers[parent.id] = parent;
        }
    });
    
    cards.forEach(card => {
        const parent = card.parentElement;
        parent.appendChild(card);
    });
    
    // Show toast notification
    if (typeof Toastify !== 'undefined') {
        const sortNames = {
            'price-low': 'Price: Low to High',
            'price-high': 'Price: High to Low',
            'rating-low': 'Rating: Low to High',
            'rating-high': 'Rating: High to Low',
            'time-low': 'Time: Fast First',
            'time-high': 'Time: Slow First',
            'prep-time-low': 'Preparation: Quick First',
            'prep-time-high': 'Preparation: Slow First'
        };
        
        Toastify({
            text: '✓ Sorted by ' + sortNames[sortMode],
            duration: 2000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    }
}

function announceSorting(sortMode) {
    const messages = {
        'price-low': 'Sorted by price from low to high',
        'price-high': 'Sorted by price from high to low',
        'rating-low': 'Sorted by rating from low to high',
        'rating-high': 'Sorted by rating from high to low',
        'time-low': 'Sorted by delivery time, fastest first',
        'time-high': 'Sorted by delivery time, slowest first',
        'prep-time-low': 'Sorted by preparation time, quickest dishes first',
        'prep-time-high': 'Sorted by preparation time, slowest dishes first'
    };
    
    speakText(messages[sortMode] || 'Sorting applied');
}

// ===============================================
// === FILTER CONTROLS (PREPARATION TIME) ===
// ===============================================
function setupFilterControls() {
    const filterToggle = document.getElementById('filter-toggle');
    const filterDropdown = document.getElementById('filter-dropdown');
    
    if (!filterToggle || !filterDropdown) return;
    
    // Toggle dropdown
    filterToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasActive = filterDropdown.classList.contains('active');
        filterDropdown.classList.toggle('active');
        
        // Update ARIA
        filterToggle.setAttribute('aria-expanded', !wasActive);
        
        // Voice announcement
        if (!wasActive) {
            speakText('Filter menu opened. Filter dishes by preparation time. Quick dishes under 15 minutes, medium 15 to 30 minutes, or slow over 30 minutes');
        } else {
            speakText('Filter menu closed');
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.filter-controls')) {
            filterDropdown.classList.remove('active');
            filterToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Filter button handlers
    filterDropdown.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const filterMode = btn.dataset.filter;
            
            // Update active state
            filterDropdown.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Apply filtering
            applyPrepTimeFilter(filterMode);
            
            // Close dropdown
            filterDropdown.classList.remove('active');
            filterToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function applyPrepTimeFilter(filterMode) {
    const container = document.getElementById('restaurant-list-container');
    if (!container) return;
    
    const dishCards = container.querySelectorAll('.dish-result-card');
    let visibleCount = 0;
    
    dishCards.forEach(card => {
        const prepTimeText = card.querySelector('.prep-time, [style*="⏱️"]')?.textContent;
        const prepTime = parseInt(prepTimeText?.match(/\d+/)?.[0] || card.dataset.prepTime || '15');
        
        let shouldShow = true;
        
        switch(filterMode) {
            case 'quick':
                shouldShow = prepTime < 15;
                break;
            case 'medium':
                shouldShow = prepTime >= 15 && prepTime <= 30;
                break;
            case 'slow':
                shouldShow = prepTime > 30;
                break;
            case 'all':
            default:
                shouldShow = true;
                break;
        }
        
        if (shouldShow) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Voice announcement
    const filterNames = {
        'all': 'Showing all dishes',
        'quick': `Showing quick dishes under 15 minutes. ${visibleCount} dish${visibleCount !== 1 ? 'es' : ''} found`,
        'medium': `Showing medium speed dishes 15 to 30 minutes. ${visibleCount} dish${visibleCount !== 1 ? 'es' : ''} found`,
        'slow': `Showing slow dishes over 30 minutes. ${visibleCount} dish${visibleCount !== 1 ? 'es' : ''} found`
    };
    
    speakText(filterNames[filterMode] || 'Filter applied');
    
    // Show toast
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: '✓ ' + filterNames[filterMode],
            duration: 2000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #2ecc71, #27ae60)' }
        }).showToast();
    }
}

// ===============================================
// === VOICE SORT COMMAND HANDLER ===
// ===============================================
function handleVoiceSortCommand(command) {
    // Check for "read all" command
    if (command.includes('read all') || command.includes('read everything') || command.includes('tell me everything')) {
        readAllContent();
        return true;
    }
    
    // Check for filter commands
    if (command.includes('quick dishes') || command.includes('fast dishes') || command.includes('filter quick') || 
        command.includes('fast cooking') || command.includes('quick food')) {
        applyPrepTimeFilter('quick');
        updateFilterUI('quick');
        speakText('Filtering to quick dishes under 15 minutes');
        return true;
    }
    if (command.includes('medium dishes') || command.includes('filter medium') || command.includes('moderate time')) {
        applyPrepTimeFilter('medium');
        updateFilterUI('medium');
        speakText('Filtering to medium dishes, 15 to 30 minutes');
        return true;
    }
    if (command.includes('slow dishes') || command.includes('filter slow') || command.includes('long preparation')) {
        applyPrepTimeFilter('slow');
        updateFilterUI('slow');
        speakText('Filtering to slow dishes over 30 minutes');
        return true;
    }
    if (command.includes('show all dishes') || command.includes('remove filter') || command.includes('clear filter') || command.includes('all dishes')) {
        applyPrepTimeFilter('all');
        updateFilterUI('all');
        speakText('Showing all dishes');
        return true;
    }
    
    const sortPatterns = {
        'price-low': ['cheap first', 'low price', 'price low', 'cheap to expensive', 'sort by price low', 'cheapest first', 'lowest price'],
        'price-high': ['expensive first', 'high price', 'price high', 'expensive to cheap', 'sort by price high', 'highest price'],
        'rating-low': ['low rating', 'rating low', 'worst rated', 'poor rating first', 'sort by rating low'],
        'rating-high': ['high rating', 'rating high', 'best rated', 'top rated', 'sort by rating', 'best rating first', 'highest rating'],
        'time-low': ['fast delivery', 'quick delivery', 'fastest first', 'sort by time', 'sort by delivery time', 'quick first', 'fast first'],
        'time-high': ['slow delivery', 'slowest first', 'long delivery'],
        'prep-time-low': ['quick preparation', 'fast preparation', 'quick cooking', 'sort by preparation time', 'fastest preparation'],
        'prep-time-high': ['slow preparation', 'long preparation', 'slow cooking']
    };
    
    // Check each pattern
    for (const [sortMode, patterns] of Object.entries(sortPatterns)) {
        for (const pattern of patterns) {
            if (command.includes(pattern)) {
                // Apply sorting
                applySorting(sortMode);
                
                // Update dropdown UI
                const sortDropdown = document.getElementById('sort-dropdown');
                if (sortDropdown) {
                    sortDropdown.querySelectorAll('button').forEach(btn => {
                        btn.classList.remove('active');
                        if (btn.dataset.sort === sortMode) {
                            btn.classList.add('active');
                        }
                    });
                }
                
                // Voice confirmation with specific message
                let confirmMsg = '';
                switch(sortMode) {
                    case 'price-low': confirmMsg = 'Sorting by price, cheapest first'; break;
                    case 'price-high': confirmMsg = 'Sorting by price, expensive first'; break;
                    case 'rating-high': confirmMsg = 'Sorting by rating, best rated first'; break;
                    case 'rating-low': confirmMsg = 'Sorting by rating, lowest first'; break;
                    case 'time-low': confirmMsg = 'Sorting by delivery time, fastest first'; break;
                    case 'time-high': confirmMsg = 'Sorting by delivery time, slowest first'; break;
                    case 'prep-time-low': confirmMsg = 'Sorting by preparation time, quickest first'; break;
                    case 'prep-time-high': confirmMsg = 'Sorting by preparation time, slowest first'; break;
                }
                speakText(confirmMsg);
                
                return true; // Command handled
            }
        }
    }
    
    return false; // Not a sort command
}

// Read all visible content on the page
function readAllContent() {
    const container = document.getElementById('restaurant-list-container');
    if (!container) return;
    
    const restaurantCards = container.querySelectorAll('.restaurant-card:not([style*="display: none"])');
    const dishCards = container.querySelectorAll('.dish-result-card:not([style*="display: none"])');
    
    let fullMessage = 'Reading all content on the page. ';
    
    // Read all restaurants
    if (restaurantCards.length > 0) {
        fullMessage += `There are ${restaurantCards.length} restaurants. `;
        
        restaurantCards.forEach((card, index) => {
            const name = card.querySelector('h3')?.textContent || 'Unknown';
            const cuisine = card.querySelector('p')?.textContent || '';
            const rating = card.querySelector('[style*="color: #f39c12"]')?.textContent.replace('⭐', '').trim() || 'No rating';
            const time = card.querySelector('[style*="color: #64748b"]')?.textContent.replace('•', '').trim() || 'No time';
            const status = card.querySelector('[style*="color: #2ecc71"]') ? 'Open now' : 'Closed';
            
            fullMessage += `Restaurant ${index + 1}. ${name}. ${cuisine}. Rating ${rating}. Delivery time ${time}. Status ${status}. `;
        });
    }
    
    // Read all dishes
    if (dishCards.length > 0) {
        fullMessage += `There are ${dishCards.length} dishes. `;
        
        dishCards.forEach((card, index) => {
            const name = card.querySelector('h4, h5')?.textContent || 'Unknown dish';
            const restaurant = card.closest('.restaurant-section')?.querySelector('h4')?.textContent || 
                             card.querySelector('.restaurant-name')?.textContent || 'Unknown restaurant';
            const price = card.querySelector('[style*="₹"], .price')?.textContent.replace('₹', '').trim() || 'Price not available';
            const time = card.querySelector('[style*="⏱️"]')?.textContent.match(/\d+/)?.[0] || 'Time not specified';
            const description = card.querySelector('.result-description, p')?.textContent || '';
            
            fullMessage += `Dish ${index + 1}. ${name} from ${restaurant}. ${description}. Price rupees ${price}. Preparation time ${time} minutes. `;
        });
    }
    
    if (restaurantCards.length === 0 && dishCards.length === 0) {
        fullMessage = 'No results to read. Please search for restaurants or dishes first.';
    }
    
    speakText(fullMessage);
    
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: '📖 Reading all content...',
            duration: 3000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    }
}

// ===============================================
// === KEYBOARD SHORTCUTS FOR ACCESSIBILITY ===
// ===============================================
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Alt + V: Activate voice search
        if (e.altKey && e.key.toLowerCase() === 'v') {
            e.preventDefault();
            const voiceBtn = document.getElementById('voice-search-btn-home');
            if (voiceBtn) {
                voiceBtn.click();
                speakText('Voice search activated');
            }
        }
        
        // Alt + S: Open sort menu
        if (e.altKey && e.key.toLowerCase() === 's') {
            e.preventDefault();
            const sortBtn = document.getElementById('sort-toggle');
            if (sortBtn) {
                sortBtn.click();
            }
        }
        
        // Alt + R: Read all content
        if (e.altKey && e.key.toLowerCase() === 'r') {
            e.preventDefault();
            readAllContent();
        }
        
        // Alt + F: Open filter menu
        if (e.altKey && e.key.toLowerCase() === 'f') {
            e.preventDefault();
            const filterBtn = document.getElementById('filter-toggle');
            if (filterBtn) {
                filterBtn.click();
            }
        }
        
        // Alt + H: Announce help
        if (e.altKey && e.key.toLowerCase() === 'h') {
            e.preventDefault();
            announceHelp();
        }
        
        // Escape: Stop speech
        if (e.key === 'Escape') {
            window.speechSynthesis.cancel();
            if (typeof Toastify !== 'undefined') {
                Toastify({
                    text: '🔇 Speech stopped',
                    duration: 2000,
                    gravity: 'top',
                    position: 'right',
                    style: { background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }
                }).showToast();
            }
        }
    });
}

function announcePageLoad() {
    // Announce page info for screen readers
    setTimeout(() => {
        speakText('Welcome to StarkBites. Restaurant discovery page loaded. Press Alt plus V for voice search, Alt plus S for sorting, or Alt plus H for help');
    }, 1500);
}

function updateFilterUI(filterMode) {
    const filterDropdown = document.getElementById('filter-dropdown');
    if (filterDropdown) {
        filterDropdown.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filterMode) {
                btn.classList.add('active');
            }
        });
    }
}

function announceHelp() {
    const helpText = `Voice commands available. 
    For search: Say dish names like biryani, pizza, or dosa. 
    For sorting: Say cheap first for low price, expensive first for high price, 
    best rated for high rating, fast delivery for quick delivery, or quick preparation for fast cooking dishes. 
    For filtering: Say quick dishes for under 15 minutes, medium dishes for 15 to 30 minutes, or slow dishes for over 30 minutes.
    Say show all dishes to remove filter.
    To read all content: Say read all or read everything.
    Keyboard shortcuts: Alt plus V for voice search, Alt plus S for sort menu, Alt plus F for filter menu,
    Alt plus R to read all content, Alt plus H for this help, and Escape to stop speech.`;
    
    speakText(helpText);
    
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: '🎤 Voice Commands Help Playing...',
            duration: 5000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    }
}

// ===============================================
// === TEXT-TO-SPEECH HELPER ===
// ===============================================
function speakText(text) {
    if (!text || !window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    utterance.pitch = 1.0;
    utterance.volume = 0.9;
    utterance.lang = 'en-IN';
    
    window.speechSynthesis.speak(utterance);
}