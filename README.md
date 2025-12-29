# React State Updates – Color Picker App 🎨

This repository demonstrates **core React state update patterns** using a simple **Color Picker App** as the main example. It focuses on how to correctly update state using **functions**, **objects**, **arrays**, and **arrays of objects**—all common patterns in real-world React applications.

---

## 🚀 Project Overview

The Color Picker App allows users to:

* Select and update colors dynamically
* Manage complex state structures
* Learn best practices for immutable state updates

This project is ideal for beginners and intermediate developers preparing for **React interviews** or building **scalable frontend applications**.

---

## 📚 Topics Covered

### 1️⃣ Color Picker App 🎨

A simple UI that lets users select colors and update the background or elements dynamically using React state.

**Key Concepts:**

* `useState` hook
* Controlled components
* Event handling

---

### 2️⃣ Updater Functions 🔄

Updater functions are used when the new state depends on the previous state.

```js
setCount(prevCount => prevCount + 1);
```

**Why use updater functions?**

* Prevents stale state issues
* Essential for async state updates

---

### 3️⃣ Updating OBJECTS in State 🚗

React state objects must be updated immutably.

```js
setUser(prev => ({
  ...prev,
  age: 21
}));
```

**Best Practices:**

* Never mutate objects directly
* Always use the spread operator

---

### 4️⃣ Updating ARRAYS in State 🍎

Arrays should also be updated immutably using methods like `map`, `filter`, and spread syntax.

```js
setFruits(prev => [...prev, 'Apple']);
```

**Common Operations:**

* Add items
* Remove items
* Update items

---

### 5️⃣ Updating ARRAY of OBJECTS in State 🚘

This is a very common pattern in real-world applications (e.g., todo lists, carts, dashboards).

```js
setCars(prev =>
  prev.map(car =>
    car.id === 1 ? { ...car, color: 'red' } : car
  )
);
```

**Key Techniques:**

* `map()` for updates
* `filter()` for deletions
* Spread operator for immutability

---

## 🛠️ Technologies Used

* React.js
* JavaScript (ES6+)
* CSS

---

## 🎯 Learning Outcomes

By the end of this project, you will be able to:

* Confidently manage React state
* Apply immutable update patterns
* Avoid common React state bugs
* Write cleaner and scalable React code

---

## 📦 Getting Started

```bash
npm install
npm start
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

✨ Happy Coding & State Updating!
