# @moxie-design/styles

## Installation

```bash
npm install @moxie-design/styles
```

## Usage

Import the full stylesheet, which includes the design tokens, base styles and all components:

```css
@import '@moxie-design/styles/index.css';
```

Or import only what you need. Components rely on the design tokens, so always include `tokens.css`:

```css
@import '@moxie-design/styles/tokens.css';
@import '@moxie-design/styles/components/button.css';
```

Then use the classes in your markup:

```html
<button type="button" class="mds-button">Primary</button>
<button type="button" class="mds-button mds-button--secondary">Secondary</button>
```
