document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/reviews/all')
        .then(response => {
            if (!response.ok) return Promise.reject('Failed to load reviews');
            return response.json().then(data => Array.isArray(data) ? data : Promise.reject('Invalid reviews data'));
        })
        .then(reviews => displayReviews(reviews))
        .catch(error => {
            console.error("Error fetching reviews:", error);
            document.getElementById('reviews-container').innerHTML = "<p>Could not load reviews.</p>";
        });
});

function displayReviews(reviews) {
    const container = document.getElementById('reviews-container');
    container.innerHTML = '';

    if (!Array.isArray(reviews) || reviews.length === 0) {
        container.innerHTML = "<p>No reviews have been submitted yet.</p>";
        return;
    }

    const gridContainer = document.createElement('div');
    gridContainer.className = 'grid-container';

    reviews.forEach(review => {
        const reviewDate = new Date(review.datePosted).toLocaleDateString('en-IN');
        const card = document.createElement('div');
        card.className = 'review-card';
        
        card.innerHTML = `
            <div class="review-header">
                <h3>${review.restaurant.name}</h3>
                <div class="rating">${'⭐'.repeat(review.rating)}</div>
            </div>
            <div class="review-body">
                <p class="customer"><strong>Customer:</strong> ${review.user.username}</p>
                <p class="comment">${review.comment}</p>
            </div>
            <div class="review-footer">
                <span class="date">${reviewDate}</span>
            </div>
        `;
        gridContainer.appendChild(card);
    });

    container.appendChild(gridContainer);
}

function logout() {
    sessionStorage.clear();
    window.location.href = '/';
}