(() => {
	const carousel = document.querySelector('.archer-clips');
	const controls = carousel.querySelector('.archer-controls');
	const image = carousel.querySelector('img');
	const clips = controls.querySelectorAll('[data-clip]');
	const motionButton = controls.querySelector('.archer-motion');
	const motionIcon = motionButton.querySelector('.icon');
	let selected = clips[0];
	let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function updateImage() {
		image.alt = selected.dataset.alt;
		image.src = 'images/archer-' + selected.dataset.clip + (playing ? '.gif' : '.jpg');
		const action = playing ? 'Pause' : 'Play';
		motionButton.setAttribute('aria-label', action);
		motionButton.title = action + ' animation';
		motionIcon.classList.toggle('fa-pause', playing);
		motionIcon.classList.toggle('fa-play', !playing);
	}

	for (const clip of clips) {
		clip.addEventListener('click', () => {
			selected.classList.remove('primary');
			selected.setAttribute('aria-pressed', 'false');
			selected = clip;
			selected.classList.add('primary');
			selected.setAttribute('aria-pressed', 'true');
			updateImage();
		});
	}

	motionButton.addEventListener('click', () => {
		playing = !playing;
		updateImage();
	});

	updateImage();
	controls.hidden = false;

	const viewer = document.querySelector('.archer-photo-viewer');
	if (typeof viewer.showModal !== 'function') return;

	const photo = viewer.querySelector('img');
	for (const link of document.querySelectorAll('.archer-screenshots a')) {
		link.setAttribute('aria-haspopup', 'dialog');
		link.addEventListener('click', event => {
			if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			photo.alt = link.querySelector('img').alt;
			photo.src = link.href;
			viewer.showModal();
		});
	}

	viewer.addEventListener('click', event => {
		if (event.target === viewer) viewer.close();
	});
})();
