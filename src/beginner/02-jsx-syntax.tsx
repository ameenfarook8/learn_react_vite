// JSX Syntax Examples

// Basic JSX
export function BasicJSX() {
  const element = <h1>Hello, World!</h1>;
  return element;
}

// JSX with expressions
export function JSXWithExpressions() {
  const name = "Sarah";
  const price = 99.99;

  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Price: ${price * 1.2}</p>
      <p>Calculation: {2 + 2}</p>
    </div>
  );
}

// JSX with attributes
export function JSXWithAttributes() {
  return (
    <div>
      <img src="https://via.placeholder.com/150" alt="Profile" />
      <input type="text" placeholder="Enter your name" />
      <button className="primary-btn">Click Me</button>
    </div>
  );
}

// JSX with children
export function JSXWithChildren() {
  return (
    <div className="card">
      <h2>Card Title</h2>
      <p>This is a description</p>
      <button>Learn More</button>
    </div>
  );
}

// JSX Fragments
export function JSXFragments() {
  return (
    <>
      <h2>Title</h2>
      <p>Paragraph 1</p>
      <p>Paragraph 2</p>
    </>
  );
}

// All examples combined
export default function JSXSyntaxDemo() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>JSX Syntax Examples</h1>

      <section>
        <h2>1. Basic JSX</h2>
        <BasicJSX />
      </section>

      <section>
        <h2>2. JSX with Expressions</h2>
        <JSXWithExpressions />
      </section>

      <section>
        <h2>3. JSX with Attributes</h2>
        <JSXWithAttributes />
      </section>

      <section>
        <h2>4. JSX with Children</h2>
        <JSXWithChildren />
      </section>

      <section>
        <h2>5. JSX Fragments</h2>
        <JSXFragments />
      </section>
    </div>
  );
}
