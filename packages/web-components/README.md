# @moxie-design/web-components

Web components for the Moxie Design System.

## Installation

```bash
npm install @moxie-design/web-components
```

## Usage

Load the design tokens once at the root of your app, then import the package to register all of the custom elements. `@moxie-design/styles` is installed automatically as a dependency.

```js
import '@moxie-design/styles/tokens.css';
import '@moxie-design/web-components';
```

Then use the elements in your markup:

```html
<mds-button>Primary</mds-button>
<mds-button variant="secondary">Secondary</mds-button>
```

Component styles are built into each element, so only the design tokens need to be loaded globally.
