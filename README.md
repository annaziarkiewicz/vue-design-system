# Vue.js Design System

## Screenshots

![App screenshot](https://raw.githubusercontent.com/annaziarkiewicz/vue-design-system/refs/heads/main/screenshot.png)

## System requirements

- Node.js `24+`
- npm `10+`

## Required open ports

- `6006` – Storybook development server

## How to run the project

1. `npm install` - install dependencies and build the component library
2. `npm run dev` - start Storybook locally
3. `npm run lint` - lint the codebase
4. `npm test` - run unit and Storybook tests (requires Playwright Chromium)
5. `npm run build` - build Storybook into `storybook-static/` for deployment at `/applications/vue-design-system/`
6. `npm run build:lib` - build the component library into `dist/lib/`