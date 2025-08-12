document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Contact form validation and submission
    const form = document.getElementById('contactForm');
    const message = document.getElementById('formMessage');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (form.checkValidity()) {
            message.textContent = 'Message sent successfully!';
            message.classList.remove('text-danger');
            message.classList.add('text-success');
            // Optional: Add Formspree/Netlify integration here
            // Example: fetch('https://formspree.io/f/your-form-id', { method: 'POST', body: new FormData(form) })
        } else {
            message.textContent = 'Please fill all fields correctly.';
            message.classList.remove('text-success');
            message.classList.add('text-danger');
        }
    });
});