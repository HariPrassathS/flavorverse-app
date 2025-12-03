document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { throw new Error(text || 'Login failed') });
        }
        return response.json();
    })
    .then(user => {
        // Save to BOTH localStorage and sessionStorage
        localStorage.setItem('username', user.username);
        localStorage.setItem('userRole', user.role);
        localStorage.setItem('userId', user.id);
        sessionStorage.setItem('username', user.username);
        sessionStorage.setItem('userId', user.id);
        sessionStorage.setItem('loggedInUser', JSON.stringify(user));
        
        // Login successful! Show green toast.
        Toastify({
            text: "Login Successful! Welcome back.",
            duration: 2000,
            gravity: "top", position: "right",
            style: { background: "linear-gradient(to right, #00b09b, #96c93d)" },
            stopOnFocus: true,
            callback: function() { 
                // Check if there's a redirect parameter
                const urlParams = new URLSearchParams(window.location.search);
                const redirect = urlParams.get('redirect');
                
                if (redirect) {
                    // Go to the page user was trying to view
                    window.location.href = redirect;
                } else {
                    // Go back to the page they came from (referrer)
                    const referrer = sessionStorage.getItem('previousPage') || 'index.html';
                    window.location.href = referrer;
                }
            } 
        }).showToast();
    })
    .catch(error => {
        console.error('Login error:', error);
        // Error toast (ithu appadiye irukatum)
        Toastify({
            text: error.message, 
            duration: 3000,
            gravity: "top", position: "right",
            style: { 
                background: "linear-gradient(to right, #ff5f6d, #ffc371)" 
            }
        }).showToast();
    });
});