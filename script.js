
// Calculator logic
const display = document.getElementById('display');
let current = '';

document.querySelectorAll('.btn').forEach(btn => {
	btn.addEventListener('click', () => {
		const val = btn.getAttribute('data-value');
		if (val === 'C') {
			current = '';
			display.value = '';
		} else if (val === 'DEL') {
			current = current.slice(0, -1);
			display.value = current;
		} else if (val === '=') {
			try {
				current = eval(current.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-')) + '';
				display.value = current;
			} catch {
				display.value = 'Error';
				current = '';
			}
		} else {
			current += val;
			display.value = current;
		}
	});
});

// Theme switcher logic
const themeBtns = document.querySelectorAll('.theme-btn');
themeBtns.forEach(btn => {
	btn.addEventListener('click', () => {
		document.body.classList.remove('theme-dark', 'theme-neon');
		if (btn.dataset.theme === 'dark') {
			document.body.classList.add('theme-dark');
		} else if (btn.dataset.theme === 'neon') {
			document.body.classList.add('theme-neon');
		}
	});
});
