# Lesson 3 - Signals part 2: create, read, write, effect, debugging
Source: Angular Signals course, part 2 (English transcript).
Transcript problems: the effect timing example (the numbers 12 and 42) is garbled.

## In one line
Create a signal with signal(value), read it with (), change it with set or update, and bind it with [(ngModel)].

## Notes

### Create a signal
- Use the `signal()` function: `quantity = signal(1);`
- An initial value is required. A signal always has a value.
- Optional type in angle brackets (generic parameter): `signal<Product | undefined>(undefined)`. Often Angular infers the type from the initial value: hovering shows `WritableSignal<number>`.
- Import it from @angular/core.

### Read a signal
- Use the signal name and empty parentheses: `quantity()`. Say "open the box" to remember the parentheses.
- A signal holds only one value: the current one. Technically `()` calls the signal's built-in getter function.
- When a template reads a signal, it shows the value and registers the signal as a dependency of that view. When the signal changes, Angular re-renders that part.
- In a reactive function such as computed, the signals read are tracked as dependencies. If one changes, the function runs again. The result is memoized (stored and reused until a dependency changes).
- Calling signal getters in a template is fine. The usual advice "do not call functions in templates" does not apply: signal getters are cheap.

### Bind a signal to an input (two-way binding)
- `<input type="number" [(ngModel)]="quantity">`
- Bind to the signal itself, WITHOUT parentheses: two-way binding reads and writes the signal.
- ngModel comes from FormsModule: add FormsModule to the component's `imports` array.
- The `imports` array lists everything the template needs. The import statements at the top of the file say where each thing lives.

### A list in a signal
- `products = signal(ProductData.products);`
- Template with a for block:
```html
<select [(ngModel)]="selectedProduct">
  <option [ngValue]="undefined">-- Select a product --</option>
  @for (product of products(); track product.id) {
    <option [ngValue]="product">{{ product.productName }}</option>
  }
</select>
```
- `products()` reads the signal. `track product.id` gives each row a unique id, which improves change detection.
- `[ngValue]="product"`: when the user picks an option, the select's value is the whole product object.
- @for and @if are Angular's control flow template syntax.

### An object in a signal
- `selectedProduct = signal<Product | undefined>(undefined);`
- Why the generic: with no help, the type would be just `undefined`. We want "a product, or undefined".
- Product interface: id, productName, description, price.
- Show it: `{{ selectedProduct()?.productName }}`. The `?.` is needed because the value can be undefined (the safe navigation operator, also called optional chaining).

### Change a signal in code: set and update
- `set(value)`: put a specific value in. `this.quantity.set(5)`
- `update(fn)`: compute the new value from the current one. `this.quantity.update(q => q + 1)`
- `q => q + 1` is an arrow function: parameters, then the arrow, then the body. With one line you can drop the curly braces and `return`.
- Buttons use event binding to call methods:
```ts
onIncrease() { this.quantity.update(q => q + 1); }
onDecrease() { this.quantity.update(q => (q <= 0 ? 0 : q - 1)); }
```
```html
<button (click)="onDecrease()">-</button>
<button (click)="onIncrease()">+</button>
```
- The ternary `cond ? a : b` returns a if the condition is true, otherwise b. Here it stops the quantity from going negative.

### Effects
- An effect runs code when one or more signals change. Good for logging.
```ts
qtyEffect = effect(() => console.log(this.quantity()));
```
- It is scheduled, not immediate. It waits for its turn, then reads the current values. If a method sets several values in a row, the effect only sees the last one, because it runs after the method ends. (The video's numbers are garbled in the transcript.)
- Do not use effects for derived values. Use computed or linked signals instead (next lesson).

### Debugging tips
- Use an effect to log a signal and see when it changes.
- Do not reassign a signal. `quantity = 5` breaks it. Use set or update.
- Know when you need the signal and when you need its value:
| You need the signal itself | You need the value (add `()`) |
|---|---|
| two-way binding `[(ngModel)]="quantity"` | interpolation `{{ quantity() }}` |
| `this.quantity.set(2)` and `.update(...)` | logging `console.log(this.quantity())` |
| | any calculation using the value |

## Cheat-sheet
| Action | Code |
|---|---|
| create | `x = signal(1)` or `signal<T \| undefined>(undefined)` |
| read | `x()` |
| write a value | `x.set(5)` |
| write from current value | `x.update(v => v + 1)` |
| bind to input | `[(ngModel)]="x"` (needs FormsModule) |
| run code on change | `effect(() => ...)` |

## Tips and traps
- Mnemonic: "open the box" = add the parentheses.
- In the template, a signal that can be undefined needs `?.`.
- A signal with no initial value does not exist: give it one (undefined counts, with the right generic).
