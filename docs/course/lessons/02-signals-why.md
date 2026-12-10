# Lesson 2 - Signals part 1: what they are and why use them
Source: Angular Signals course, part 1 (English transcript).
Transcript problems: none important. The sample app is a product page (dropdown, details, reviews, total).

## In one line
A signal is a box that holds a value and notifies Angular when the value changes.

## Notes

### What is a signal?
- A signal is a container that holds a value. Unlike a normal variable, it gives a notification when it changes.
- Think of a box: you put a value in. When the value changes, the box rings a bell.
- Declare a signal and store an initial value in it, instead of a plain variable.
- Recommended way to define and manage data (state), especially when it is shown in the UI and must re-render, or used in computations that must be recalculated.
- Result: more reactive code. The app reacts to user actions and data changes.

### Why use signals? (3 reasons)
1. More reactivity.
2. Better change detection.
3. Simpler code.

### 1. Reactivity (the x, y, z example)
- With normal variables: x = 5, y = 3, z = x + y gives 8. Change x to 10: z is still 8. A normal variable is computed once, when first evaluated. It does not react.
- With signals: x and y are signals, z is a computed signal based on them. Change x to 10 and z becomes 13.
- Real case: when the user changes a quantity, or adds or deletes an item, the totals must be recalculated.

### 2. Change detection
- Change detection = Angular noticing that data changed, to update the screen.
- Without signals it relies on zone.js, a library that watches the whole app for changes. It often triggers too many updates, slows change detection down, and makes the app bigger.
- With signals, Angular handles change detection without zone.js: smaller and more responsive apps.

### 3. Simpler code
- Without signals: react to the quantity's change event and write code to recalculate the total.
- With signals: changing the quantity recalculates the total by itself. No event code needed.
- Signals are a reactive primitive: built into Angular, no third-party library. Available since Angular 16.

### What should be a signal?
| Make it a signal | Do not make it a signal |
|---|---|
| Any value in the UI that can change | Constants (a page title that never changes) |
| Any value that must recompute when another signal changes (the total) | Local values not used in the UI or in reactive computations (flags used in a local method) |
| | Events (actions that happen) |
| | Asynchronous operations such as network requests: signals are synchronous by nature |

- The result of a network request can be stored in a signal (a later video shows HTTP data going directly into signals). The request itself is not a signal.

### The sample app, signal by signal
| Item | Signal? | Why |
|---|---|---|
| list of products | yes | empty at first, filled when data arrives |
| selected product | yes | the user changes it |
| name, description, price | no | they are part of the selected product |
| quantity | yes | the user changes it |
| reviews | yes | empty at first, filled when retrieved |
| page title | no | never changes |
| total | yes (computed) | depends on price and quantity |

## Cheat-sheet
| Rule | Meaning |
|---|---|
| Value in the UI can change | make it a signal |
| Value should recompute when another signal changes | make it a signal (computed) |
| Constant, local flag, event, network request | not a signal |

## Tips and traps
- Mnemonic: signal = box that rings a bell.
- Do not turn everything into a signal. Constants stay plain variables.
- Normal variable: computed once. Computed signal: recomputed when its inputs change.
