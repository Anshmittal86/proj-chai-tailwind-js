import parseClass from './parser.js';
import applyStyle from './applyStyle.js';

function runEngine() {
	const allElements = document.querySelectorAll('*');

	allElements.forEach((element) => {
		const classList = [...element.classList];

		const chaiClasses = classList.filter((className) => className.startsWith('chai-'));

		chaiClasses.forEach((className) => {
			const parsed = parseClass(className);

			applyStyle(element, parsed.property, parsed.value);
		});
	});
}

export default runEngine;
