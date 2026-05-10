const borderTypes = ['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'inset', 'outset'];

function applyStyle(element, property, value) {
	if (!property) return;

	// Handle colors
	if (property === 'backgroundColor' || property === 'color') {
		element.style[property] = value;
		return;
	}

	// Handle utilities that map to multiple CSS properties
	if (property.includes(',')) {
		const regex = /,\s*/;
		const properties = property.split(regex);

		properties.forEach((prop) => {
			element.style[prop] = `${value}px`;
		});
		return;
	}

	// Handle font weight without px
	if (property.includes('fontWeight')) {
		element.style[property] = value;
		return;
	}

	// Handle border properties
	if (property === 'border') {
		// Normalize input
		const normalizedValue = value.trim().toLowerCase();

		// Border Width
		if (!isNaN(normalizedValue)) {
			element.style.borderWidth = `${normalizedValue}px`;

			// Apply default style only if not already present
			if (!element.style.borderStyle) {
				element.style.borderStyle = 'solid';
			}

			return;
		}

		// Border Style
		if (borderTypes.includes(normalizedValue)) {
			element.style.borderStyle = normalizedValue;

			// Ensure visible border
			if (!element.style.borderWidth) {
				element.style.borderWidth = '1px';
			}

			return;
		}

		// Border Color
		element.style.borderColor = normalizedValue;

		// Ensure visible border
		if (!element.style.borderWidth) {
			element.style.borderWidth = '1px';
		}

		if (!element.style.borderStyle) {
			element.style.borderStyle = 'solid';
		}

		return;
	}

	// Default px utilities
	element.style[property] = `${value}px`;
}

export default applyStyle;
