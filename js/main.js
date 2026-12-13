// Codigo compilado con la ayuda de Gemini

const newsletterForm = document.getElementById('newsletter-form');
const newsletterThanks = document.getElementById('newsletter-message');
const eventsTrack = document.getElementById('events-track');
const prevEventBtn = document.querySelector('.events-prev');
const nextEventBtn = document.querySelector('.events-next');
const eventsCarousel = document.querySelector('.events-carousel');
const acordeones = document.querySelectorAll('.acordeon');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxMediaWrap = document.getElementById('lightbox-media-wrap');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const calendarCells = document.querySelectorAll('.cal-cell.is-available');
const eventModal = document.getElementById('event-modal');

if (newsletterForm) {
	newsletterForm.addEventListener('submit', (event) => {
		event.preventDefault();
		newsletterThanks.hidden = false;
		newsletterForm.reset();
	});
}

if (eventsTrack && prevEventBtn && nextEventBtn) {
	const totalSlides = eventsTrack.children.length;
	let currentEvent = 0;
	let autoSlideTimer;

	const goToEvent = (index) => {
		currentEvent = (index + totalSlides) % totalSlides;
		eventsTrack.style.transform = `translateX(-${currentEvent * 100}%)`;
	};

	const startAutoSlide = () => {
		clearInterval(autoSlideTimer);
		autoSlideTimer = setInterval(() => goToEvent(currentEvent + 1), 5000);
	};

	prevEventBtn.addEventListener('click', () => {
		goToEvent(currentEvent - 1);
		startAutoSlide();
	});

	nextEventBtn.addEventListener('click', () => {
		goToEvent(currentEvent + 1);
		startAutoSlide();
	});

	if (eventsCarousel) {
		eventsCarousel.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
		eventsCarousel.addEventListener('mouseleave', startAutoSlide);
	}

	startAutoSlide();
}

if (acordeones.length > 0) {
	const ponerEstadoAcordeon = (acordeon, abrir) => {
		const boton = acordeon.querySelector(':scope > .acordeon-titulo > .acordeon-btn');
		acordeon.classList.toggle('abierto', abrir);
		boton.setAttribute('aria-expanded', String(abrir));
	};

	const alternarAcordeon = (acordeon) => {
		const abrir = !acordeon.classList.contains('abierto');

		if (abrir) {
			acordeon.parentElement
				.querySelectorAll(':scope > .acordeon')
				.forEach((otro) => {
					if (otro !== acordeon) ponerEstadoAcordeon(otro, false);
				});
		}

		ponerEstadoAcordeon(acordeon, abrir);
	};

	acordeones.forEach((acordeon, numero) => {
		const boton = acordeon.querySelector(':scope > .acordeon-titulo > .acordeon-btn');
		const panel = acordeon.querySelector(':scope > .acordeon-panel');

		panel.id = `panel-${numero}`;
		boton.setAttribute('aria-controls', panel.id);

		ponerEstadoAcordeon(acordeon, acordeon.classList.contains('abierto'));

		boton.addEventListener('click', () => {
			alternarAcordeon(acordeon);
		});
	});
}

if (galleryItems.length > 0 && lightboxModal && lightboxMediaWrap && lightboxCaption) {
	const openLightbox = (item) => {
		const type = item.dataset.type;
		const src = item.dataset.src;
		const title = item.dataset.title || '';

		lightboxMediaWrap.innerHTML = '';

		if (type === 'video') {
			const video = document.createElement('video');
			video.src = src;
			video.controls = true;
			video.autoplay = true;
			video.playsInline = true;
			lightboxMediaWrap.appendChild(video);
		} else {
			const img = document.createElement('img');
			img.src = src;
			img.alt = title;
			lightboxMediaWrap.appendChild(img);
		}

		lightboxCaption.textContent = title;
		lightboxModal.hidden = false;
		document.body.style.overflow = 'hidden';
	};

	const closeLightbox = () => {
		lightboxModal.hidden = true;
		lightboxMediaWrap.innerHTML = '';
		document.body.style.overflow = '';
	};

	galleryItems.forEach((item) => {
		const previewVideo = item.querySelector('video');
		if (previewVideo) {
			item.addEventListener('mouseenter', () => previewVideo.play().catch(() => { }));
			item.addEventListener('mouseleave', () => {
				previewVideo.pause();
				previewVideo.currentTime = 0;
			});
		}

		item.addEventListener('click', () => openLightbox(item));
		item.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				openLightbox(item);
			}
		});
	});

	if (lightboxClose) {
		lightboxClose.addEventListener('click', closeLightbox);
	}

	lightboxModal.addEventListener('click', (event) => {
		if (event.target === lightboxModal) {
			closeLightbox();
		}
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && !lightboxModal.hidden) {
			closeLightbox();
		}
	});
}

if (calendarCells.length > 0 && eventModal) {
	const TOURS_DICIEMBRE = {
		'2026-12-19': {
			dateLabel: 'Sábado, 19 de diciembre de 2026',
			spot: 'Cañón Las Bocas',
			town: 'Barranquitas, PR',
			difficulty: 'Intermedio~Avanzado',
			duration: '6 horas',
			price: 120,
			image: '../assets/images/UpcomingEvents/Cañon Las Bocas, barranquitas.JPG',
			description:
				'Este recorrido comienza con una caminata de 30 mins seguido con varias bajadas a rápel, culmina con una caminata río arriba por hora y media. Equipo provisto: Casco, Harness, Guantes. Incluye 6 bajadas a rápel, con un brinco de 6\' a un charco.'
		},
		'2026-12-20': {
			dateLabel: 'Domingo, 20 de diciembre de 2026',
			spot: 'Charco La Iglesia',
			town: 'Orocovis, PR',
			difficulty: 'Básico~Intermedio',
			duration: '5 horas',
			price: 45,
			image: '../assets/images/UpcomingEvents/Charco La Iglesia, Orocovis.jpg',
			description:
				'En este recorrido subiremos por la quebrada del Río Culebra por 1:30h~2:30h hasta llegar al charco donde disfrutaremos las vistas. Equipo provisto: Casco y Salvavidas (de ser necesario). Sugerido ir en vestimenta atlética con calzado de buen agarre.'
		},
		'2026-12-26': {
			dateLabel: 'Sábado, 26 de diciembre de 2026',
			spot: 'Cueva Alta',
			town: 'Utuado, PR',
			difficulty: 'Básico',
			duration: '6 horas',
			price: 65,
			image: '../assets/images/UpcomingEvents/Cueva Alta, Utuado.jpg',
			description:
				'Visitaremos dos hermosas cuevas del Bosque Río Abajo de Utuado; conlleva unas caminatas cortas a cada cueva y una exploración extensa de ellas. Equipo provisto: Casco, guantes y luces. Sugerido ir en pantalón largo y manga larga.'
		},
		'2026-12-27': {
			dateLabel: 'Domingo, 27 de diciembre de 2026',
			spot: 'Vía Ferrata',
			town: 'Naguabo, PR',
			difficulty: 'Avanzado~Extremo',
			duration: '7~12 horas',
			price: 175,
			image: '../assets/images/UpcomingEvents/via Ferrata, Naguabo.jpg',
			description:
				'Vive una aventura extrema en este recorrido del Río Cubuy del Yunque; incluye una serie de subidas por Vía Ferratas, descensos en rápel, cruces por puentes colgantes y ziplines. Equipo provisto: Casco, harness, guantes, rodilleras.'
		}
	};

	const modalCloseBtn = document.getElementById('event-modal-close');
	const modalHeroBg = document.getElementById('modal-hero-bg');
	const modalDate = document.getElementById('modal-event-date');
	const modalTitle = document.getElementById('modal-event-title');
	const modalTown = document.getElementById('modal-town');
	const modalSpot = document.getElementById('modal-spot');
	const modalDifficulty = document.getElementById('modal-difficulty');
	const modalDuration = document.getElementById('modal-duration');
	const modalPrice = document.getElementById('modal-price');
	const modalPriceRepeat = document.getElementById('modal-price-repeat');
	const modalDescription = document.getElementById('modal-description');

	const stepDetails = document.getElementById('modal-step-details');
	const stepForm = document.getElementById('modal-step-form');
	const stepConfirmed = document.getElementById('modal-step-confirmed');

	const btnStartBooking = document.getElementById('btn-start-booking');
	const btnBackDetails = document.getElementById('btn-back-details');
	const btnDoneBooking = document.getElementById('btn-done-booking');
	const guestsSelect = document.getElementById('booking-guests');
	const bookingTotal = document.getElementById('booking-total');
	const confirmedSummary = document.getElementById('confirmed-summary');

	let activeTour = null;

	const showStep = (step) => {
		stepDetails.hidden = step !== 'details';
		stepForm.hidden = step !== 'form';
		stepConfirmed.hidden = step !== 'confirmed';
	};

	const updateTotal = () => {
		if (!activeTour) return;
		const count = Number(guestsSelect.value) || 1;
		bookingTotal.textContent = `$${activeTour.price * count}`;
	};

	const openTourModal = (eventId) => {
		const tour = TOURS_DICIEMBRE[eventId];
		if (!tour) return;

		activeTour = tour;
		modalHeroBg.style.backgroundImage = `url("${tour.image}")`;
		modalDate.textContent = tour.dateLabel;
		modalTitle.textContent = tour.spot;
		modalTown.textContent = tour.town;
		modalSpot.textContent = tour.spot;
		modalDifficulty.textContent = tour.difficulty;
		modalDuration.textContent = tour.duration;
		modalPrice.textContent = `$${tour.price}`;
		modalPriceRepeat.textContent = `$${tour.price}`;
		modalDescription.textContent = tour.description;

		stepForm.reset();
		updateTotal();
		showStep('details');

		eventModal.hidden = false;
		document.body.style.overflow = 'hidden';
	};

	const closeTourModal = () => {
		eventModal.hidden = true;
		document.body.style.overflow = '';
	};

	calendarCells.forEach((cell) => {
		cell.addEventListener('click', () => openTourModal(cell.dataset.eventId));
	});

	btnStartBooking.addEventListener('click', () => showStep('form'));
	btnBackDetails.addEventListener('click', () => showStep('details'));
	guestsSelect.addEventListener('change', updateTotal);

	stepForm.addEventListener('submit', (event) => {
		event.preventDefault();
		if (!activeTour) return;

		const guestName = document.getElementById('booking-name').value.trim();
		const count = Number(guestsSelect.value) || 1;
		const total = activeTour.price * count;

		confirmedSummary.textContent = `${guestName}, hemos separado ${count} ${count === 1 ? 'espacio' : 'espacios'} para ${activeTour.spot} (${activeTour.dateLabel}) por un total estimado de $${total}.`;
		showStep('confirmed');
	});

	btnDoneBooking.addEventListener('click', closeTourModal);
	modalCloseBtn.addEventListener('click', closeTourModal);

	eventModal.addEventListener('click', (event) => {
		if (event.target === eventModal) closeTourModal();
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && !eventModal.hidden) closeTourModal();
	});

	// Si llega desde Home con ?fecha=2026-12-19, abrir ese evento automáticamente
	const params = new URLSearchParams(window.location.search);
	const preselectedDate = params.get('fecha');
	if (preselectedDate && TOURS_DICIEMBRE[preselectedDate]) {
		openTourModal(preselectedDate);
	}
}