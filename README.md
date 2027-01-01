# Moxie Design System
Moxie is an open-source design system for building products and experiences. This monorepo contains its React and web component libraries, along with supporting styles, icons and tooling.

## Packages

| Package name | Version | Description | Links |
| --- | --- | --- | --- |
| [@moxie-design/styles](packages/styles/) | [![npm version](https://img.shields.io/npm/v/@moxie-design/styles)](https://www.npmjs.com/package/@moxie-design/styles) | Design tokens, base styles and component CSS. | - |
| [@moxie-design/react](packages/react/) | [![npm version](https://img.shields.io/npm/v/@moxie-design/react)](https://www.npmjs.com/package/@moxie-design/react) | React components for the Moxie Design System. | [Storybook](https://react.moxiedesignsystem.com) |
| [@moxie-design/web-components](packages/web-components/) | [![npm version](https://img.shields.io/npm/v/@moxie-design/web-components)](https://www.npmjs.com/package/@moxie-design/web-components) | Web components for the Moxie Design System. | [Storybook](https://web-components.moxiedesignsystem.com) |

<br/>

---

<br/>

## Monorepo File Structure Overview

```
.
├── bin
├── config
├── deploy
├── docs
├── packages
└── utilities
```

| Directory | Description                                                                 |
| :-------- | :-------------------------------------------------------------------------- |
| bin/      | Executable files not tied to a specific package/library.                    |
| config/   | shared configuration used across all packages and libraries.                |
| deploy/   | Cloudflare deployment configuration for Storybook sites.                |
| docs/     | Centralized project documentation and guidelines.                                          |
| packages/ | All libraries that are published, versioned or to be consumed as a package. |

<br/>

---

<br/>

## Project Guidelines

- [CSS Guidelines](docs/guidelines/css-guidelines.md)
- [Git Guidelines](docs/guidelines/git-guidelines.md)
- [Javascript Guidelines](docs/guidelines/javascript-guidelines.md)

<br/>

---

<br/>

## License
Licensed under [MIT License](./LICENSE)