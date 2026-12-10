# Lesson 4 - Signals part 3: computed and linked signals
Source: Angular Signals course, part 3 (English transcript).
Transcript problems: none important. The next video (HTTP data into signals) is not received yet.

## In one line
computed = a read-only value calculated from other signals. linkedSignal = a writable signal that resets when its source changes.

## Notes

### Computed signal
- A computed signal does a computation when any of its dependent signals change.
- Example: the total = price of the selected product x quantity.
```ts
total = computed(() => (this.selectedProduct()?.price ?? 0) * this.quantity());
```
- Pass an arrow function with no parameters: `() => ...`.
- Every signal read inside is a dependency. When one changes and the value is read, the computed value is recalculated. Nobody reading it means no recalculation (it is lazy).
- Its type is `Signal`, not `WritableSignal`: read-only. You cannot set or update it, because it is calculated automatically.
- `??` is the nullish coalescing operator: if the left side is null or undefined, use the value on the right. If nothing is selected, the total is 0.
- Show it with a pipe: `{{ total() | currency }}`. The component must import CurrencyPipe in its `imports` array.

### Computed for the UI
- Free shipping above $200: turn the total's text from blue to green.
```ts
color = computed(() => (this.total() > 200 ? 'green' : 'blue'));
```
```html
<div [style.color]="color()">{{ total() | currency }}</div>
```
- Use computed for a calculation, a change in the UI, or any operation that depends on other signals. The result is read-only.

### Linked signal
- A linked signal is a WRITABLE signal that automatically resets when its dependent signals change.
- Think of a game score: it goes up as the player wins points, and resets to 0 when the game is reset.
- Problem in the sample app: change the product and the quantity stays at 7. We want it to go back to 1.
- computed will not work here: the input uses two-way binding, so the quantity must be writable.
- Solution (object form):
```ts
quantity = linkedSignal({
  source: this.selectedProduct,
  computation: (p) => 1
});
```
- `source`: the dependent signal(s). Written WITHOUT parentheses (we reference the signal, we do not read it).
- `computation`: receives the source's value and returns the new value. Re-run whenever the source changes.
- It is still writable: the user can type 4 and it stays until the product changes again.

### Two forms of linkedSignal
- Reactive function form: `score = linkedSignal<number>(() => this.reset() ? 0 : 10);`
  Use it when the function reads all the dependent signals itself.
- Object form `{ source, computation }`: the computation receives the current source value and a `previous` object with `previous.source` and `previous.value`. The generic types are required when you use `previous`.
  Use it when you need the previous source or value, or when the computation does not read the dependent signals (our example).

### computed or linkedSignal?
| | computed | linkedSignal |
|---|---|---|
| Writable | no (read-only) | yes |
| Use for | calculations (total), UI changes (color) | reset on a new selection (quantity), keep a selection when data refreshes |
| Rule | a value derived from other signals | a signal the user edits that must reset sometimes |

## Cheat-sheet
| Need | Use |
|---|---|
| value calculated from signals, read-only | `computed(() => ...)` |
| writable value that resets when a source changes | `linkedSignal({ source, computation })` |
| default when null or undefined | `??` |
| format as money | `| currency` (import CurrencyPipe) |
| bind a style to a signal | `[style.color]="color()"` |

## Tips and traps
- Computed result cannot be written. Trying set or update on it is an error.
- In `source`, no parentheses. Inside a computation, read signals with parentheses.
- A computed depends on what it reads. If nothing reads it, it does not run.
