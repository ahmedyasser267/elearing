/**
 * Itqan E-Learning Platform
 * Form Validation Utilities
 */

window.Itqan = window.Itqan || {};

Itqan.validation = {
    validateEmail: function(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    showError: function(inputEl, errorEl) {
        inputEl.classList.add('error');
        inputEl.classList.remove('success');
        errorEl.classList.add('show');
    },

    showSuccess: function(inputEl, errorEl) {
        inputEl.classList.remove('error');
        inputEl.classList.add('success');
        errorEl.classList.remove('show');
    },

    clearValidation: function(inputEl, errorEl) {
        inputEl.classList.remove('error', 'success');
        errorEl.classList.remove('show');
    },

    /**
     * Initialize real-time input validation listeners
     */
    initRealTimeValidation: function() {
        var self = this;
        document.addEventListener('input', function(e) {
            var target = e.target;

            if (target.id === 'regName') {
                var err = document.getElementById('regNameError');
                if (target.value.trim().length >= 2) self.showSuccess(target, err);
                else if (target.value.length > 0) self.showError(target, err);
                else self.clearValidation(target, err);
            }

            if (target.id === 'regEmail' || target.id === 'loginEmail') {
                var errId = target.id === 'regEmail' ? 'regEmailError' : 'loginEmailError';
                var err = document.getElementById(errId);
                if (self.validateEmail(target.value)) self.showSuccess(target, err);
                else if (target.value.length > 0) self.showError(target, err);
                else self.clearValidation(target, err);
            }

            if (target.id === 'regPassword') {
                var err = document.getElementById('regPasswordError');
                if (target.value.length >= 8) self.showSuccess(target, err);
                else if (target.value.length > 0) self.showError(target, err);
                else self.clearValidation(target, err);

                var confirm = document.getElementById('regConfirmPassword');
                if (confirm && confirm.value.length > 0) {
                    var confirmErr = document.getElementById('regConfirmError');
                    if (confirm.value === target.value) self.showSuccess(confirm, confirmErr);
                    else self.showError(confirm, confirmErr);
                }
            }

            if (target.id === 'regConfirmPassword') {
                var err = document.getElementById('regConfirmError');
                var pw = document.getElementById('regPassword').value;
                if (target.value === pw && target.value.length > 0) self.showSuccess(target, err);
                else if (target.value.length > 0) self.showError(target, err);
                else self.clearValidation(target, err);
            }
        });
    }
};
