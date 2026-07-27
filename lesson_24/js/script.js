"use strict"

const items = document.querySelectorAll('.item')

items.forEach((item) => {
	item.addEventListener('click', () => {
		item.classList.toggle('active');
	});
});

window.addEventListener('load', () => {
	document.body.classList.add('loaded');
});

const header = document.querySelector('.site-header');
const footer = document.querySelector('.site-footer');


header.addEventListener('mouseenter', () => {
	footer.classList.add('highlight');
});

header.addEventListener('mouseleave', () => {
	footer.classList.remove('highlight');
});


function startCounter(item) {
	const delay = Number(item.dataset.delay) || 1000;
	const max = Number(item.dataset.max) || 10;

	let current = 1;
	item.textContent = current;
	
	const timer = setInterval(() => {
		current++;
		item.textContent = current;

		if (current >= max) {
			clearInterval(timer);
		}
	}, delay);
}
const options = {
	root: null,
	rootMargin: "0px",
	threshold: 0.1, 
};

const callback = (entries, observer) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			startCounter(entry.target);

			observer.unobserve(entry.target);
		}
	});
};

const observer = new IntersectionObserver(callback, options);
``
const targetItem = document.querySelector(".item");
if (targetItem) {
	observer.observe(targetItem);
}