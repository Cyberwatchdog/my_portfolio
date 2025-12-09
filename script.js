function toggleMenu() {
    const nav = document.querySelector('nav ul');
    nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }
});

document.querySelector('form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        event.preventDefault();
        alert('Please fill in all fields before submitting the form.');
    }
});

const form = document.querySelector('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function validateInput() {
    if (!nameInput.value.trim()) {
        nameInput.setCustomValidity('Name is required.');
    } else {
        nameInput.setCustomValidity('');
    }

    if (!emailInput.value.trim()) {
        emailInput.setCustomValidity('Email is required.');
    } else if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
        emailInput.setCustomValidity('Please enter a valid email address.');
    } else {
        emailInput.setCustomValidity('');
    }

    if (!messageInput.value.trim()) {
        messageInput.setCustomValidity('Message is required.');
    } else {
        messageInput.setCustomValidity('');
    }
}

nameInput.addEventListener('input', validateInput);
emailInput.addEventListener('input', validateInput);
messageInput.addEventListener('input', validateInput);