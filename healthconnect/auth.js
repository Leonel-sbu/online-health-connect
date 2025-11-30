// Authentication functionality
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.container');
    const registerBtn = document.querySelector('.register-btn');
    const loginBtn = document.querySelector('.login-btn');
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const logoutBtn = document.getElementById('logout-btn');

    // Toggle between login and registration forms
    registerBtn.addEventListener('click', () => {
        container.classList.add('active');  
    });

    loginBtn.addEventListener('click', () => {
        container.classList.remove('active');
    });

    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = loginForm.querySelector('input[type="text"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        
        // Simple validation
        if (username && password) {
            // In a real app, you would send this to a server for authentication
            console.log('Login attempt with:', { username, password });
            
            // For demo purposes, we'll just show the app
            authContainer.style.display = 'none';
            appContainer.style.display = 'block';
            
            // Reset form
            loginForm.reset();
        } else {
            alert('Please fill in all fields');
        }
    });

    // Handle registration form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = registerForm.querySelector('input[type="text"]').value;
        const phone = registerForm.querySelector('input[type="number"]').value;
        const password = registerForm.querySelector('input[type="password"]').value;
        
        // Simple validation
        if (username && phone && password) {
            // In a real app, you would send this to a server for registration
            console.log('Registration attempt with:', { username, phone, password });
            
            // For demo purposes, we'll just show the app
            authContainer.style.display = 'none';
            appContainer.style.display = 'block';
            
            // Reset form
            registerForm.reset();
        } else {
            alert('Please fill in all fields');
        }
    });

    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            appContainer.style.display = 'none';
            authContainer.style.display = 'block';
            container.classList.remove('active');
        });
    }
});