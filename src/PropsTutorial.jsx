import { useState } from "react";
import "./PropsTutorial.css";

// ========== EXAMPLE 1: Simple props ==========
function Greeting({ name }) {
  return (
    <div className="example-box">
      <p>Hello, <strong>{name}</strong>!</p>
    </div>
  );
}

// ========== EXAMPLE 2: Multiple props ==========
function UserCard({ name, age, role }) {
  return (
    <div className="example-box user-card-example">
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Role:</strong> {role}</p>
    </div>
  );
}

// ========== EXAMPLE 3: Default props ==========
function Button({ label = "Click me", color = "blue" }) {
  return (
    <button className={`demo-button demo-${color}`}>
      {label}
    </button>
  );
}

// ========== EXAMPLE 4: Props with children ==========
function Card({ title, children }) {
  return (
    <div className="example-box card-example">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

// ========== MAIN TUTORIAL COMPONENT ==========
export default function PropsTutorial() {
  const [inputName, setInputName] = useState("React Learner");
  const [showCode, setShowCode] = useState({ 1: true, 2: false, 3: false, 4: false });

  const toggleCode = (num) => {
    setShowCode((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <div className="props-tutorial">
      <div className="tutorial-header">
        <h1>📚 React Props Tutorial</h1>
        <p className="tutorial-intro">
          <strong>Props</strong> = "properties". They pass data from a <strong>parent</strong> component to a <strong>child</strong> component. Props are <strong>read-only</strong>.
        </p>
      </div>

      {/* Example 1: Simple prop */}
      <section className="tutorial-section">
        <h2>1. Passing a single prop</h2>
        <p>Parent passes <code>name</code> to the child. Child receives it as <code>{"{ name }"}</code>.</p>
        <div className="live-demo">
          <label>Try changing the name: </label>
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Your name"
            className="tutorial-input"
          />
          <div className="result-label">Result:</div>
          <Greeting name={inputName} />
        </div>
        <button className="code-toggle" onClick={() => toggleCode(1)}>
          {showCode[1] ? "▼ Hide code" : "▶ Show code"}
        </button>
        {showCode[1] && (
          <pre className="tutorial-code">
{`// PARENT (App) - passes the prop
<Greeting name={inputName} />

// CHILD (Greeting) - receives the prop
function Greeting({ name }) {
  return <p>Hello, {name}!</p>;
}`}
          </pre>
        )}
      </section>

      {/* Example 2: Multiple props */}
      <section className="tutorial-section">
        <h2>2. Passing multiple props</h2>
        <p>You can pass as many props as you need. The child receives them as separate arguments.</p>
        <div className="live-demo">
          <div className="result-label">Result:</div>
          <UserCard name="Ali" age={25} role="Developer" />
        </div>
        <button className="code-toggle" onClick={() => toggleCode(2)}>
          {showCode[2] ? "▼ Hide code" : "▶ Show code"}
        </button>
        {showCode[2] && (
          <pre className="tutorial-code">
{`// PARENT - passes multiple props
<UserCard name="Ali" age={25} role="Developer" />

// CHILD - receives all props
function UserCard({ name, age, role }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Role: {role}</p>
    </div>
  );
}`}
          </pre>
        )}
      </section>

      {/* Example 3: Default props */}
      <section className="tutorial-section">
        <h2>3. Default props</h2>
        <p>Give props default values so the component works even when a prop is not passed.</p>
        <div className="live-demo">
          <div className="result-label">Result:</div>
          <Button />
          <Button label="Submit" color="green" />
          <Button label="Delete" color="red" />
        </div>
        <button className="code-toggle" onClick={() => toggleCode(3)}>
          {showCode[3] ? "▼ Hide code" : "▶ Show code"}
        </button>
        {showCode[3] && (
          <pre className="tutorial-code">
{`// Default values in the function parameter
function Button({ label = "Click me", color = "blue" }) {
  return <button className={color}>{label}</button>;
}

// Usage - first uses defaults, others override
<Button />
<Button label="Submit" color="green" />
<Button label="Delete" color="red" />`}
          </pre>
        )}
      </section>

      {/* Example 4: Children prop */}
      <section className="tutorial-section">
        <h2>4. The special <code>children</code> prop</h2>
        <p>Content between opening and closing tags is passed as <code>children</code>.</p>
        <div className="live-demo">
          <div className="result-label">Result:</div>
          <Card title="My Card">
            <p>This is the <strong>children</strong> content.</p>
            <p>It can be anything: text, elements, or more components!</p>
          </Card>
        </div>
        <button className="code-toggle" onClick={() => toggleCode(4)}>
          {showCode[4] ? "▼ Hide code" : "▶ Show code"}
        </button>
        {showCode[4] && (
          <pre className="tutorial-code">
{`// PARENT - content between tags = children
<Card title="My Card">
  <p>This is the children content.</p>
  <p>It can be anything!</p>
</Card>

// CHILD - receives title and children
function Card({ title, children }) {
  return (
    <div>
      <h4>{title}</h4>
      {children}
    </div>
  );
}`}
          </pre>
        )}
      </section>

      <section className="tutorial-section summary">
        <h2>✅ Summary</h2>
        <ul>
          <li><strong>Props</strong> pass data from parent → child</li>
          <li>Props are <strong>read-only</strong> (don't change them in the child)</li>
          <li>Use <code>{"{ propName }"}</code> to receive props in the child</li>
          <li>Use <code>propName="value"</code> or <code>propName={"{value}"}</code> to pass props</li>
          <li><code>children</code> is the content between <code>{"<Tag>...</Tag>"}</code></li>
        </ul>
      </section>
    </div>
  );
}
