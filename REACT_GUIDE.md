# React Learning Guide - From Beginner to Advanced

## Overview

This guide covers everything you need to know about React, progressing from fundamental concepts to advanced patterns.

### Topics Covered

#### **Beginner Level**

1. Introduction to React
2. JSX Syntax
3. Components (Function & Class Components)
4. Introduction to Hooks
5. Props
6. State Management with useState
7. Event Handling
8. Conditional Rendering
9. Lists and Keys
10. Forms and Controlled Components
11. Component Lifecycle Basics

#### **Intermediate Level**

12. useEffect Hook
13. useRef Hook
14. useContext Hook and Context API
15. Custom Hooks
16. Component Composition
17. Higher-Order Components (HOCs)
18. Render Props Pattern
19. Error Boundaries
20. Code Splitting and Lazy Loading
21. React Router

#### **Advanced Level**

22. useMemo and useCallback Hooks
23. useReducer Hook
24. Performance Optimization Techniques
25. Portals
26. Refs and Forward Refs
27. Compound Components Pattern
28. State Management Libraries (Redux, Zustand)
29. Server-Side Rendering (SSR)
30. React Server Components
31. Testing React Applications

---

## 1. Introduction to React

### What is React?

React is a **JavaScript library** (not a framework) developed by Facebook (Meta) in 2013 for building user interfaces. It's specifically designed for creating interactive and dynamic web applications, particularly single-page applications (SPAs) where the page doesn't reload when users interact with it.

### Core Philosophy

React fundamentally changes how we think about building UIs by introducing a **component-based architecture** where the interface is broken down into small, reusable, and independent pieces called components. Each component manages its own state and can be composed together to build complex user interfaces.

### Key Concepts:

**1. Declarative Programming**

- Instead of telling the browser _how_ to update the UI step-by-step (imperative), you describe _what_ the UI should look like for any given state
- React efficiently updates and renders the right components when your data changes
- This makes your code more predictable and easier to debug
- Example: You declare "show a button if user is logged in" rather than writing code to manually add/remove the button

**2. Component-Based Architecture**

- Build encapsulated components that manage their own state and logic
- Components are reusable - write once, use many times
- Each component is self-contained with its own markup (JSX), logic (JavaScript), and styling
- Components can be nested inside other components to create complex UIs
- This promotes modularity and makes code easier to maintain and test

**3. Learn Once, Write Anywhere**

- Same React knowledge can be used across different platforms
- React DOM for web applications
- React Native for iOS and Android mobile apps
- React can render on the server (SSR) for better performance and SEO
- Can even use React for VR applications with React 360

### Why Use React?

**Performance**: React uses a Virtual DOM (a lightweight copy of the actual DOM) to minimize expensive DOM operations. It calculates the most efficient way to update the browser's DOM.

**Developer Experience**: Features like hot reloading, great error messages, and extensive developer tools make development faster and more enjoyable.

**Ecosystem**: Huge ecosystem with thousands of libraries, tools, and resources. Strong community support and extensive documentation.

**Industry Adoption**: Used by major companies like Facebook, Instagram, Netflix, Airbnb, and countless others. High demand for React developers in the job market.

**Flexibility**: React is just a library, not a full framework. You can integrate it into existing projects or combine it with other libraries as needed.

### Declarative vs Imperative Programming - A Real Example

To understand React's declarative nature, let's build the same feature using both approaches:

**Goal:** Create a button that shows/hides a message when clicked.

#### Imperative Approach (Vanilla JavaScript)

With imperative programming, you tell the computer **HOW** to do something, step by step:

```html
<!-- HTML -->
<button id="toggleBtn">Show Message</button>
<div id="message" style="display: none;">Hello! I'm a message.</div>

<script>
  // Imperative JavaScript
  const button = document.getElementById("toggleBtn");
  const message = document.getElementById("message");
  let isVisible = false;

  button.addEventListener("click", function () {
    // Step 1: Check current state
    if (isVisible) {
      // Step 2: If visible, hide it
      message.style.display = "none";
      // Step 3: Update button text
      button.textContent = "Show Message";
      // Step 4: Update state variable
      isVisible = false;
    } else {
      // Step 2: If hidden, show it
      message.style.display = "block";
      // Step 3: Update button text
      button.textContent = "Hide Message";
      // Step 4: Update state variable
      isVisible = true;
    }
  });
</script>
```

**What we're doing:**

- Manually selecting DOM elements
- Manually updating styles
- Manually updating button text
- Manually tracking state
- Writing explicit instructions for every step
- Directly manipulating the DOM

#### Declarative Approach (React)

With declarative programming, you tell the computer **WHAT** you want, and it figures out how:

```jsx
function MessageToggle() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide Message" : "Show Message"}
      </button>

      {isVisible && <div>Hello! I'm a message.</div>}
    </div>
  );
}
```

**What we're doing:**

- Declare what the UI should look like based on state
- React automatically updates the DOM when state changes
- No manual DOM manipulation
- No step-by-step instructions
- Just describe the UI for each state

#### Why Declarative is Better

**1. Less Code:** React example is much shorter and cleaner.

**2. Easier to Understand:** You can see the entire UI structure at once. You don't need to trace through multiple steps.

**3. Fewer Bugs:** You can't forget to update something because React handles all updates automatically.

**4. Predictable:** Same state always produces same UI. In imperative code, you might forget to update the button text or message visibility.

**5. Easier to Maintain:** To add a feature (like counting clicks), you just add state and use it in your JSX. In imperative code, you'd need to add more manual DOM updates.

#### Key Takeaway

- **Imperative**: "Computer, do this, then do that, then do this other thing..."
- **Declarative**: "Computer, here's what I want the UI to look like. You figure out how to make it happen."

React handles all the complex DOM updates, so you can focus on **what** your UI should look like, not **how** to update it.

---

## 2. JSX Syntax

### What is JSX?

JSX (JavaScript XML) is a **syntax extension** for JavaScript that lets you write HTML-like code directly in your JavaScript files. While it looks like HTML, it's actually syntactic sugar that gets transformed into regular JavaScript function calls.

### Why JSX?

**1. Readability**: JSX makes it much easier to visualize the structure of your UI. Compare:

```javascript
// Without JSX (pure JavaScript)
React.createElement(
  "div",
  { className: "container" },
  React.createElement("h1", null, "Hello"),
  React.createElement("p", null, "Welcome to React"),
);

// With JSX
<div className="container">
  <h1>Hello</h1>
  <p>Welcome to React</p>
</div>;
```

**2. Co-location**: Keeps markup and logic together in the same file, which makes sense since they're tightly coupled in component-based architecture.

**3. Power of JavaScript**: You can use the full power of JavaScript within your markup using curly braces `{}`.

### How JSX Works

JSX is **not valid JavaScript**. Before your code runs, a tool like Babel transforms JSX into regular JavaScript:

```jsx
// You write this JSX:
<h1>Hello, {name}!</h1>;

// Babel transforms it to:
React.createElement("h1", null, "Hello, ", name, "!");
```

### JSX is NOT HTML

While JSX looks like HTML, there are important differences:

- Use `className` instead of `class` (because `class` is a reserved word in JavaScript)
- Use `htmlFor` instead of `for` in labels
- All tags must be closed, including self-closing tags like `<img />` and `<input />`
- Attribute names use camelCase: `onClick`, `onChange`, `tabIndex`
- Style attribute accepts a JavaScript object, not a string: `style={{ color: 'red' }}`

```jsx
// Basic JSX
const element = <h1>Hello, World!</h1>;

// JSX with expressions
const name = "Sarah";
const greeting = <h1>Hello, {name}!</h1>;

// JSX with attributes
const image = <img src="avatar.png" alt="Profile" />;

// JSX with children
const card = (
  <div className="card">
    <h2>Title</h2>
    <p>This is a description</p>
  </div>
);

// JSX expressions
const price = 99.99;
const element = <p>Price: ${price * 1.2}</p>;
```

**Important JSX Rules:**

1. **Single Root Element**: Every component must return a single root element. If you need multiple elements, wrap them in a parent `<div>` or use Fragments `<>...</>`

```jsx
// ❌ Wrong - Multiple root elements
return (
  <h1>Title</h1>
  <p>Paragraph</p>
);

// ✅ Correct - Single root with div
return (
  <div>
    <h1>Title</h1>
    <p>Paragraph</p>
  </div>
);

// ✅ Correct - Using Fragment (no extra DOM node)
return (
  <>
    <h1>Title</h1>
    <p>Paragraph</p>
  </>
);
```

2. **Close All Tags**: In HTML, some tags like `<img>` or `<input>` don't need closing tags. In JSX, all tags must be explicitly closed.

```jsx
// ❌ Wrong
<img src="photo.jpg">
<input type="text">

// ✅ Correct
<img src="photo.jpg" />
<input type="text" />
```

3. **JavaScript in JSX**: Use curly braces `{}` to embed any JavaScript expression

```jsx
const name = "Alice";
const age = 25;

return (
  <div>
    <h1>{name}</h1>
    <p>Age: {age + 5}</p>
    <p>Calculation: {2 + 2}</p>
    <p>Time: {new Date().toLocaleTimeString()}</p>
  </div>
);
```

4. **Comments in JSX**: Use JavaScript-style comments inside curly braces

```jsx
return (
  <div>
    {/* This is a comment in JSX */}
    <h1>Hello</h1>
  </div>
);
```

---

## 3. Components (Function & Class Components)

### What are Components?

Components are the **fundamental building blocks** of React applications. Think of them as custom, reusable HTML elements that you create. A component is essentially a JavaScript function or class that returns JSX (what should be displayed on the screen).

### Why Components?

**1. Reusability**: Write a component once, use it multiple times throughout your application

```jsx
// Define once
function Button({ text }) {
  return <button>{text}</button>;
}

// Use many times
<Button text="Save" />
<Button text="Cancel" />
<Button text="Submit" />
```

**2. Modularity**: Break complex UIs into smaller, manageable pieces

```jsx
// Instead of one giant file, split into components:
<App>
  <Header />
  <Sidebar />
  <MainContent>
    <ArticleList />
  </MainContent>
  <Footer />
</App>
```

**3. Maintainability**: Each component handles its own logic, making code easier to understand and update

**4. Testability**: Small, focused components are easier to test in isolation

### Component Types

React has two types of components: **Function Components** (modern, recommended) and **Class Components** (legacy, but still used in older codebases).

### Function Components (Modern Approach)

Function components are **JavaScript functions** that return JSX. With React Hooks (introduced in React 16.8), function components can do everything class components can do, but with simpler, more readable code.

**Why Function Components?**

- Simpler and more concise
- Easier to read and test
- Better performance (slightly)
- Hooks provide powerful features
- Less boilerplate code
- No need to worry about `this` keyword

### Function Components (Modern Approach)

```jsx
// Simple function component
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

// Arrow function component
const Greeting = ({ name, age }) => {
  return (
    <div>
      <h2>Welcome, {name}!</h2>
      <p>Age: {age}</p>
    </div>
  );
};

// Using the component
function App() {
  return (
    <div>
      <Welcome name="John" />
      <Greeting name="Alice" age={25} />
    </div>
  );
}
```

### Class Components (Legacy)

```jsx
import React, { Component } from "react";

class Welcome extends Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

---

## 4. Introduction to Hooks

### What are Hooks?

Hooks are **special functions** that let you "hook into" React features from function components. They were introduced in React 16.8 (February 2019) and revolutionized how we write React components.

**Before Hooks:**

- Only class components could have state and lifecycle methods
- Function components were "dumb" - just for rendering UI
- Had to convert function components to classes when needing state
- Complex components became hard to understand with lifecycle methods

**After Hooks:**

- Function components can have state, effects, context, and more
- Simpler code - no need for `this` keyword or binding methods
- Reuse stateful logic between components (custom hooks)
- Split complex components by functionality, not lifecycle

### Why Hooks?

**1. Simpler Code**

```jsx
// Class component - verbose
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.handleClick}>{this.state.count}</button>;
  }
}

// Function component with hooks - concise
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

**2. Logic Reusability**

With hooks, you can extract stateful logic into custom hooks and reuse it across components without changing the component hierarchy.

**3. Better Code Organization**

Related code stays together instead of being split across lifecycle methods.

### Common Built-in Hooks

React provides several built-in hooks:

**Basic Hooks:**

- `useState` - Add state to function components
- `useEffect` - Perform side effects (data fetching, subscriptions, DOM updates)
- `useContext` - Access React context values

**Additional Hooks:**

- `useReducer` - Alternative to useState for complex state logic
- `useCallback` - Memoize functions to prevent unnecessary re-renders
- `useMemo` - Memoize expensive calculations
- `useRef` - Create mutable references that persist across renders
- `useLayoutEffect` - Like useEffect but fires synchronously after DOM mutations
- `useImperativeHandle` - Customize ref values
- `useDebugValue` - Display custom labels in React DevTools

### Rules of Hooks

**These rules are critical and must be followed:**

**Rule 1: Only Call Hooks at the Top Level**

Don't call hooks inside loops, conditions, or nested functions. This ensures hooks are called in the same order each render.

```jsx
// ❌ Wrong - Hook inside condition
function Component() {
  if (condition) {
    const [state, setState] = useState(0); // Error!
  }
}

// ✅ Correct - Hook at top level
function Component() {
  const [state, setState] = useState(0);
  if (condition) {
    // Use state here
  }
}
```

**Rule 2: Only Call Hooks from React Functions**

Call hooks from:

- React function components
- Custom hooks (functions starting with "use")

Don't call from:

- Regular JavaScript functions
- Class components

```jsx
// ❌ Wrong - Hook in regular function
function regularFunction() {
  const [state, setState] = useState(0); // Error!
}

// ✅ Correct - Hook in React component
function Component() {
  const [state, setState] = useState(0);
}

// ✅ Correct - Hook in custom hook
function useCustomHook() {
  const [state, setState] = useState(0);
  return state;
}
```

### Understanding Hook Basics

Before diving into specific hooks, understand these concepts:

**1. Hooks are Functions**
They're just JavaScript functions, but with special behavior when called inside React components.

**2. Hooks Preserve Values Between Renders**
State values from `useState` persist across re-renders. The component function runs multiple times, but hooks remember their values.

**3. Hooks Return Arrays or Values**
Most hooks return multiple values (usually as arrays) that you destructure:

```jsx
const [value, setValue] = useState(0);
//     ↑        ↑
//   current  updater
```

**4. Hook Names Start with "use"**
This is a convention that helps identify hooks and enables linting tools to verify rules.

### Your First Hook: useState

The most commonly used hook is `useState`, which you'll learn in detail in the next section. It allows function components to have their own state:

```jsx
import { useState } from "react";

function Example() {
  // Declare state variable
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}
```

### Custom Hooks

You can create your own hooks to reuse stateful logic:

```jsx
// Custom hook for form input
function useInput(initialValue) {
  const [value, setValue] = useState(initialValue);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return [value, handleChange];
}

// Using the custom hook
function Form() {
  const [name, setName] = useInput("");
  const [email, setEmail] = useInput("");

  return (
    <form>
      <input value={name} onChange={setName} />
      <input value={email} onChange={setEmail} />
    </form>
  );
}
```

### Key Takeaways

- Hooks let function components use React features (state, effects, etc.)
- Always call hooks at the top level of your component
- Hook names must start with "use"
- Hooks make code simpler and more reusable
- You can create custom hooks to share logic between components
- Most modern React code uses hooks instead of class components

---

## 5. Props

### What are Props?

Props (short for "properties") are **arguments passed to React components**, similar to how you pass arguments to JavaScript functions. They allow you to pass data from a parent component to a child component, making components dynamic and reusable.

### Key Characteristics of Props

**1. Read-Only (Immutable)**

- Props are **immutable** - a component can never modify its own props
- Think of props as function parameters - you wouldn't expect a function to modify its parameters
- This ensures predictable behavior and easier debugging
- If you need to modify data, use state instead

```jsx
// ❌ Wrong - Never modify props
function Component({ value }) {
  value = value + 1; // Don't do this!
  return <div>{value}</div>;
}

// ✅ Correct - Use state for mutable data
function Component({ initialValue }) {
  const [value, setValue] = useState(initialValue);
  return (
    <div>
      {value}
      <button onClick={() => setValue(value + 1)}>Increment</button>
    </div>
  );
}
```

**2. Unidirectional Data Flow**

- Data flows in **one direction**: from parent to child
- Parent components pass data down to children via props
- Children cannot directly modify parent data
- This makes the data flow predictable and easier to understand

**3. Any Data Type**

- Props can be any JavaScript value: strings, numbers, booleans, arrays, objects, functions, even other components

```jsx
<Component
  title="Hello" // string
  count={42} // number
  isActive={true} // boolean
  items={[1, 2, 3]} // array
  user={{ name: "John" }} // object
  onClick={() => {}} // function
  icon={<Icon />} // component
/>
```

### Why Props?

**1. Reusability**: Same component, different data

```jsx
function UserCard({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

// Same component, different props
<UserCard name="Alice" role="Developer" />
<UserCard name="Bob" role="Designer" />
```

**2. Configuration**: Props let you configure how a component behaves

```jsx
<Button size="large" color="blue" disabled={false} />
<Button size="small" color="red" disabled={true} />
```

**3. Communication**: Parents can pass callback functions to children to handle events

```jsx
function Parent() {
  const handleClick = () => alert("Button clicked!");
  return <ChildButton onClick={handleClick} />;
}

function ChildButton({ onClick }) {
  return <button onClick={onClick}>Click Me</button>;
}
```

```jsx
// Parent component passing props
function App() {
  return (
    <UserProfile
      name="John Doe"
      age={30}
      email="john@example.com"
      isActive={true}
    />
  );
}

// Child component receiving props
function UserProfile({ name, age, email, isActive }) {
  return (
    <div className="profile">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <span>{isActive ? "🟢 Active" : "🔴 Inactive"}</span>
    </div>
  );
}

// Props with default values
function Button({ text = "Click Me", type = "primary" }) {
  return <button className={type}>{text}</button>;
}

// Props validation with PropTypes
import PropTypes from "prop-types";

UserProfile.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  email: PropTypes.string,
  isActive: PropTypes.bool,
};
```

---

## 6. State Management with useState

### What is State?

State is **data that can change over time** within a component. Unlike props (which are passed from outside and read-only), state is managed internally by the component and can be updated. When state changes, React automatically re-renders the component to reflect the new state.

### Props vs State

| Props                                  | State                        |
| -------------------------------------- | ---------------------------- |
| Passed from parent                     | Managed internally           |
| Read-only (immutable)                  | Can be changed               |
| Come from outside                      | Lives inside component       |
| Cause re-render when changed by parent | Cause re-render when updated |

### Why Do We Need State?

Without state, components would be static - they'd always display the same thing. State makes components **interactive and dynamic**.

**Examples of what needs state:**

- Form inputs (what the user types)
- Toggle states (menu open/closed, checkbox checked/unchecked)
- Data from APIs (loading state, fetched data, errors)
- Timers and counters
- Current view (which tab is active, which modal is open)

### The useState Hook

`useState` is a **React Hook** that lets you add state to function components. Before hooks, only class components could have state.

**Syntax:**

```jsx
const [stateVariable, setStateFunction] = useState(initialValue);
```

**What does it return?**
An array with exactly two elements:

1. **Current state value** - the current value of the state
2. **Setter function** - a function to update the state

**How it works:**

```jsx
import { useState } from "react";

function Counter() {
  // Declare state variable 'count' with initial value 0
  const [count, setCount] = useState(0);
  //     ↑          ↑            ↑
  //   current    setter    initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### Important State Concepts

**1. State Updates Trigger Re-renders**

- When you call the setter function, React re-renders the component
- The component function runs again with the new state value
- React updates the DOM to reflect changes

**2. State Updates are Asynchronous**

```jsx
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  console.log(count); // Still shows old value!
  // State updates are batched and applied later
}
```

**3. Functional Updates**
When new state depends on previous state, use the functional form:

```jsx
// ❌ Can be unreliable if called multiple times
setCount(count + 1);

// ✅ Always use previous value correctly
setCount((prevCount) => prevCount + 1);
```

**4. State is Isolated**

- Each component instance has its own state
- If you render the same component twice, they have separate states

```jsx
function App() {
  return (
    <>
      <Counter /> {/* Has its own count state */}
      <Counter /> {/* Has separate count state */}
    </>
  );
}
```

```jsx
import { useState } from "react";

// Simple counter example
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Multiple state variables
function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);

  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
      />
    </form>
  );
}

// Object state
function UserForm() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: 0,
  });

  const handleChange = (field, value) => {
    setUser((prevUser) => ({
      ...prevUser,
      [field]: value,
    }));
  };

  return (
    <form>
      <input
        value={user.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      <input
        value={user.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />
    </form>
  );
}
```

---

## 7. Event Handling

### What is Event Handling?

Event handling is how you respond to **user interactions** like clicks, typing, hovering, form submissions, etc. React's event system is similar to handling events in regular HTML/JavaScript, but with some important differences.

### React Events vs DOM Events

**Similarities:**

- Same event types (click, change, submit, etc.)
- Event object with similar properties
- Can prevent default behavior with `preventDefault()`

**Differences:**

| DOM Events                | React Events              |
| ------------------------- | ------------------------- |
| `onclick`                 | `onClick` (camelCase)     |
| `onchange`                | `onChange`                |
| String: `"handleClick()"` | Function: `{handleClick}` |
| `return false` to prevent | `event.preventDefault()`  |

### How React Events Work

**1. Synthetic Events**

- React wraps native browser events in a **SyntheticEvent** wrapper
- Provides consistent API across all browsers
- Same properties and methods as native events
- Performance optimized through event delegation

**2. Event Naming**

- All React events use **camelCase** naming convention
- Examples: `onClick`, `onChange`, `onSubmit`, `onMouseEnter`, `onKeyPress`

**3. Event Handlers**

- Pass **function references**, not function calls

```jsx
// ❌ Wrong - calls function immediately
<button onClick={handleClick()}>Click</button>

// ✅ Correct - passes function reference
<button onClick={handleClick}>Click</button>

// ✅ Also correct - arrow function to call with parameters
<button onClick={() => handleClick('param')}>Click</button>
```

### Common Events

**Mouse Events:**

- `onClick` - element is clicked
- `onDoubleClick` - element is double-clicked
- `onMouseEnter` - mouse pointer enters element
- `onMouseLeave` - mouse pointer leaves element
- `onMouseMove` - mouse moves over element
- `onMouseDown` / `onMouseUp` - mouse button pressed/released

**Keyboard Events:**

- `onKeyDown` - key is pressed down
- `onKeyUp` - key is released
- `onKeyPress` - key is pressed (deprecated, use onKeyDown)

**Form Events:**

- `onChange` - input value changes (fires on every keystroke)
- `onSubmit` - form is submitted
- `onFocus` - element receives focus
- `onBlur` - element loses focus

**Other Events:**

- `onScroll` - element is scrolled
- `onDrag`, `onDrop` - drag and drop
- `onLoad` - resource finishes loading

### Event Object

Event handlers automatically receive an **event object** as their first parameter:

```jsx
function handleChange(event) {
  console.log(event.target.value); // The input's current value
  console.log(event.target.name); // The input's name attribute
  console.log(event.type); // Event type: 'change'
}

<input onChange={handleChange} />;
```

**Common Event Properties:**

- `event.target` - the element that triggered the event
- `event.currentTarget` - the element with the event handler
- `event.preventDefault()` - prevent default browser behavior
- `event.stopPropagation()` - stop event from bubbling up
- `event.key` - which key was pressed (for keyboard events)
- `event.clientX`, `event.clientY` - mouse coordinates

### Best Practices

**1. Use Descriptive Handler Names**

```jsx
// ✅ Good - clear purpose
(handleSubmit, handleInputChange, handleDeleteUser);

// ❌ Less clear
(handle1, doStuff, clickFunction);
```

**2. Define Handlers Inside Component**

```jsx
function MyComponent() {
  // Handler has access to component's props and state
  const handleClick = () => {
    // Do something
  };

  return <button onClick={handleClick}>Click</button>;
}
```

**3. Prevent Default When Needed**

```jsx
function Form() {
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent page reload
    // Handle form submission
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

```jsx
function EventExamples() {
  // Click event
  const handleClick = () => {
    alert("Button clicked!");
  };

  // Event with parameters
  const handleClickWithParam = (message) => {
    alert(message);
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  // Input change
  const handleChange = (e) => {
    console.log("Input value:", e.target.value);
  };

  // Keyboard events
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      console.log("Enter key pressed");
    }
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>

      <button onClick={() => handleClickWithParam("Hello!")}>
        Click with Param
      </button>

      <form onSubmit={handleSubmit}>
        <input onChange={handleChange} onKeyPress={handleKeyPress} />
        <button type="submit">Submit</button>
      </form>

      <div
        onMouseEnter={() => console.log("Mouse entered")}
        onMouseLeave={() => console.log("Mouse left")}
      >
        Hover over me
      </div>
    </div>
  );
}
```

---

## 8. Conditional Rendering

### What is Conditional Rendering?

Conditional rendering is the practice of **displaying different UI elements based on certain conditions**. Just like using if-else statements in JavaScript, you can create components that render different content depending on the application's state, props, or other conditions.

### Why Conditional Rendering?

**Real-world scenarios:**

- Show "Login" button if user is logged out, "Logout" if logged in
- Display loading spinner while data is being fetched
- Show error message if something goes wrong
- Render different content for different user roles (admin vs regular user)
- Display "No results found" when search returns empty
- Show/hide modal dialogs, menus, tooltips

### Methods of Conditional Rendering

React gives you multiple ways to conditionally render content. Choose based on your specific use case.

### 1. If-Else Statements

**When to use:** When you need to render completely different components based on a condition.

```jsx
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  } else {
    return <h1>Please sign in.</h1>;
  }
}

// Or with early return
function Greeting({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <h1>Please sign in.</h1>;
  }
  return <h1>Welcome back!</h1>;
}
```

### 2. Ternary Operator (? :)

**When to use:** For simple either/or rendering, especially inline within JSX.

```jsx
function Greeting({ isLoggedIn }) {
  return (
    <div>{isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign in.</h1>}</div>
  );
}

// Short inline version
function Button({ isLoggedIn }) {
  return <button>{isLoggedIn ? "Logout" : "Login"}</button>;
}
```

**Pros:** Concise, inline, good for simple conditions
**Cons:** Can become hard to read with nested conditions

### 3. Logical AND Operator (&&)

**When to use:** When you want to render something only if a condition is true (no else case).

```jsx
function Notification({ hasNotifications, count }) {
  return (
    <div>
      <span>🔔</span>
      {hasNotifications && <span className="badge">{count}</span>}
      {/* Badge only shows when hasNotifications is true */}
    </div>
  );
}
```

**How it works:**

- JavaScript evaluates: `condition && expression`
- If condition is false, React renders nothing
- If condition is true, React renders the expression

**⚠️ Warning:** Be careful with numbers!

```jsx
// ❌ Dangerous - renders "0" if count is 0
{
  count && <div>{count} items</div>;
}

// ✅ Safe - explicit boolean check
{
  count > 0 && <div>{count} items</div>;
}
```

### 4. Element Variables

**When to use:** For complex rendering logic with multiple conditions.

```jsx
function Dashboard({ status }) {
  let content;

  if (status === "loading") {
    content = <Spinner />;
  } else if (status === "error") {
    content = <ErrorMessage />;
  } else if (status === "success") {
    content = <DataDisplay />;
  } else {
    content = <EmptyState />;
  }

  return <div>{content}</div>;
}
```

### 5. Switch Statement

**When to use:** Multiple distinct conditions (more than 2-3).

```jsx
function StatusIcon({ status }) {
  let icon;

  switch (status) {
    case "success":
      icon = "✅";
      break;
    case "error":
      icon = "❌";
      break;
    case "warning":
      icon = "⚠️";
      break;
    default:
      icon = "ℹ️";
  }

  return <span>{icon}</span>;
}
```

### Rendering Nothing

To render nothing, return `null`:

```jsx
function Warning({ show, message }) {
  if (!show) {
    return null; // Render nothing
  }

  return <div className="warning">{message}</div>;
}
```

### Common Patterns

**Loading States:**

```jsx
function DataComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  if (loading) return <Spinner />;
  if (error) return <Error message={error} />;
  if (!data) return <NoData />;

  return <DataDisplay data={data} />;
}
```

**Authentication:**

```jsx
function App({ user }) {
  return <div>{user ? <Dashboard user={user} /> : <LoginPage />}</div>;
}
```

**Feature Flags:**

```jsx
function App({ features }) {
  return (
    <div>
      {features.newDesign && <NewHeader />}
      {features.chatSupport && <ChatWidget />}
      <MainContent />
    </div>
  );
}
```

```jsx
function ConditionalExamples({ isLoggedIn, user, role }) {
  // Using if-else
  if (!isLoggedIn) {
    return <LoginButton />;
  }
  return <LogoutButton />;

  // Ternary operator
  return <div>{isLoggedIn ? <Dashboard /> : <Login />}</div>;

  // Logical AND operator
  return (
    <div>
      {isLoggedIn && <WelcomeMessage user={user} />}
      {user.isAdmin && <AdminPanel />}
    </div>
  );

  // Multiple conditions
  return (
    <div>
      {role === "admin" ? (
        <AdminDashboard />
      ) : role === "user" ? (
        <UserDashboard />
      ) : (
        <GuestDashboard />
      )}
    </div>
  );

  // Using variables
  let content;
  if (isLoggedIn) {
    content = <Dashboard />;
  } else {
    content = <Login />;
  }
  return <div>{content}</div>;
}

// Practical example: User status
function UserStatus({ status }) {
  return (
    <div>
      {status === "online" && <span>🟢 Online</span>}
      {status === "away" && <span>🟡 Away</span>}
      {status === "offline" && <span>🔴 Offline</span>}
    </div>
  );
}
```

---

## 9. Lists and Keys

### What are Lists?

In React, rendering lists means displaying multiple similar components from an array of data. This is one of the most common patterns in React applications - whether it's a list of users, products, blog posts, or any collection of data.

### Why Lists?

**Real-world use cases:**

- Display search results
- Show user profiles or comments
- Render navigation menu items
- Display shopping cart items
- Show social media feeds
- List notifications or messages

### Rendering Lists with .map()

The `.map()` method is the standard way to transform an array of data into an array of JSX elements.

**Basic pattern:**

```jsx
const items = ["Apple", "Banana", "Orange"];

return (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);
```

### What are Keys?

Keys are **special attributes** you must include when creating lists of elements. They help React identify which items have changed, been added, or been removed.

### Why Keys Matter

**Without keys**, React doesn't know which items in a list correspond to which DOM elements. This can cause:

- Performance issues
- Bugs with component state
- Incorrect behavior with form inputs
- Items rendering in wrong order

**With keys**, React can:

- Efficiently update only changed items
- Preserve component state correctly
- Minimize DOM manipulations
- Maintain correct order and identity

### Key Rules

**1. Keys Must Be Unique Among Siblings**

```jsx
// ✅ Correct - each key is unique
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

users.map((user) => <div key={user.id}>{user.name}</div>);
```

**2. Keys Must Be Stable**

- Use IDs from your data (best option)
- Don't use random values (changes every render)
- Avoid array index when items can be reordered, added, or removed

```jsx
// ❌ Avoid - index as key (problematic if list changes)
items.map((item, index) => <div key={index}>{item}</div>);

// ✅ Preferred - stable ID
items.map((item) => <div key={item.id}>{item.name}</div>);
```

**3. Keys Don't Need to Be Globally Unique**

- Only unique among siblings in the same list
- Different lists can reuse the same key values

### When Index as Key is Okay

Using index as key is acceptable when:

- Items never reordered
- Items never added/removed
- List is static (doesn't change)
- Items have no unique IDs

### Common Patterns

```jsx
// Basic list rendering
function FruitList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

// List with objects and unique keys
function UserList() {
  const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 },
  ];

  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p>Age: {user.age}</p>
        </div>
      ))}
    </div>
  );
}

// List with component extraction
function TodoItem({ todo }) {
  return (
    <li>
      <input type="checkbox" checked={todo.completed} />
      <span>{todo.title}</span>
    </li>
  );
}

function TodoList() {
  const todos = [
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "Build a project", completed: false },
    { id: 3, title: "Master hooks", completed: false },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
```

**Important:** Always use unique and stable keys (preferably IDs) rather than array indices when possible.

---

## 10. Forms and Controlled Components

### What are Forms in React?

Forms are how users input data in web applications. In React, form elements like `<input>`, `<textarea>`, and `<select>` can be handled in two ways: **controlled** or **uncontrolled**. Controlled components are the React way and recommended approach.

### Controlled vs Uncontrolled Components

**Controlled Components:**

- Form data is handled by **React state**
- Input value is controlled by React
- React state is the "single source of truth"
- Value is set via `value` prop
- Changes handled via `onChange` event

**Uncontrolled Components:**

- Form data is handled by the **DOM itself**
- React doesn't control the value
- Use `ref` to access DOM value
- More like traditional HTML forms

### Why Controlled Components?

**Benefits:**

1. **Single Source of Truth**: State always reflects current input value
2. **Validation**: Easy to validate on every change
3. **Dynamic Updates**: Can modify/format input as user types
4. **Conditional Logic**: Enable/disable submit based on input
5. **Multiple Inputs**: Easy to manage complex forms
6. **Debugging**: Can inspect state in React DevTools

### How Controlled Components Work

**The Pattern:**

1. Store input value in state
2. Display that state value in the input
3. Update state when input changes
4. Input always shows what's in state

```jsx
function TextInput() {
  const [value, setValue] = useState("");
  //              ↑ state
  return (
    <input
      value={value} // ← show state
      onChange={(e) => setValue(e.target.value)} // ← update state
    />
  );
}
```

**This creates a loop:**

1. User types in input
2. `onChange` fires
3. State updates
4. Component re-renders
5. Input shows new state value

### Common Form Patterns

**1. Text Inputs**

```jsx
const [name, setName] = useState("");

<input
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
  placeholder="Enter name"
/>;
```

**2. Textareas**

```jsx
const [message, setMessage] = useState("");

<textarea
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  rows={4}
/>;
```

**3. Checkboxes**

```jsx
const [agreed, setAgreed] = useState(false);

<input
  type="checkbox"
  checked={agreed} // Note: 'checked' not 'value'
  onChange={(e) => setAgreed(e.target.checked)}
/>;
```

**4. Radio Buttons**

```jsx
const [size, setSize] = useState("medium");

<input
  type="radio"
  value="small"
  checked={size === "small"}
  onChange={(e) => setSize(e.target.value)}
/>;
```

**5. Select Dropdowns**

```jsx
const [country, setCountry] = useState("");

<select value={country} onChange={(e) => setCountry(e.target.value)}>
  <option value="">Select...</option>
  <option value="us">USA</option>
  <option value="uk">UK</option>
</select>;
```

### Form Validation

Controlled components make validation easy:

```jsx
const [email, setEmail] = useState("");
const [error, setError] = useState("");

const handleChange = (e) => {
  const value = e.target.value;
  setEmail(value);

  // Validate on every change
  if (!value.includes("@")) {
    setError("Invalid email");
  } else {
    setError("");
  }
};
```

### Form Submission

**Always prevent default:**

```jsx
const handleSubmit = (e) => {
  e.preventDefault(); // Prevent page reload!

  // Process form data
  console.log({ name, email });

  // Maybe send to API
  // Maybe clear form
  // Maybe show success message
};

<form onSubmit={handleSubmit}>
  {/* inputs */}
  <button type="submit">Submit</button>
</form>;
```

### Managing Multiple Inputs

**Object state for multiple fields:**

```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  age: ''
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};

<input name="name" value={formData.name} onChange={handleChange} />
<input name="email" value={formData.email} onChange={handleChange} />
<input name="age" value={formData.age} onChange={handleChange} />
```

```jsx
import { useState } from "react";

// Simple controlled form
function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data:", formData);
    // Submit to API
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Message"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Form with validation
function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!email.includes("@")) {
      newErrors.email = "Invalid email address";
    }

    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      console.log("Form is valid");
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      <button type="submit">Sign Up</button>
    </form>
  );
}

// Checkboxes and radio buttons
function PreferencesForm() {
  const [preferences, setPreferences] = useState({
    newsletter: false,
    notifications: true,
    theme: "light",
  });

  return (
    <form>
      <label>
        <input
          type="checkbox"
          checked={preferences.newsletter}
          onChange={(e) =>
            setPreferences((prev) => ({
              ...prev,
              newsletter: e.target.checked,
            }))
          }
        />
        Subscribe to newsletter
      </label>

      <div>
        <label>
          <input
            type="radio"
            value="light"
            checked={preferences.theme === "light"}
            onChange={(e) =>
              setPreferences((prev) => ({
                ...prev,
                theme: e.target.value,
              }))
            }
          />
          Light
        </label>
        <label>
          <input
            type="radio"
            value="dark"
            checked={preferences.theme === "dark"}
            onChange={(e) =>
              setPreferences((prev) => ({
                ...prev,
                theme: e.target.value,
              }))
            }
          />
          Dark
        </label>
      </div>
    </form>
  );
}
```

---

## 11. Component Lifecycle Basics

### What is Component Lifecycle?

A component's lifecycle is the **series of phases** a component goes through from creation to removal. Understanding lifecycle helps you know when to perform certain actions like fetching data, setting up subscriptions, or cleaning up resources.

### The Three Lifecycle Phases

**1. Mounting** - Component is created and inserted into the DOM

- Component function/constructor runs
- Initial render happens
- Component appears on screen

**2. Updating** - Component re-renders due to changes

- Props change
- State changes
- Parent re-renders
- Force update called

**3. Unmounting** - Component is removed from the DOM

- User navigates away
- Conditional rendering hides it
- Parent component unmounts
- Component is destroyed

### Lifecycle with Hooks (Modern)

With function components, we use the **useEffect hook** to handle lifecycle events.

### useEffect Basics

`useEffect` lets you perform **side effects** in function components. Side effects are anything that affects something outside the component:

- Fetching data from an API
- Setting up subscriptions
- Manually changing the DOM
- Setting timers
- Logging

**Syntax:**

```jsx
useEffect(() => {
  // Effect code here

  return () => {
    // Cleanup code here (optional)
  };
}, [dependencies]);
```

### Three useEffect Patterns

**1. Run Once on Mount** (empty dependency array)

```jsx
useEffect(() => {
  console.log("Component mounted!");
  // Runs once when component appears

  return () => {
    console.log("Component will unmount!");
    // Runs once when component disappears
  };
}, []); // Empty array = run once
```

**Use cases:** Fetch initial data, set up subscriptions, initialize third-party libraries

**2. Run on Every Render** (no dependency array)

```jsx
useEffect(() => {
  console.log("Component rendered!");
  // Runs after every render
});
// No array = run always
```

**Use cases:** Rarely needed, usually a performance issue

**3. Run When Dependencies Change**

```jsx
useEffect(() => {
  console.log("Count changed:", count);
  // Runs when 'count' changes
}, [count]); // Runs when count changes
```

**Use cases:** React to specific state/prop changes, refetch data when ID changes

### Cleanup Functions

The **return function** from useEffect is for cleanup. It runs:

- Before the component unmounts
- Before the effect runs again (if dependencies changed)

**Why cleanup?**

- Prevent memory leaks
- Cancel ongoing requests
- Remove event listeners
- Clear timers
- Close connections

**Examples:**

```jsx
// Timer cleanup
useEffect(() => {
  const timer = setInterval(() => {
    console.log("tick");
  }, 1000);

  return () => clearInterval(timer); // Cleanup!
}, []);

// Event listener cleanup
useEffect(() => {
  const handleResize = () => {
    console.log("resized");
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize); // Cleanup!
  };
}, []);

// Subscription cleanup
useEffect(() => {
  const subscription = api.subscribe();

  return () => subscription.unsubscribe(); // Cleanup!
}, []);
```

### Common Lifecycle Scenarios

**Fetch data on mount:**

```jsx
useEffect(() => {
  async function fetchData() {
    const response = await fetch("/api/data");
    const data = await response.json();
    setData(data);
  }

  fetchData();
}, []); // Run once
```

**Update when prop changes:**

```jsx
useEffect(() => {
  // Fetch new user data when userId changes
  fetchUser(userId);
}, [userId]); // Run when userId changes
```

**Sync with external system:**

```jsx
useEffect(() => {
  // Update document title
  document.title = `Count: ${count}`;
}, [count]); // Update when count changes
```

### Important Rules

**1. Don't Forget Dependencies**

```jsx
// ❌ Wrong - missing dependency
useEffect(() => {
  console.log(count); // Uses count but doesn't list it
}, []);

// ✅ Correct - include all dependencies
useEffect(() => {
  console.log(count);
}, [count]);
```

**2. Don't Call Hooks Conditionally**

```jsx
// ❌ Wrong
if (condition) {
  useEffect(() => {
    /* ... */
  });
}

// ✅ Correct
useEffect(() => {
  if (condition) {
    // conditional logic inside
  }
}, [condition]);
```

```jsx
import { useState, useEffect } from "react";

// Lifecycle phases with hooks
function LifecycleDemo() {
  const [count, setCount] = useState(0);

  // Component Mount (runs once)
  useEffect(() => {
    console.log("Component mounted");

    // Component Unmount (cleanup)
    return () => {
      console.log("Component will unmount");
    };
  }, []);

  // Component Update (runs on count change)
  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]);

  // Every render
  useEffect(() => {
    console.log("Component rendered");
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

---

## 12. useEffect Hook

Handle side effects like data fetching, subscriptions, or manually changing the DOM.

```jsx
import { useState, useEffect } from "react";

// Data fetching
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.example.com/users/${userId}`);
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]); // Re-fetch when userId changes

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}

// Timer example with cleanup
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup function
    return () => clearInterval(interval);
  }, []);

  return <div>Seconds: {seconds}</div>;
}

// Event listener example
function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>
      Mouse position: {position.x}, {position.y}
    </div>
  );
}

// Document title update
function PageTitle({ title }) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return <h1>{title}</h1>;
}
```

---

## 13. useRef Hook

Access DOM elements directly or store mutable values that don't trigger re-renders.

```jsx
import { useRef, useState, useEffect } from "react";

// Focus input on mount
function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} placeholder="Auto-focused" />;
}

// Store previous value
function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();

  useEffect(() => {
    prevCountRef.current = count;
  });

  const prevCount = prevCountRef.current;

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Video player controls
function VideoPlayer() {
  const videoRef = useRef(null);

  const play = () => videoRef.current.play();
  const pause = () => videoRef.current.pause();
  const reset = () => {
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <div>
      <video ref={videoRef} src="video.mp4" />
      <button onClick={play}>Play</button>
      <button onClick={pause}>Pause</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// Measuring DOM elements
function MeasureElement() {
  const divRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (divRef.current) {
      setDimensions({
        width: divRef.current.offsetWidth,
        height: divRef.current.offsetHeight,
      });
    }
  }, []);

  return (
    <div ref={divRef}>
      <p>Width: {dimensions.width}px</p>
      <p>Height: {dimensions.height}px</p>
    </div>
  );
}
```

---

## 14. useContext Hook and Context API

Share data across components without prop drilling.

```jsx
import { createContext, useContext, useState } from "react";

// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Consumer components
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
      }}
      onClick={toggleTheme}
    >
      Toggle Theme (Current: {theme})
    </button>
  );
}

// App structure
function App() {
  return (
    <ThemeProvider>
      <div>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}

// More complex example: Auth context
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    // API call
    const userData = { id: 1, name: "John", email };
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

function Profile() {
  const { user, logout } = useAuth();

  if (!user) return <div>Please log in</div>;

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 15. Custom Hooks

Create reusable stateful logic.

```jsx
import { useState, useEffect } from "react";

// Custom hook for local storage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  }, [key, value]);

  return [value, setValue];
}

// Usage
function App() {
  const [name, setName] = useLocalStorage("name", "");

  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter your name"
    />
  );
}

// Custom hook for fetching data
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Usage
function UserList() {
  const {
    data: users,
    loading,
    error,
  } = useFetch("https://api.example.com/users");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Custom hook for window size
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}

// Usage
function ResponsiveComponent() {
  const { width } = useWindowSize();

  return <div>{width < 768 ? <MobileView /> : <DesktopView />}</div>;
}
```

---

## 16. Component Composition

Build complex UIs from smaller, reusable components.

```jsx
// Container component
function Card({ children, title, footer }) {
  return (
    <div className="card">
      {title && <div className="card-header">{title}</div>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// Usage
function App() {
  return (
    <Card title="User Profile" footer={<button>Save</button>}>
      <p>Name: John Doe</p>
      <p>Email: john@example.com</p>
    </Card>
  );
}

// Slot pattern
function Layout({ header, sidebar, content, footer }) {
  return (
    <div className="layout">
      <header>{header}</header>
      <div className="main">
        <aside>{sidebar}</aside>
        <main>{content}</main>
      </div>
      <footer>{footer}</footer>
    </div>
  );
}

// Usage
function App() {
  return (
    <Layout
      header={<Navigation />}
      sidebar={<Sidebar />}
      content={<MainContent />}
      footer={<Footer />}
    />
  );
}

// Compound components pattern
function Tabs({ children, defaultTab = 0 }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className="tabs">
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, {
          isActive: index === activeTab,
          onClick: () => setActiveTab(index),
        }),
      )}
    </div>
  );
}

function Tab({ label, children, isActive, onClick }) {
  return (
    <div>
      <button className={isActive ? "active" : ""} onClick={onClick}>
        {label}
      </button>
      {isActive && <div className="tab-content">{children}</div>}
    </div>
  );
}

// Usage
function App() {
  return (
    <Tabs>
      <Tab label="Tab 1">Content 1</Tab>
      <Tab label="Tab 2">Content 2</Tab>
      <Tab label="Tab 3">Content 3</Tab>
    </Tabs>
  );
}
```

---

## 17. Higher-Order Components (HOCs)

Functions that take a component and return a new enhanced component.

```jsx
// Basic HOC
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Usage
function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

const UserListWithLoading = withLoading(UserList);

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  return <UserListWithLoading isLoading={loading} users={users} />;
}

// HOC with authentication
function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user } = useAuth();

    if (!user) {
      return <Navigate to="/login" />;
    }

    return <Component {...props} user={user} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(Dashboard);

// HOC with data fetching
function withData(Component, url) {
  return function ComponentWithData(props) {
    const { data, loading, error } = useFetch(url);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return <Component {...props} data={data} />;
  };
}

// Usage
const UsersWithData = withData(UserList, "https://api.example.com/users");
```

---

## 18. Render Props Pattern

Share code between components using a prop whose value is a function.

```jsx
// Mouse tracker with render prop
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  return <div onMouseMove={handleMouseMove}>{render(position)}</div>;
}

// Usage
function App() {
  return (
    <MouseTracker
      render={({ x, y }) => (
        <h1>
          Mouse position: {x}, {y}
        </h1>
      )}
    />
  );
}

// Data provider with render prop
function DataProvider({ url, render }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return render({ data, loading });
}

// Usage
function App() {
  return (
    <DataProvider
      url="https://api.example.com/users"
      render={({ data, loading }) =>
        loading ? <div>Loading...</div> : <UserList users={data} />
      }
    />
  );
}

// Children as function pattern
function Toggle({ children }) {
  const [isOn, setIsOn] = useState(false);

  return children({
    isOn,
    toggle: () => setIsOn(!isOn),
  });
}

// Usage
function App() {
  return (
    <Toggle>
      {({ isOn, toggle }) => (
        <div>
          <p>The switch is {isOn ? "ON" : "OFF"}</p>
          <button onClick={toggle}>Toggle</button>
        </div>
      )}
    </Toggle>
  );
}
```

---

## 19. Error Boundaries

Catch JavaScript errors in component trees and display fallback UI.

```jsx
import React from "react";

// Error boundary class component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught:", error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong</h2>
          <details>
            <summary>Error details</summary>
            <pre>{this.state.error.toString()}</pre>
          </details>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <ComponentThatMightError />
    </ErrorBoundary>
  );
}

// Component with custom error boundary
function BuggyComponent() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Crashed at 5!");
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BuggyComponent />
    </ErrorBoundary>
  );
}
```

---

## 20. Code Splitting and Lazy Loading

Load components only when needed to reduce initial bundle size.

```jsx
import React, { lazy, Suspense } from "react";

// Lazy load components
const Dashboard = lazy(() => import("./Dashboard"));
const Settings = lazy(() => import("./Settings"));
const Profile = lazy(() => import("./Profile"));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

// Route-based code splitting
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Named exports lazy loading
const { SpecialButton } = lazy(() =>
  import("./SpecialButton").then((module) => ({
    default: { SpecialButton: module.SpecialButton },
  })),
);

// Conditional lazy loading
function App() {
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);

  return (
    <div>
      <button onClick={() => setShowHeavyComponent(true)}>
        Load Component
      </button>

      {showHeavyComponent && (
        <Suspense fallback={<div>Loading heavy component...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}
```

---

## 21. React Router

Navigate between different pages/views in a single-page application.

```jsx
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

// Basic routing setup
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Component with URL parameters
function UserDetail() {
  const { id } = useParams();

  return <h2>User ID: {id}</h2>;
}

// Programmatic navigation
function LoginForm() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Login logic
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Login</button>
    </form>
  );
}

// Nested routes
function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

function DashboardLayout() {
  return (
    <div>
      <nav>
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>
      <Outlet /> {/* Nested routes render here */}
    </div>
  );
}

// Protected routes
function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
```

---

## 22. useMemo and useCallback Hooks

Optimize performance by memoizing values and functions.

```jsx
import { useMemo, useCallback, useState } from "react";

// useMemo: Memoize expensive calculations
function ExpensiveComponent({ data }) {
  const [filter, setFilter] = useState("");

  const filteredData = useMemo(() => {
    console.log("Filtering data...");
    return data.filter((item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [data, filter]); // Only recalculate when data or filter changes

  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {filteredData.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

// useCallback: Memoize function references
function Parent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // Without useCallback, this creates a new function on every render
  const handleClick = useCallback(() => {
    console.log("Clicked with count:", count);
  }, [count]); // Only recreate when count changes

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setOther(other + 1)}>Other</button>
      <ChildComponent onClick={handleClick} />
    </div>
  );
}

const ChildComponent = React.memo(({ onClick }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Child Button</button>;
});

// Practical example: Search with debounce
function SearchComponent() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchAPI = useCallback(async (searchTerm) => {
    const response = await fetch(`/api/search?q=${searchTerm}`);
    const data = await response.json();
    setResults(data);
  }, []);

  const debouncedSearch = useMemo(() => {
    return debounce(searchAPI, 500);
  }, [searchAPI]);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div>
      <input value={query} onChange={handleChange} />
      <ul>
        {results.map((result) => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 23. useReducer Hook

Manage complex state logic with a reducer function (similar to Redux).

```jsx
import { useReducer } from "react";

// Simple counter with useReducer
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return initialState;
    default:
      throw new Error("Unknown action");
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

// Complex form with useReducer
const formInitialState = {
  name: "",
  email: "",
  age: 0,
  errors: {},
};

function formReducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "SET_ERROR":
      return {
        ...state,
        errors: { ...state.errors, [action.field]: action.error },
      };
    case "RESET":
      return formInitialState;
    default:
      return state;
  }
}

function Form() {
  const [state, dispatch] = useReducer(formReducer, formInitialState);

  const handleChange = (field, value) => {
    dispatch({ type: "SET_FIELD", field, value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data:", state);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={state.name}
        onChange={(e) => handleChange("name", e.target.value)}
        placeholder="Name"
      />
      <input
        value={state.email}
        onChange={(e) => handleChange("email", e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </form>
  );
}

// Todo list with useReducer
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        { id: Date.now(), text: action.text, completed: false },
      ];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo,
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

function TodoList() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: "ADD_TODO", text });
      setText("");
    }
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleAdd()}
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: "TOGGLE_TODO", id: todo.id })}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch({ type: "DELETE_TODO", id: todo.id })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 24. Performance Optimization Techniques

Strategies to make React apps faster and more efficient.

```jsx
import React, { memo, useMemo, useCallback, lazy, Suspense } from "react";

// 1. React.memo - Prevent unnecessary re-renders
const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  console.log("ExpensiveComponent rendered");
  return <div>{data}</div>;
});

// 2. useMemo for expensive calculations
function DataProcessor({ items }) {
  const processedData = useMemo(() => {
    console.log("Processing data...");
    return items.map((item) => ({
      ...item,
      processed: item.value * 2,
    }));
  }, [items]);

  return <div>{/* Use processedData */}</div>;
}

// 3. useCallback for stable function references
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []); // Function reference never changes

  return <ChildButton onClick={handleClick} />;
}

const ChildButton = memo(({ onClick }) => {
  console.log("ChildButton rendered");
  return <button onClick={onClick}>Click</button>;
});

// 4. Lazy loading components
const HeavyComponent = lazy(() => import("./HeavyComponent"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}

// 5. Virtualization for long lists (using react-window)
import { FixedSizeList } from "react-window";

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>{items[index].name}</div>
  );

  return (
    <FixedSizeList
      height={500}
      itemCount={items.length}
      itemSize={35}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}

// 6. Debouncing expensive operations
function SearchInput() {
  const [query, setQuery] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        // Expensive search operation
        console.log("Searching for:", value);
      }, 500),
    [],
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return <input value={query} onChange={handleChange} />;
}

// 7. Avoid inline object/array creation
// ❌ Bad - creates new object on every render
function Bad() {
  return <Component style={{ margin: 10 }} />;
}

// ✅ Good - stable reference
const style = { margin: 10 };
function Good() {
  return <Component style={style} />;
}

// 8. Use keys properly in lists
function List({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li> // Use stable ID, not index
      ))}
    </ul>
  );
}

// 9. Code splitting by route
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        }
      />
      <Route
        path="/about"
        element={
          <Suspense fallback={<Loading />}>
            <About />
          </Suspense>
        }
      />
    </Routes>
  );
}
```

---

## 25. Portals

Render components outside the parent DOM hierarchy.

```jsx
import { createPortal } from "react-dom";

// Basic portal
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}

// Usage
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>Modal Content</h2>
        <p>This is rendered in a portal!</p>
      </Modal>
    </div>
  );
}

// Tooltip with portal
function Tooltip({ children, text }) {
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef();

  const handleMouseEnter = () => {
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: rect.left, y: rect.top - 30 });
    setShow(true);
  };

  return (
    <>
      <span
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setShow(false)}
      >
        {children}
      </span>

      {show &&
        createPortal(
          <div
            className="tooltip"
            style={{
              position: "absolute",
              left: position.x,
              top: position.y,
            }}
          >
            {text}
          </div>,
          document.body,
        )}
    </>
  );
}

// Custom portal container
function Portal({ children, container }) {
  const [mounted, setMounted] = useState(false);
  const el = useRef(document.createElement("div"));

  useEffect(() => {
    const target = container || document.body;
    target.appendChild(el.current);
    setMounted(true);

    return () => {
      target.removeChild(el.current);
    };
  }, [container]);

  if (!mounted) return null;

  return createPortal(children, el.current);
}
```

---

## 26. Refs and Forward Refs

Access DOM nodes or component instances directly.

```jsx
import { useRef, forwardRef, useImperativeHandle } from "react";

// Basic ref usage
function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} />;
}

// ForwardRef - Pass ref to child component
const FancyInput = forwardRef((props, ref) => {
  return <input ref={ref} className="fancy-input" {...props} />;
});

function Parent() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <FancyInput ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// useImperativeHandle - Customize ref exposure
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = "";
    },
    getValue: () => {
      return inputRef.current.value;
    },
  }));

  return <input ref={inputRef} {...props} />;
});

function Parent() {
  const customInputRef = useRef();

  const handleClick = () => {
    customInputRef.current.focus();
    console.log(customInputRef.current.getValue());
    customInputRef.current.clear();
  };

  return (
    <div>
      <CustomInput ref={customInputRef} />
      <button onClick={handleClick}>Interact</button>
    </div>
  );
}

// Multiple refs
function MultiRefComponent() {
  const refs = useRef([]);

  const focusInput = (index) => {
    refs.current[index].focus();
  };

  return (
    <div>
      {[0, 1, 2].map((i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          placeholder={`Input ${i + 1}`}
        />
      ))}
      <button onClick={() => focusInput(0)}>Focus First</button>
    </div>
  );
}
```

---

## 27. Compound Components Pattern

Create components that work together to form a complete UI.

```jsx
import { createContext, useContext, useState } from "react";

// Tab component system
const TabContext = createContext();

function Tabs({ children, defaultValue }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabContext.Provider>
  );
}

function TabList({ children }) {
  return <div className="tab-list">{children}</div>;
}

function Tab({ value, children }) {
  const { activeTab, setActiveTab } = useContext(TabContext);
  const isActive = activeTab === value;

  return (
    <button
      className={isActive ? "tab active" : "tab"}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function TabPanel({ value, children }) {
  const { activeTab } = useContext(TabContext);

  if (activeTab !== value) return null;

  return <div className="tab-panel">{children}</div>;
}

// Attach sub-components
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

// Usage
function App() {
  return (
    <Tabs defaultValue="home">
      <Tabs.List>
        <Tabs.Tab value="home">Home</Tabs.Tab>
        <Tabs.Tab value="profile">Profile</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="home">
        <h2>Home Content</h2>
      </Tabs.Panel>
      <Tabs.Panel value="profile">
        <h2>Profile Content</h2>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <h2>Settings Content</h2>
      </Tabs.Panel>
    </Tabs>
  );
}

// Accordion compound component
const AccordionContext = createContext();

function Accordion({ children }) {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = (value) => {
    setOpenItems((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ value, children }) {
  const { openItems, toggleItem } = useContext(AccordionContext);
  const isOpen = openItems.includes(value);

  return (
    <div className="accordion-item">
      <button onClick={() => toggleItem(value)}>{isOpen ? "▼" : "▶"}</button>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
}

Accordion.Item = AccordionItem;
```

---

## 28. State Management Libraries

Managing global state with Redux and Zustand.

### Redux Example

```jsx
// store.js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

// App.jsx
import { Provider } from "react-redux";
import { store } from "./store";

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}

// Counter.jsx
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
```

### Zustand Example

```jsx
// store.js
import { create } from "zustand";

export const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

// Component
function Counter() {
  const { count, increment, decrement, reset } = useStore();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// More complex store
export const useUserStore = create((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      const user = await response.json();
      set({ user, isLoading: false, error: null });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  logout: () => set({ user: null }),

  updateUser: (updates) =>
    set((state) => ({
      user: { ...state.user, ...updates },
    })),
}));
```

---

## 29. Server-Side Rendering (SSR)

Render React components on the server for better performance and SEO.

```jsx
// Next.js example (popular SSR framework)

// pages/index.js - Server-side rendering
export async function getServerSideProps() {
  const res = await fetch("https://api.example.com/data");
  const data = await res.json();

  return {
    props: { data },
  };
}

function HomePage({ data }) {
  return (
    <div>
      <h1>Server-Rendered Page</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;

// Static Site Generation (SSG)
export async function getStaticProps() {
  const res = await fetch("https://api.example.com/posts");
  const posts = await res.json();

  return {
    props: { posts },
    revalidate: 60, // Regenerate page every 60 seconds
  };
}

function Blog({ posts }) {
  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}

// Incremental Static Regeneration
export async function getStaticPaths() {
  return {
    paths: [{ params: { id: "1" } }, { params: { id: "2" } }],
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const post = await fetchPost(params.id);

  return {
    props: { post },
    revalidate: 10,
  };
}
```

---

## 30. React Server Components

New paradigm for server-rendered components (React 18+).

```jsx
// Server Component (runs only on server)
// app/page.jsx
async function HomePage() {
  const data = await fetch("https://api.example.com/data");
  const users = await data.json();

  return (
    <div>
      <h1>Users</h1>
      <UserList users={users} />
    </div>
  );
}

// Client Component (runs in browser)
// components/UserList.jsx
("use client");

import { useState } from "react";

function UserList({ users }) {
  const [filter, setFilter] = useState("");

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter users..."
      />
      <ul>
        {filtered.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Mixing Server and Client Components
// app/dashboard/page.jsx
async function Dashboard() {
  const stats = await fetchStats();
  const notifications = await fetchNotifications();

  return (
    <div>
      <ServerStats stats={stats} />
      <ClientNotifications initialData={notifications} />
    </div>
  );
}

// Server Component - no 'use client'
function ServerStats({ stats }) {
  return (
    <div>
      <h2>Statistics</h2>
      <p>Total: {stats.total}</p>
    </div>
  );
}

// Client Component - interactive
("use client");
function ClientNotifications({ initialData }) {
  const [notifications, setNotifications] = useState(initialData);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  return (
    <div>
      {notifications.map((notification) => (
        <div key={notification.id}>
          {notification.message}
          <button onClick={() => markAsRead(notification.id)}>
            Mark as read
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## 31. Testing React Applications

Write tests for your React components.

```jsx
// Using Jest and React Testing Library

// Counter.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter", () => {
  test("renders initial count", () => {
    render(<Counter />);
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  });

  test("increments count", () => {
    render(<Counter />);
    const button = screen.getByText(/increment/i);
    fireEvent.click(button);
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
  });

  test("decrements count", () => {
    render(<Counter />);
    const button = screen.getByText(/decrement/i);
    fireEvent.click(button);
    expect(screen.getByText(/count: -1/i)).toBeInTheDocument();
  });
});

// Testing async operations
import { waitFor } from "@testing-library/react";

test("loads and displays data", async () => {
  render(<UserProfile userId="123" />);

  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });
});

// Testing user interactions
test("form submission", async () => {
  const handleSubmit = jest.fn();
  render(<LoginForm onSubmit={handleSubmit} />);

  const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByLabelText(/password/i);
  const submitButton = screen.getByRole("button", { name: /submit/i });

  fireEvent.change(emailInput, { target: { value: "test@example.com" } });
  fireEvent.change(passwordInput, { target: { value: "password123" } });
  fireEvent.click(submitButton);

  expect(handleSubmit).toHaveBeenCalledWith({
    email: "test@example.com",
    password: "password123",
  });
});

// Testing hooks
import { renderHook, act } from "@testing-library/react";

test("useCounter hook", () => {
  const { result } = renderHook(() => useCounter());

  expect(result.current.count).toBe(0);

  act(() => {
    result.current.increment();
  });

  expect(result.current.count).toBe(1);
});

// Component snapshot testing
test("matches snapshot", () => {
  const { container } = render(<Button>Click me</Button>);
  expect(container).toMatchSnapshot();
});
```

---

## Conclusion

This guide covers React from basic concepts to advanced patterns. Practice each topic with real projects to solidify your understanding. Key takeaways:

1. **Start with the fundamentals**: JSX, components, props, and state
2. **Master hooks**: useState, useEffect, useContext, and custom hooks
3. **Learn patterns**: HOCs, render props, compound components
4. **Optimize performance**: Memoization, code splitting, lazy loading
5. **Think in React**: Component composition, unidirectional data flow
6. **Test your code**: Write tests to ensure reliability
7. **Stay updated**: React evolves, follow official docs and community

Happy coding! 🚀
