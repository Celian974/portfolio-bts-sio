document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const formInputs = loginForm.querySelectorAll('input');
    const flashMessage = document.querySelector('.flash-message');

    if (loginForm && formInputs && flashMessage) {   
        formInputs.forEach(function(input) {
            input.addEventListener('input', function() {
                flashMessage.classList.add('hidden');
            });
        });
    }
    
    const passwordInput = document.getElementById('password-input');
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    
    if (passwordInput && togglePasswordBtn) {   
        togglePasswordBtn.addEventListener('click', function() {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                togglePasswordBtn.classList.remove('fa-eye');
                togglePasswordBtn.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                togglePasswordBtn.classList.remove('fa-eye-slash');
                togglePasswordBtn.classList.add('fa-eye');
            }
        });
    }
});