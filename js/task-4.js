const feedbackForm = document.querySelector('.login-form');

feedbackForm.addEventListener('submit', onFeedbackFormSubmit); 

function onFeedbackFormSubmit(event) {
    event.preventDefault();
    
    const formData = {
        email: feedbackForm.elements.email.value.trim(),
        password: feedbackForm.elements.password.value.trim(),
    }

    const formDataValues = Object.values(formData);

    if (formDataValues.includes('')) {
        alert('All form fields must be filled in');
        return;
    }

    console.log(formData);

    feedbackForm.reset();
}

