const tierRadios = document.querySelectorAll('input[name="tier"]');
const costMessage = document.getElementById('annual-cost-message');
function updateAnnualCost() {
    const selected = document.querySelector('input[name="tier"]:checked');
    if (!selected) {
        costMessage.textContent = '';
        return;
    }
    const annual = Number(selected.dataset.annualCost);

    costMessage.textContent = annual === 0
        ? 'Annual cost: $0 (free foreverr)'
        : `Annual cost: $${annual}/year ($${annual / 12}/mo * 12)`;
}

tierRadios.forEach(radio => radio.addEventListener('change', updateAnnualCost));
updateAnnualCost();
const passwordInput = document.getElementById('password');
const showPasswordCheckbox = document.getElementById('show-password-checkbox');

showPasswordCheckbox.addEventListener('change', function () {
    passwordInput.type = this.checked ? 'text' : 'password';
});

const commentsBox = document.getElementById('comments');
const charCounter = document.getElementById('char-counter');

function updateCharCount() {
    const n = commentsBox.value.length;
    charCounter.textContent = n === 1 ? '1 character' : `${n} characters`;
}

commentsBox.addEventListener('input', updateCharCount);
updateCharCount();

const form = document.getElementById('registration-form');
const errorContainer = document.getElementById('error-container');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function handleFormSubmit(event) {
    const errors = [];

    const fullName = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = passwordInput.value;
    const termsAccepted = document.getElementById('terms').checked;

    if (fullName.length < 2) {
        errors.push('Full Legal Name must be at least 2 characters.');
    }
    if (!EMAIL_PATTERN.test(email)) {
        errors.push('Enter a valid email address (e.g., user@domain.com).');
    }
    if (username.length < 4 || username.length > 20) {
        errors.push('Preferred Username must be between 4 and 20 characters.');
    }
    if (password.length < 8) {
        errors.push('Account Password must be at least 8 characters.');
    }
    if (!termsAccepted) {
        errors.push('You must agree to the Terms of Service to register.');
    }


    errorContainer.textContent = '';
    errorContainer.removeAttribute('role');

    if (errors.length > 0) {
        event.preventDefault();

        const list = document.createElement('ul');
        list.className = 'error-list';

        errors.forEach(message => {
            const li = document.createElement('li');
            li.textContent = message;
            list.appendChild(li);
        });

        errorContainer.setAttribute('role', 'alert');
        errorContainer.appendChild(list);
        errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

form.addEventListener('submit', handleFormSubmit);