/**
 * Itqan E-Learning Platform
 * Authentication: Login, Register, Password Toggle
 */

window.Itqan = window.Itqan || {};

Itqan.auth = {
    togglePassword: function(inputId, btn) {
        var input = document.getElementById(inputId);
        var icon = btn.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.replace('fa-eye-slash', 'fa-eye');
        }
    },

    handleRegister: function(e) {
        e.preventDefault();
        var v = Itqan.validation;
        var valid = true;

        var name = document.getElementById('regName');
        var email = document.getElementById('regEmail');
        var pw = document.getElementById('regPassword');
        var confirm = document.getElementById('regConfirmPassword');
        var terms = document.getElementById('regTerms');

        if (name.value.trim().length < 2) { v.showError(name, document.getElementById('regNameError')); valid = false; }
        else v.showSuccess(name, document.getElementById('regNameError'));

        if (!v.validateEmail(email.value)) { v.showError(email, document.getElementById('regEmailError')); valid = false; }
        else v.showSuccess(email, document.getElementById('regEmailError'));

        if (pw.value.length < 8) { v.showError(pw, document.getElementById('regPasswordError')); valid = false; }
        else v.showSuccess(pw, document.getElementById('regPasswordError'));

        if (confirm.value !== pw.value || confirm.value.length === 0) { v.showError(confirm, document.getElementById('regConfirmError')); valid = false; }
        else v.showSuccess(confirm, document.getElementById('regConfirmError'));

        if (!terms.checked) { valid = false; terms.style.outline = '2px solid var(--error)'; }
        else { terms.style.outline = 'none'; }

        if (valid) {
            Itqan.router.navigateTo('login');
        }
    },

    handleLogin: function(e) {
        e.preventDefault();
        var v = Itqan.validation;
        var email = document.getElementById('loginEmail');
        var pw = document.getElementById('loginPassword');
        var valid = true;

        if (!v.validateEmail(email.value)) { v.showError(email, document.getElementById('loginEmailError')); valid = false; }
        else v.showSuccess(email, document.getElementById('loginEmailError'));

        if (pw.value.length < 1) { v.showError(pw, document.getElementById('loginPasswordError')); valid = false; }
        else v.showSuccess(pw, document.getElementById('loginPasswordError'));

        if (valid) {
            if (email.value === 'student@itqan.com' && pw.value === 'Test1234') {
                Itqan.router.navigateTo('dashboard');
            } else {
                v.showError(pw, document.getElementById('loginPasswordError'));
            }
        }
    },

    handleGoogleAuth: function() {
        Itqan.router.navigateTo('dashboard');
    },

    handleLogout: function() {
        Itqan.router.navigateTo('landing');
    }
};

/* Global functions for inline onclick handlers */
function togglePassword(inputId, btn) { Itqan.auth.togglePassword(inputId, btn); }
function handleRegister(e) { Itqan.auth.handleRegister(e); }
function handleLogin(e) { Itqan.auth.handleLogin(e); }
function handleGoogleAuth() { Itqan.auth.handleGoogleAuth(); }
function handleLogout() { Itqan.auth.handleLogout(); }
