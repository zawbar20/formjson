const contactForm = document.getElementById('contactForm');
const statusDiv = document.getElementById('status');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const formData = {
        name: name,
        email: email,
        message: message
    };

    const jsonData = JSON.stringify(formData);

    console.log("JSON Data to be submitted:", jsonData);
    statusDiv.textContent = 'Your message has been submitted successfully.';
    statusDiv.style.color = 'green';
    contactForm.reset();
});