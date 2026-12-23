(function () {
	'use strict';

	const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// 1. Mobile navigation drawer
	const navToggle = document.getElementById('nav-toggle');
	const siteNav = document.getElementById('site-nav');
	if (navToggle && siteNav) {
		navToggle.addEventListener('click', () => {
			const open = siteNav.classList.toggle('is-open');
			navToggle.classList.toggle('is-open', open);
			navToggle.setAttribute('aria-expanded', String(open));
			document.body.style.overflow = open ? 'hidden' : '';
		});
		siteNav.querySelectorAll('a').forEach((link) => {
			link.addEventListener('click', () => {
				siteNav.classList.remove('is-open');
				navToggle.classList.remove('is-open');
				navToggle.setAttribute('aria-expanded', 'false');
				document.body.style.overflow = '';
			});
		});
	}

	// 2. Scroll to top button
	const pageTop = document.getElementById('pagetop');
	if (pageTop) {
		const updateTop = () => {
			pageTop.classList.toggle('is-show', window.scrollY > 300);
		};
		updateTop();
		window.addEventListener('scroll', updateTop, { passive: true });
		pageTop.addEventListener('click', () => {
			window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
		});
	}

	// 3. Vegas slideshow dots & arrows
	const dots = document.querySelectorAll('.slide-dots .dot');
	const prevBtn = document.getElementById('slide-prev');
	const nextBtn = document.getElementById('slide-next');

	if (window.jQuery) {
		const $mainimg = window.jQuery('#mainimg');
		$mainimg.on('vegaswalk', function (_e, index) {
			dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
		});
		dots.forEach((dot) => {
			dot.addEventListener('click', () => {
				const target = Number(dot.dataset.slide);
				if (!Number.isNaN(target)) {
					$mainimg.vegas('jump', target);
				}
			});
		});
		if (prevBtn) {
			prevBtn.addEventListener('click', () => $mainimg.vegas('previous'));
		}
		if (nextBtn) {
			nextBtn.addEventListener('click', () => $mainimg.vegas('next'));
		}
	}

	// 4. Subtle scroll reveal
	if (!reduced && 'IntersectionObserver' in window) {
		const targets = document.querySelectorAll('.reveal');
		if (targets.length > 0) {
			document.body.classList.add('js-motion');
			const io = new IntersectionObserver((entries, obs) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-in');
						obs.unobserve(entry.target);
					}
				});
			}, { threshold: 0.06 });

			targets.forEach((el) => io.observe(el));

			setTimeout(() => {
				targets.forEach((el) => el.classList.add('is-in'));
			}, 700);
		}
	}
})();

// Responsive scaling for fixed 728x90 ad banner
(function () {
	'use strict';
	const adViewports = document.querySelectorAll('.ad-viewport');
	if (adViewports.length === 0) return;

	const scaleAds = () => {
		adViewports.forEach((vp) => {
			const inner = vp.querySelector('.ad-inner');
			if (!inner) return;
			const available = vp.clientWidth;
			const scale = Math.min(1, available / 728);
			inner.style.transform = `scale(${scale})`;
			vp.style.height = `${Math.round(90 * scale)}px`;
		});
	};

	scaleAds();
	window.addEventListener('resize', scaleAds, { passive: true });
})();
