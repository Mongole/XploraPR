// Codigo compilado con la ayuda de Gemini

const newsletterForm = document.getElementById('newsletter-form');
const newsletterThanks = document.getElementById('newsletter-message');

if (newsletterForm) {
	newsletterForm.addEventListener('submit', (event) => {
		event.preventDefault();
		newsletterThanks.hidden = false;
		newsletterForm.reset();
	});
}