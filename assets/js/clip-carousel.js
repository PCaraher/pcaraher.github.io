(() => {
	const carousel = document.querySelector('[data-clip-prefix]');
	if (!carousel) return;
	const controls = carousel.querySelector('.clip-controls');
	const image = carousel.querySelector('img');
	const clips = controls.querySelectorAll('[data-clip]');
	const motionButton = controls.querySelector('.clip-motion');
	const motionIcon = motionButton.querySelector('.icon');
	let selected = clips[0];
	let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function updateImage() {
		image.alt = selected.dataset.alt;
		image.src = carousel.dataset.clipPrefix + selected.dataset.clip + (playing ? '.gif' : '.jpg');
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
})();
