# Lesson 5 - Routing and navigation
Source: Angular Fundamentals, routing module (Robot Shop, English transcript).
Transcript problems: none. It ends before links (routerLink) are shown.

## In one line
Routing maps URLs to components. Routes live in app.routes.ts, and a router outlet shows the chosen component.

## Notes

### Why routing?
- Routing = mapping URLs to components, so when the user goes to a URL, the app knows which component to render.
- Before routing, the only way to show a page is to put its selector in the app template. To switch pages you must edit that template, which is not possible for users.

### Preparing a second page (the cart)
- Create it: `ng generate component cart --type=component`.
- Its template repeats a cart item for each product of a `cartItems` array, using a for block.
- We cannot reuse the product details component: it has a Buy button, and the cart needs Remove.
- Quick solution: copy product details into a new cart-item component (selector `bot-cart-item`, class CartItemComponent). Remove the inventory line, change Buy to Remove (calls removeFromCart). The method stays empty until state management.
- The duplication is a weakness. Content projection solves it (out of scope here).
- In the cart template: `<bot-cart-item [product]="product" />`, and add the component to the `imports` array.
- For now `cartItems` is a hard-coded array (two products from products.json).

### Defining routes
- The CLI created `app.routes.ts`. It exports a `routes` array. `app.config.ts` imports it and uses it to configure the router (the function is provideRouter, from my knowledge, not said in the transcript).
- A route is an object with two properties:
  - `path`: the relative URL, without a leading slash.
  - `component`: the component to display.
```ts
export const routes: Routes = [
  { path: 'catalog', component: CatalogComponent },
  { path: 'cart', component: CartComponent }
];
```
- Meaning: whenever someone goes to /catalog, display CatalogComponent.

### Where routed components appear: the router outlet
- In the app component template, replace the hard-coded components by:
```html
<router-outlet />
```
- Import RouterOutlet in the app component's `imports`. The app component no longer imports Catalog and Cart.
- Meaning: whenever someone goes to a URL defined in my routes, render the matching component right here.
- Result: /catalog shows the catalog, /cart shows the cart. The root URL is blank until we add a home route.

### The home route and redirects
- An empty path `''` is the root (home) URL.
- Option 1: `{ path: '', component: CatalogComponent }`. Works, but the catalog now has two URLs, which can confuse users.
- Option 2 (better): redirect.
```ts
{ path: '', redirectTo: 'catalog', pathMatch: 'full' }
```
- `pathMatch: 'full'` is required for an empty path: the whole URL must be exactly empty. Without it, an empty path matches the start of every URL.
- Result: opening the home page sends you to /catalog.

## Cheat-sheet
| Piece | Role |
|---|---|
| `app.routes.ts` | the list of routes (URL to component) |
| `{ path, component }` | one route |
| `{ path: '', redirectTo, pathMatch: 'full' }` | redirect the home URL |
| `<router-outlet />` | the slot where the routed component appears |
| `RouterOutlet` in `imports` | needed to use that tag |

Not in this transcript (earlier in your notes): links use `routerLink`, for example `<a routerLink="/cart">`; a route parameter is written `path: 'product/:id'`.

## Tips and traps
- Mnemonic: routes say WHICH page, the outlet says WHERE.
- No leading slash in `path`. Leading slash in links and in redirects typed by users.
- Forgetting RouterOutlet in `imports` means the outlet tag does nothing.
- The `**` wildcard route (404 page) must come last (from your earlier notes).
