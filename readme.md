# ChaiTailwind

ChaiTailwind is a lightweight utility-first CSS engine built using vanilla JavaScript.

The project scans the DOM for custom utility classes starting with `chai-`, parses the class names, and dynamically applies inline styles to elements.

This project is inspired by the utility-first approach used in frameworks like Tailwind CSS.

---

## Features

### Spacing Utilities

Supports:

- `chai-p-20`
- `chai-px-20`
- `chai-py-20`
- `chai-pt-20`
- `chai-pr-20`
- `chai-pb-20`
- `chai-pl-20`

- `chai-m-20`
- `chai-mx-20`
- `chai-my-20`
- `chai-mt-20`
- `chai-mr-20`
- `chai-mb-20`
- `chai-ml-20`

---

### Typography Utilities

Supports:

- `chai-fs-24`
- `chai-fw-700`

---

### Color Utilities

Supports:

- `chai-bg-red`
- `chai-text-white`

---

### Border Utilities

Supports:

- `chai-border-2`
- `chai-border-red`
- `chai-border-dashed`
- `chai-rounded-20`

---

## How It Works

The engine follows this workflow:

1. Traverse all DOM elements
2. Detect utility classes starting with `chai-`
3. Parse utility names and values
4. Map utilities to CSS properties
5. Dynamically apply inline styles using JavaScript

---

## Example

### HTML

```html
<div
	class="
		chai-p-20
		chai-bg-red
		chai-text-white
		chai-rounded-20
	"
>
	Hello ChaiTailwind
</div>
```

### Generated Styles

```css
padding: 20px;
background-color: red;
color: white;
border-radius: 20px;
```

---

## Project Structure

```bash
project/
│
├── index.html
├── style.css
├── app.js
│
└── chaiTailwind/
    │
    ├── index.js
    ├── engine.js
    ├── parser.js
    ├── utilities.js
    └── applyStyle.js
```

---

## Core Files

### `engine.js`

Traverses the DOM and finds all `chai-*` utility classes.

### `parser.js`

Parses utility classes and extracts utility type and values.

### `utilities.js`

Contains utility-to-CSS property mappings.

### `applyStyle.js`

Applies inline styles dynamically to DOM elements.

---

## Technologies Used

- HTML
- CSS
- JavaScript

---

## Learning Outcomes

This project helped in understanding:

- DOM Traversal
- Dynamic Style Manipulation
- Utility Parsing
- String Processing
- Framework Architecture
- Separation of Concerns
- Reusable Utility Systems

---

## Future Improvements

- Responsive utilities
- Hover utilities
- Flexbox utilities
- MutationObserver support
- Grid utilities
- Animation utilities

---

## Author

Ansh Mittal
