## 1. Project Overview

This project is a modern e-commerce web application built with Next.js. It provides users with a seamless shopping experience, including product browsing, cart management, order history, authentication, and more. The application is designed for scalability, maintainability, and a great user experience.

## 2. Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** CSS (with PostCSS)
- **Authentication:** NextAuth.js
- **State Management:** React Context, custom hooks
- **API:** RESTful endpoints (Next.js API routes)
- **Linting:** ESLint

## 3. Architecture & Folder Structure

- **/public**: Static assets (images, icons, etc.)
- **/src**: Main source code
  - **/app**: Next.js app directory (routing, pages, layouts)
    - **/api**: API routes (e.g., authentication)
    - **/cart, /category, /orders, /product, /profile, /search, /signin, /signup, /wishlist**: Feature-based routing
    - **/components**: Reusable UI components (e.g., CartSummary, ProductDetails)
    - **/hooks**: Custom React hooks (e.g., useCart)
    - **/providers**: Context and providers (e.g., QueryProvider)
    - **/services**: API and business logic (e.g., auth.ts)
  - **middleware.ts**: Middleware for request handling
  - **globals.css**: Global styles
- **eslint.config.mjs, postcss.config.mjs, next.config.ts, tsconfig.json**: Configuration files

## 4. Roles and Access Control

- **Guest:** Can browse products, search, and view categories.
- **Authenticated User:** Can add to cart, manage wishlist, place orders, and view order history.
- **Admin (if implemented):** Can manage products, categories, and view all orders (not present in current structure, but can be extended).
- **Access Control:** Managed via NextAuth.js and middleware for protected routes.

## 5. Core Features & Workflows

- **Product Browsing:** Users can view featured products, filter by category, and search for products.
- **Cart Management:** Add, remove, and update items in the cart. View cart summary and proceed to checkout.
- **Wishlist:** Add or remove products from wishlist.
- **Authentication:** Sign up, sign in, and sign out using NextAuth.js.
- **Order History:** View past orders and order details.
- **Profile Management:** View and update user profile information.

## 6. Styling

- **Global Styles:** Defined in `globals.css` using modern CSS practices.
- **Component Styles:** Scoped to individual components for modularity.
- **PostCSS:** Used for advanced CSS processing and compatibility.
- **Responsive Design:** Ensures usability across devices.
