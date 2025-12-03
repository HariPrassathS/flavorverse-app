// Clear any old session data when landing on login page
sessionStorage.removeItem('loggedInUser');
sessionStorage.removeItem('deliveryPartner');

document.getElementById('delivery-login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    
    console.log('Logging in delivery partner:', username);

    // Fetch delivery partner by username from backend
    fetch(`/api/delivery-partners/username/${username}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Delivery partner not found or invalid username');
            }
            return response.json();
        })
        .then(partner => {
            console.log('Partner found:', partner);
            
            // Create user object from partner data
            const user = {
                id: partner.user.id,
                username: partner.user.username,
                fullName: partner.user.fullName,
                role: partner.user.role,
                email: partner.user.email
            };
            
            // Store both user and partner data
            sessionStorage.setItem('loggedInUser', JSON.stringify(user));
            sessionStorage.setItem('deliveryPartner', JSON.stringify(partner));
            
            console.log('Login successful - User stored:', user);
            
            // Show success toast
            Toastify({
                text: `Welcome ${partner.user.fullName}! Redirecting...`,
                duration: 1000,
                gravity: "top",
                position: "right",
                style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
            }).showToast();
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.replace('/delivery_dashboard.html');
            }, 1000);
        })
        .catch(error => {
            console.error('Login error:', error);
            Toastify({
                text: "Invalid username! Please check and try again.",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
            }).showToast();
        });
});