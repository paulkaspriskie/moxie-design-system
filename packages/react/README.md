# @moxie-design/react

React components for the Moxie Design System.

## Installation

```bash
npm install @moxie-design/react
```

## Usage

Load the stylesheet once at the root of your app, then import components as needed. `@moxie-design/styles` is installed automatically as a dependency.

```tsx
import '@moxie-design/styles/index.css';
import { Button } from '@moxie-design/react';

export function App() {
  return <Button onClick={() => alert('Hello!')}>Click me</Button>;
}
```
