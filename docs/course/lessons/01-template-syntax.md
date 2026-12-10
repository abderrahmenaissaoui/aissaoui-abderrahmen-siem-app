# Lesson 1 - Template syntax: interpolation, bindings, directives, events
Source: Angular Fundamentals, module on template syntax (Robot Shop catalog page). French auto-translated transcript.
Transcript problems: heavily garbled, see "Transcript fixes". It stops in the middle of the ngIf / discount part.

## In one line
How the HTML template shows component data ({{ }}, [ ]), reacts to events (( )), repeats elements (*ngFor) and shows or hides them (*ngIf).

## Notes

### Interpolation
- Interpolation = putting expressions in the HTML. Angular evaluates them and turns them into HTML when rendering.
- Syntax: double curly braces. `<h1>2+2=</h1>` prints the text; `<h1>2+2={{ 2+2 }}</h1>` prints 4.
- Only simple JavaScript expressions are allowed. `{{ Math.round(2.5) }}` gives an error: "Property Math does not exist on the component". The template parser has no access to Math.
- Angular limits this on purpose, so you do not put lots of JavaScript in templates. Logic stays in the component class.

### Binding component data
- Data normally comes from an API (later lessons). For now it is hard-coded in the class.
- A data type is created with an interface in `product.model.ts`: id (number); name, description, imageName, category (strings); price, discount (numbers).
- In the class: `product: IProduct;` (not the lazy `any`), filled in the constructor with a hard-coded object.
- Class properties are public by default. The template reads them, so keep them public.
- In the template: `{{ product.name }}`, `{{ product.description }}`, `Part Type: {{ product.category }}` (text and interpolation can be mixed), `${{ product.price.toFixed(2) }}` (a $ sign, then the price with 2 decimals).
- Why "binding": if the property changes in the class, the browser view changes too.

### Images
- Files are in assets/images/robot-parts. The product only has the file name (HeadFriendly.png), so the path must be built.
- Interpolation also works inside an attribute. Inside the braces think in JavaScript: string + string.
- example: `<img src="{{ '/assets/images/robot-parts/' + product.imageName }}">`

### Property (attribute) binding
- Square brackets around the attribute name: Angular evaluates the right side as an expression. No {{ }} needed.
- example: `[alt]="product.name"` shows "FriendlyBot". Without brackets, `alt="product.name"` shows the literal text "product.name".
- Same for src: `[src]="'/assets/images/robot-parts/' + product.imageName"`.
- One way only: component to template. With `<input [value]="product.name">`, a change in the component updates the box, but typing in the box does NOT change the component.
- You can bind to a function (its return value), with parameters. It keeps the HTML shorter.

### Directives
- Directives are special HTML attributes recognized only by Angular. Built-in: ngClass, ngIf, ngFor. You can create your own (not covered in this course).
- Structural directives add or remove elements and start with *. Others do not.
- `*ngFor="let product of products"` works like a for...of loop. The element holding it, and everything inside it, is duplicated for each item. The variable `product` is available in each copy.

### Event binding
- Bind to an HTML event without the word "on": `(click)`, not `onclick`.
- Parentheses go from the template to the component. Square brackets go from the component to the template.
- Brackets bind to an expression (gives back a value). Parentheses bind to a statement (does something, changes the app's state).
- Filter example: a property `filter = ''` and a method `getFilteredProducts()`. When `filter` changes, the method runs again and the list is rebuilt.
- Buttons: `(click)="filter='heads'"`. The All button sets `filter=''`.

### Safe navigation operator
- Data can contain null or undefined. Reading `product.name` on null gives the error "Cannot read properties of null".
- Fix: `product?.name`. If product is null, Angular stops there and shows nothing.
- Several levels: `person?.address?.street`.
- Better still, filter the nulls out before rendering. The operator is very useful with forms.
- The class also needs a guard: `getImageUrl` returns '' when the product is null.

### Show and hide with ngIf
- Some products have a discount (for example 20%), others have 0.
- Normal price: `*ngIf="product.discount === 0"`. Discounted price: `*ngIf="product.discount > 0"`.
- The expression must return true or false. The element is added to or removed from the page (so ngIf is structural).
- The transcript ends here. Your notes add `[hidden]` as another way.

## Cheat-sheet
| Syntax | Direction | Example | Meaning |
|---|---|---|---|
| `{{ }}` | component to template | `{{ product.name }}` | show a value as text |
| `[prop]="expr"` | component to template | `[alt]="product.name"` | set an attribute from an expression |
| `(event)="statement"` | template to component | `(click)="filter='heads'"` | run code on an event |
| `*ngFor` | structural | `*ngFor="let p of products"` | repeat an element |
| `*ngIf` | structural | `*ngIf="p.discount > 0"` | add or remove an element |
| `?.` | in expressions | `product?.name` | do not fail if null |

Modern syntax (block syntax, used in the signals and routing lessons):
| Old | New |
|---|---|
| `<li *ngFor="let p of products">...</li>` | `@for (p of products; track p.id) { <li>...</li> }` |
| `<div *ngIf="cond">...</div>` | `@if (cond) { <div>...</div> }` |
The new `@for` needs `track` (a unique id per row). The Angular team now recommends the block syntax (check angular.dev for your version). The old directives still appear in courses and exams.

## Tips and traps
- Mnemonic: `[ ]` = data going IN to the page. `( )` = events going OUT of the page.
- No brackets = plain text. Brackets = JavaScript expression.
- A statement does something; an expression gives a value.
- Heavy logic goes in a method of the class, not in the template.

## Transcript fixes
| In the transcript | Real term |
|---|---|
| ng4, NG4, ng for | ngFor |
| NGIF | ngIf |
| arrêt, arrêts | array |
| prix débité, débit | discounted price, discount |
| 2Fixed | toFixed |
| brèches, bracés courantes | curly braces |
| navigateur de navigation sécurisé | safe navigation operator |
| bindings d'attributs | attribute (property) bindings |
| baisses | bases (a product category) |
| LisItem | list item |
| Product I | IProduct |
