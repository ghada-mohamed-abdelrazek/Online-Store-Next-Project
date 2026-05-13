## E-Commerce Next.js App

This project is a modern e-commerce web application built with Next.js and TypeScript. It features product browsing, cart management, authentication, order history, and more, providing a seamless shopping experience.

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Folder Structure](#folder-structure)
- [Core Features](#core-features)
- [Styling](#styling)
- [Deployment](#deployment)

## Project Overview

This app allows users to browse products, manage their cart and wishlist, place orders, and view order history. Authentication is handled via NextAuth.js. The project is structured for scalability and maintainability.

## Technology Stack

- Next.js (App Router)
- TypeScript
- NextAuth.js (authentication)
- PostCSS (styling)
- ESLint (linting)

## Getting Started

1. **Install dependencies:**
	```bash
	npm install
	# or
	yarn install
	```
2. **Run the development server:**
	```bash
	npm run dev
	# or
	yarn dev
	```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

- `src/app/` — Routing, pages, layouts, and API routes
- `src/components/` — Reusable UI components
- `src/hooks/` — Custom React hooks
- `src/providers/` — Context and providers
- `src/services/` — API and business logic
- `public/` — Static assets

## Core Features

- Product browsing, filtering, and search
- Cart and wishlist management
- User authentication (sign up, sign in, sign out)
- Order history and profile management

## Styling

- Global styles in `globals.css`
- Component-level styles for modularity
- Responsive design for all devices

## Deployment

Deploy easily on [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

For more details, see the [DOCUMENTATION.md](DOCUMENTATION.md) file.
