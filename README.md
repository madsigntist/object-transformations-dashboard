# Object Transformations Dashboard

A vanilla JavaScript project that demonstrates how to transform object data into UI-friendly formats using core JavaScript object methods.

## What it does

The dashboard starts with a nested object representing product inventory. It provides controls to transform and display that data in multiple ways:

- View the raw object as formatted JSON
- Convert the object to a table using `Object.entries()`
- Filter and rebuild an in-stock object using `Object.fromEntries()`
- Filter and rebuild a low-stock object
- Freeze the object with `Object.freeze()` and observe mutation behavior

## Concepts covered

- `Object.entries()` — convert an object to an array of `[key, value]` pairs
- `Object.fromEntries()` — rebuild a new object from a filtered entries array
- `Object.freeze()` — lock top-level properties and test mutation in strict mode
- `filter()` and `map()` on transformed object data
- `JSON.stringify()` for formatted object display
- `try...catch` for handling errors from frozen-object mutation
- DOM rendering with `innerHTML` and `textContent`
- Event-driven UI with `addEventListener()`
- State vs derived data pattern

## Tech

- HTML5
- CSS3 (custom properties, BEM naming)
- Vanilla JavaScript (ES6+, strict mode)

## Run it

Open `index.html` in a browser. No build step or dependencies required.
