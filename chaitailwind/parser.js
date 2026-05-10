import utilities from './utilities.js';

function parseClass(className) {
	const parts = className.split('-');

	const type = parts[1];
	const value = parts[2];

	const property = utilities[type];

	return {
		property,
		value
	};
}

export default parseClass;
