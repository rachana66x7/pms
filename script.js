document.addEventListener('DOMContentLoaded', function() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    const paymentForm = document.querySelector('.payment-form');
    const successMessage = document.getElementById('success-message');
    const form = document.getElementById('payment-form');

    pricingCards.forEach(card => {
        card.addEventListener('click', function() {
            pricingCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            paymentForm.classList.add('show');
            successMessage.style.display = "none";
        });
    });

    form.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const phoneNumber = document.getElementById('phone-number').value;

        if (!phoneNumber) {
            alert("Please enter a valid phone number.");
            return;
        }

        setTimeout(() => {
            paymentForm.classList.remove('show');
            successMessage.innerHTML = `✅ Payment Successful! <br> 📲 Notification sent to ${phoneNumber}.`;
            successMessage.style.display = "block";

            alert(`📲 Payment Successful! Confirmation sent to ${phoneNumber}.`);
            
            form.reset();
            pricingCards.forEach(c => c.classList.remove('active'));
        }, 1500);
    });

    document.getElementById('payment-method').addEventListener('change', function() {
        if (this.value === 'paypal') {
            alert('You will be redirected to PayPal for payment.');
        }
    });
});