# Angular E-Commerce App (Interview Task)

Angular e-commerce app with **Login**, **Products** (category filter + pagination), **Cart** (NgRx), and **Checkout**. Uses DummyJSON APIs and Angular Material.

## Must-have features (implemented)

1. **Login** → `dummyjson.com/auth/login` → JWT stored in `localStorage` → Error handling + loading
2. **Home / Products** → Product list, category filter, pagination (DummyJSON products API)
3. **Add to Cart** → NgRx store → Cart count in header (with bounce animation)
4. **Checkout** → Cart items list + total price
5. **Clean structure** → `core/`, `shared/`, `features/`, `store/`

## UI enhancements

- **Glassmorphism navbar** – fixed, blur, cart counter bounce on update
- **3D tilt product cards** – CSS hover tilt
- **Gradient hero** – products page hero section
- **Neumorphism** – cart and checkout cards (soft shadows)
- **Skeleton loading** – product grid skeleton while loading
- **150ms transitions** – global smooth transitions
- **Dark / Light theme** – toggle in navbar, persisted in `localStorage`
- **Mobile-first** – responsive layout and touch-friendly

## Run the app

```bash
npm install
npm start
```

Open `http://localhost:4200`. Default route redirects to `/products` (login required).

**Demo login (DummyJSON):**  
Username: `kminchelle`  
Password: `0lelplR`

## Git setup commands

```bash
git init
git add .
git commit -m "feat: Angular e-commerce app - login, products, cart, checkout, NgRx, Material"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## Project structure

```
src/app/
├── core/                 # Guards, services (auth, theme, product)
├── shared/               # Navbar, shared Material modules
├── features/
│   ├── auth/             # Login, Signup (lazy)
│   ├── products/         # Product list, filters, pagination (lazy)
│   ├── cart/             # Cart page (lazy)
│   └── checkout/         # Checkout page (lazy)
├── store/                # NgRx: cart actions, reducer, selectors
├── app.module.ts
├── app-routing.module.ts
└── app.component (App)
```

## Why this architecture?

- **Feature modules** – Each feature (auth, products, cart, checkout) is a lazy-loaded module so the app stays focused and initial bundle smaller.
- **Core** – Singleton services (auth, product API, theme) and guards live in `core/` so they are easy to find and test.
- **NgRx for cart** – Cart state is global and needed in header (count) and multiple pages; NgRx keeps it predictable and the header updates automatically via selectors.
- **Auth guard** – Protected routes use a single guard that checks `localStorage` token and redirects to login when needed.
- **Material + custom CSS** – Material gives consistent form/card/button UX; custom SCSS adds glassmorphism, neumorphism, and theme variables for dark/light and 150ms transitions.

## Tech stack

- Angular 21, RxJS
- Angular Material (mat-form-field, mat-card, mat-button, mat-select, mat-paginator, etc.)
- NgRx (Store, StoreDevtools)
- DummyJSON (auth + products APIs)
