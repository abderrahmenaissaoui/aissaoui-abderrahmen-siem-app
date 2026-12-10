# Course structure (outline + glossary)

This file = your structured notes (cleaned) + the lesson index + an English/French glossary.
Every summary in lessons/ follows the same format (see TEMPLATE.md).

## Lesson index
| # | File | Covers |
|---|---|---|
| 1 | lessons/01-template-syntax.md | interpolation, property binding, ngFor, event binding, safe navigation, ngIf |
| 2 | lessons/02-signals-why.md | what a signal is, why use signals, what should be a signal |
| 3 | lessons/03-signals-create-read-write.md | signal(), reading, set/update, two-way binding, effect, debugging |
| 4 | lessons/04-signals-computed-linked.md | computed, linkedSignal |
| 5 | lessons/05-routing.md | routes, router-outlet, redirect |

Not received yet: HTTP data into signals, state management (the cart), and the rest of the course.

## Glossary (English / French)
Common translations. Confirm with your professor's own vocabulary.
| English | French |
|---|---|
| component | composant |
| template | modèle (gabarit) du composant |
| data binding | liaison de données |
| interpolation | interpolation |
| property (attribute) binding | liaison de propriété (d'attribut) |
| event binding | liaison d'événement |
| two-way binding | liaison bidirectionnelle |
| directive / structural directive | directive / directive structurelle |
| pipe | pipe (tube) |
| service / dependency injection | service / injection de dépendances |
| routing / route / router outlet | routage / route / point de sortie du routeur |
| module | module |
| signal / computed signal / linked signal / effect | signal / signal calculé / signal lié / effet |
| interface / data model | interface / modèle de données |
| safe navigation operator | opérateur de navigation sécurisée |
| expression / statement | expression / instruction |
| array / constructor / decorator / selector | tableau / constructeur / décorateur / sélecteur |
| unit test | test unitaire |
| change detection | détection de changements |

## Notes (your structured part, cleaned)

### 1. Model vs component
| | Model | Component |
|---|---|---|
| What it is | A description of data | A piece of the screen |
| Example | "An alert has an id, an IP, a severity..." | "The alerts list page" |
| Contains | Only a blueprint (interface), no logic | A brain (.ts) and a face (.html) |
| Angular feature? | No, plain TypeScript | Yes, a real Angular building block |

Are modules (not models) contained inside components? No, it is the opposite.
- Angular 16 style (modules): a module is the big box, components live inside it.
```
Module
 |-- Component A
 |-- Component B
 `-- Directive C
```
- Angular 22 style (standalone, our project): no module box. Each component lists what it needs in its own `imports` array.

### 2. Creating a component
- Convention: `ng generate component catalog --type=component`.
  - My understanding: recent Angular versions stopped adding the ".component" part to file names by default; the `--type=component` flag brings it back (catalog.component.ts, class CatalogComponent). Check with `ng generate component --help`.
- A component template contains only body content (no html or head): it is inserted into the app page, so it inherits the app's global style.
- The component's .css starts empty. It styles that component only, and can even override the general style inside that component.
- `spec.ts` = unit test file (test unitaire = testing the methods). Understood at the end of the semester.
  - Your note: "3 types of tests: min / average / max". Unclear, ask the professor.
- `@Component` is a decorator: it says "this class is a component".
  - `selector`: the tag you write to call it in the app.
  - `imports`: the libraries, components and pipes its template uses.
  - `templateUrl`: the HTML file.
  - `styleUrl`: the style file (.css).
- The command creates 4 files: .ts, .html, .css, .spec.ts.
- Selector prefix: change "prefix" in angular.json and do not use "ng" (reserved for Angular). Our prefix: "siem".
- Inline: `template: '<h1>Hi</h1>'` replaces templateUrl; `styles: ['h1 { color: red }']` (a list) replaces styleUrl.
- Images: put them in assets/images. Older projects must declare the folder in angular.json (path starting with src/). In our Angular 22 project, files in `public/` are served automatically.

### 3. Interpolation
- `{{ 2+2 }}` shows 4.
- Typed class instead of the lazy `product: any`:
```ts
export class CatalogComponent {
  product: IProduct;
  constructor() {
    this.product = { id: 2, name: 'Friendly Bot', /* ... */ };
  }
}
```
- IProduct is defined in product.model.ts. Properties are public by default (could be private, but then the template cannot read them).
- In the HTML: `{{ product.name }}`.
- Image source: `{{ 'path' + product.imageName }}`.

### 4. Property (attribute) binding
- `[alt]="product.name"` instead of interpolation. `[src]="'path' + product.imageName"`.
- `<input [value]="product.name">`: if the component changes, the box changes. If the user types, the component does NOT change (one way).
- Binding to a function keeps the HTML clean:
```ts
getImageUrl(product: IProduct) {
  return 'assets/images/robot-parts/' + product.imageName;
}
```
`[src]="getImageUrl(product)"`

### 5. Directives
- Examples: ngClass, *ngIf, *ngFor.
- Structural directives change the HTML structure (add or remove elements) and start with *. ngClass is an attribute directive: no *.
```html
<ul class="products">
  <li class="product-item" *ngFor="let product of products">
    <div class="name">{{ product.name }}</div>
    <div class="price">${{ product.price.toFixed(2) }}</div>
  </li>
</ul>
```
- *ngFor duplicates the tag that holds it, and everything inside, once per item.

### 6. Event binding
- `( )` = template to component, binds to a statement. `[ ]` = component to template, binds to an expression.
- Expression: gives back a value. Statement: does something (changes the state), gives nothing back.
```ts
getFilteredProducts() {
  return this.filter === ''
    ? this.products
    : this.products.filter((product) => product.category === this.filter);
}
```
`*ngFor="let product of getFilteredProducts()"`
Buttons: `(click)="filter='heads'"`, `(click)="filter='hands'"`, ... and `(click)="filter=''"` for All.

### 7. Safe navigation operator
- Without Angular, every tag must test "is product null?". With Angular: `product?.name`.
- First, the data type must allow it (the lesson temporarily used `any`).

### 8. Show and hide
- `*ngIf="product.discount === 0"` shows the normal price.
- `*ngIf="product.discount > 0"` shows the discounted price.
- Or use `[hidden]`.

### 9. Pipes
- `product.price | currency:'GBP'` or `'USD'`.
- Standalone components must import the pipe (CurrencyPipe) in their `imports`.

### 10. Routing: how routes work
- Top row: (1) the browser address, e.g. /dashboard, (2) app.routes.ts: the router checks its list and finds `path: 'dashboard'`, (3) it points to the Dashboard component, the page to show.
- Bottom box (app.html, the frame): the title `<h1>Mini SIEM</h1>` is always there. The `<router-outlet />` is the empty slot where the chosen page is placed.

## Corrections and level-ups (what I changed in your notes)
1. Binding rule fixed: `[ ]` goes with expressions and `( )` with statements. Your notes had them swapped in one place.
2. Added the Angular 22 (standalone) version of the modules note.
3. Added the public/ folder note, because angular.json assets changed in newer versions.
4. Added my understanding of why `--type=component` exists, marked as to verify.
5. Removed the lost image placeholders.
6. Kept your unclear "min / average / max" note as a question for the professor.
