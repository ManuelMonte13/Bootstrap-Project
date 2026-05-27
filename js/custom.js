document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    const form = document.getElementById('registrationForm');

    if (form) {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault(); 
                alert('🌌 Credentials Encrypted and Transmitted Safely!');
                form.reset();
                form.classList.remove('was-validated');
                return;
            }

            form.classList.add('was-validated');
        }, false);
    }

    const modalActionBtn = document.getElementById('modalActionBtn');
    if (modalActionBtn) {
        modalActionBtn.addEventListener('click', function () {
            alert('⚡ Mainframes aligned. Sync Complete!');
            
            const targetModalElement = document.getElementById('infoModal');
            const bootstrapInstance = bootstrap.Modal.getInstance(targetModalElement);
            if (bootstrapInstance) {
                bootstrapInstance.hide();
            }
        });
    }
});