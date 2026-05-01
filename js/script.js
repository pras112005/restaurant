document.addEventListener('DOMContentLoaded', () => {
    // Alert functionality for Quick Info button
    const alertBtn = document.getElementById('btn-alert');
    if (alertBtn) {
        alertBtn.addEventListener('click', () => {
            alert('Welcome to Azure Coast! We are open daily from 11:00 AM to 11:00 PM.');
        });
    }

    // Reservation Form Validation
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            if (name === '' || email === '') {
                alert('Please fill in all mandatory fields.');
                e.preventDefault();
            } else if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                e.preventDefault();
            } else {
                alert('Thank you, ' + name + '! Your reservation request for Azure Coast has been received.');
            }
        });
    }

    // Email validation helper
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Interactive Image Hover
    const hoverImgs = document.querySelectorAll('.hover-img');
    hoverImgs.forEach(img => {
        const originalSrc = img.src;
        const hoverSrc = img.getAttribute('data-hover');
        
        img.addEventListener('mouseover', () => {
            if (hoverSrc) img.src = hoverSrc;
        });
        
        img.addEventListener('mouseout', () => {
            img.src = originalSrc;
        });
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
