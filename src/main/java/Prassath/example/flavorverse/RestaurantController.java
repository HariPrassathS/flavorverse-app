package Prassath.example.flavorverse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    @Autowired
    private RestaurantRepository restaurantRepository;

    /**
     * For Super Admin: Adds a new restaurant to the platform.
     */
    @PostMapping("/add")
    @SuppressWarnings("null")
    public ResponseEntity<Restaurant> addRestaurant(@RequestBody Restaurant restaurant) {
        try {
            // Set default values if not provided
            if (restaurant.getLatitude() == 0) {
                restaurant.setLatitude(0);
            }
            if (restaurant.getLongitude() == 0) {
                restaurant.setLongitude(0);
            }
            Restaurant savedRestaurant = restaurantRepository.save(restaurant);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedRestaurant);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    /**
     * For Customers: Gets a list of all available restaurants for the homepage.
     */
    @GetMapping
    public ResponseEntity<List<Restaurant>> getAllRestaurants() {
        List<Restaurant> restaurants = restaurantRepository.findAll();
        return ResponseEntity.ok(restaurants);
    }

    /**
     * For the Menu Page: Gets the details of a single restaurant by its ID.
     */
    @GetMapping("/{id}")
    @SuppressWarnings("null")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable Long id) {
        Optional<Restaurant> restaurant = restaurantRepository.findById(id);
        return restaurant.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    
    /**
     * For Customers: Searches for restaurants by name.
     */
    @GetMapping("/search")
    public ResponseEntity<List<Restaurant>> searchRestaurants(@RequestParam String name) {
        List<Restaurant> restaurants = restaurantRepository.findByNameContainingIgnoreCase(name);
        return ResponseEntity.ok(restaurants);
    }

    /**
     * For Super Admin: Updates an existing restaurant's details.
     */
    @PutMapping("/update/{id}")
    @SuppressWarnings("null")
    public ResponseEntity<Restaurant> updateRestaurant(@PathVariable Long id, @RequestBody Restaurant restaurantDetails) {
        try {
            return restaurantRepository.findById(id)
                .map(restaurant -> {
                    // Update all provided fields
                    if (restaurantDetails.getName() != null && !restaurantDetails.getName().isEmpty()) {
                        restaurant.setName(restaurantDetails.getName());
                    }
                    if (restaurantDetails.getAddress() != null && !restaurantDetails.getAddress().isEmpty()) {
                        restaurant.setAddress(restaurantDetails.getAddress());
                    }
                    if (restaurantDetails.getCuisineType() != null && !restaurantDetails.getCuisineType().isEmpty()) {
                        restaurant.setCuisineType(restaurantDetails.getCuisineType());
                    }
                    // Allow imageUrl to be updated even if empty (to clear it)
                    restaurant.setImageUrl(restaurantDetails.getImageUrl());
                    
                    // Update isOpen status - always apply the value from request
                    restaurant.setOpen(restaurantDetails.isOpen());
                    
                    // Update latitude and longitude if provided (allow 0 values)
                    restaurant.setLatitude(restaurantDetails.getLatitude());
                    restaurant.setLongitude(restaurantDetails.getLongitude());
                    
                    Restaurant updatedRestaurant = restaurantRepository.save(restaurant);
                    return ResponseEntity.ok(updatedRestaurant);
                }).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    /**
     * For Super Admin: Deletes a restaurant from the platform.
     */
    @DeleteMapping("/delete/{id}")
    @SuppressWarnings("null")
    public ResponseEntity<?> deleteRestaurant(@PathVariable Long id) {
        return restaurantRepository.findById(id)
            .map(restaurant -> {
                restaurantRepository.delete(restaurant);
                return ResponseEntity.ok().build();
            }).orElse(ResponseEntity.notFound().build());
    }
}