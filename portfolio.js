
    // Email validation function from hints
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Form validation
    function validateForm() {
      // Hide all errors first
      document.getElementById('nameError').style.display = 'none';
      document.getElementById('emailError').style.display = 'none';
      document.getElementById('subjectError').style.display = 'none';
      document.getElementById('messageError').style.display = 'none';

      let name = document.getElementById('nameInput').value;
      let email = document.getElementById('emailInput').value;
      let subject = document.getElementById('subjectInput').value;
      let message = document.getElementById('messageInput').value;
      let isValid = true;

      // Check each field
      if (name === '') {
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
      }
      if (!isValidEmail(email)) {
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
      }
      if (subject === '') {
        document.getElementById('subjectError').style.display = 'block';
        isValid = false;
      }
      if (message === '') {
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
      }

      // If valid, show success message and hide form
      if (isValid) {
        document.getElementById('contactForm').style.display = 'none';
        let successMsg = document.getElementById('successMsg');
        successMsg.innerHTML = `Thank you, ${name}! Your message has been received. We will get back to you soon.`;
        successMsg.style.display = 'block';
      }
    }
