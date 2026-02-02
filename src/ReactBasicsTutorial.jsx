import { useState, useEffect } from "react";
import "./ReactBasicsTutorial.css";

// Example components for demonstration
function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);
  return (
    <div className="demo-component">
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(initialValue)}>Reset</button>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState(["Learn React", "Build App"]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  return (
    <div className="demo-component">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo..."
        className="todo-input"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ReactBasicsTutorial() {
  const [showSection, setShowSection] = useState({});

  const toggleSection = (id) => {
    setShowSection((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="react-tutorial">
      <div className="tutorial-hero">
        <h1>⚛️ Complete React Basics Tutorial</h1>
        <p className="hero-subtitle">
          React seekhne ka complete guide - Basic se advanced tak, sab kuch detail mein
        </p>
      </div>

      {/* Table of Contents */}
      <div className="toc">
        <h2>📑 Table of Contents</h2>
        <ul>
          <li><a href="#what-is-react">1. What is React?</a></li>
          <li><a href="#components">2. Components</a></li>
          <li><a href="#jsx">3. JSX</a></li>
          <li><a href="#props">4. Props</a></li>
          <li><a href="#state">5. State</a></li>
          <li><a href="#events">6. Events</a></li>
          <li><a href="#conditional">7. Conditional Rendering</a></li>
          <li><a href="#lists">8. Lists & Keys</a></li>
          <li><a href="#hooks">9. Hooks (useState, useEffect)</a></li>
          <li><a href="#forms">10. Forms</a></li>
        </ul>
      </div>

      {/* Section 1: What is React */}
      <section id="what-is-react" className="tutorial-section">
        <h2>1. What is React? 🤔</h2>
        <div className="content-box">
          <p><strong>React</strong> ek JavaScript library hai jo user interfaces banane ke liye use hoti hai.</p>
          <ul>
            <li><strong>Component-based:</strong> Code ko reusable components mein divide karte hain</li>
            <li><strong>Declarative:</strong> UI ko describe karte hain, React automatically update karta hai</li>
            <li><strong>Virtual DOM:</strong> Fast performance ke liye virtual DOM use karta hai</li>
          </ul>
          <div className="code-example">
            <pre>{`// React app ka basic structure
import React from 'react';

function App() {
  return <h1>Hello React!</h1>;
}

export default App;`}</pre>
          </div>
        </div>
      </section>

      {/* Section 2: Components */}
      <section id="components" className="tutorial-section">
        <h2>2. Components 🧩</h2>
        <div className="content-box">
          <p><strong>Components</strong> React ka building block hain. Ek component ek function hai jo JSX return karta hai.</p>
          
          <h3>Function Component:</h3>
          <div className="code-example">
            <pre>{`// Simple component
function Greeting() {
  return <h1>Hello World!</h1>;
}

// Arrow function component
const Greeting = () => {
  return <h1>Hello World!</h1>;
}

// Usage
<Greeting />`}</pre>
          </div>

          <h3>Component Rules:</h3>
          <ul>
            <li>Component name hamesha <strong>Capital</strong> letter se start hona chahiye</li>
            <li>Ek component ek JSX element return karta hai</li>
            <li>Components ko reuse kar sakte hain</li>
          </ul>
        </div>
      </section>

      {/* Section 3: JSX */}
      <section id="jsx" className="tutorial-section">
        <h2>3. JSX (JavaScript XML) 📝</h2>
        <div className="content-box">
          <p><strong>JSX</strong> JavaScript ka extension hai jo HTML jaisa dikhta hai, lekin JavaScript hai.</p>
          
          <h3>JSX Rules:</h3>
          <ul>
            <li>Ek component mein ek hi root element return karo (ya Fragment use karo)</li>
            <li>JavaScript expressions ko <code>{"{ }"}</code> mein wrap karo</li>
            <li>Class ke liye <code>className</code> use karo (class nahi)</li>
            <li>Self-closing tags mein <code>/</code> zaroori hai</li>
          </ul>

          <div className="code-example">
            <pre>{`// ✅ Correct JSX
function App() {
  const name = "React";
  return (
    <div className="container">
      <h1>Hello {name}!</h1>
      <img src="logo.png" alt="Logo" />
    </div>
  );
}

// ❌ Wrong - multiple root elements
function App() {
  return (
    <h1>Title</h1>
    <p>Content</p>
  );
}

// ✅ Correct - Fragment use karo
function App() {
  return (
    <>
      <h1>Title</h1>
      <p>Content</p>
    </>
  );
}`}</pre>
          </div>
        </div>
      </section>

      {/* Section 4: Props */}
      <section id="props" className="tutorial-section">
        <h2>4. Props (Properties) 📦</h2>
        <div className="content-box">
          <p><strong>Props</strong> parent component se child component ko data pass karne ka tarika hai. Props <strong>read-only</strong> hain.</p>
          
          <h3>Props Pass Karna:</h3>
          <div className="code-example">
            <pre>{`// Parent Component
function App() {
  return (
    <User name="Ali" age={25} />
  );
}

// Child Component - Props receive karna
function User({ name, age }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// Default Props
function Button({ label = "Click Me", color = "blue" }) {
  return <button style={{color}}>{label}</button>;
}`}</pre>
          </div>

          <h3>Live Example:</h3>
          <div className="live-demo-box">
            <Counter initialValue={5} />
          </div>
        </div>
      </section>

      {/* Section 5: State */}
      <section id="state" className="tutorial-section">
        <h2>5. State 🗃️</h2>
        <div className="content-box">
          <p><strong>State</strong> component ka data hai jo change ho sakta hai. State change hone par component re-render hota hai.</p>
          
          <h3>useState Hook:</h3>
          <div className="code-example">
            <pre>{`import { useState } from 'react';

function Counter() {
  // State declare karna
  const [count, setCount] = useState(0);
  //        ↑      ↑        ↑
  //      value  setter  initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}`}</pre>
          </div>

          <h3>State Rules:</h3>
          <ul>
            <li>State ko directly change <strong>mat</strong> karo: <code>count = 5</code> ❌</li>
            <li>State ko setter function se change karo: <code>setCount(5)</code> ✅</li>
            <li>State update async hota hai</li>
            <li>Previous state use karna ho to: <code>setCount(prev => prev + 1)</code></li>
          </ul>

          <h3>Live Example:</h3>
          <div className="live-demo-box">
            <Counter />
          </div>
        </div>
      </section>

      {/* Section 6: Events */}
      <section id="events" className="tutorial-section">
        <h2>6. Events (onClick, onChange, etc.) 🖱️</h2>
        <div className="content-box">
          <p>React mein events handle karne ke liye <code>on</code> prefix use hota hai.</p>
          
          <h3>Common Events:</h3>
          <div className="code-example">
            <pre>{`function MyComponent() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  const handleChange = (e) => {
    console.log(e.target.value);
  };

  return (
    <div>
      {/* onClick Event */}
      <button onClick={handleClick}>
        Click Me
      </button>

      {/* Inline function */}
      <button onClick={() => alert('Clicked!')}>
        Click
      </button>

      {/* onChange Event */}
      <input 
        onChange={handleChange}
        placeholder="Type something..."
      />

      {/* onSubmit Event */}
      <form onSubmit={(e) => {
        e.preventDefault();
        console.log('Form submitted');
      }}>
        <input type="text" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}`}</pre>
          </div>

          <h3>Event Object:</h3>
          <ul>
            <li><code>e.preventDefault()</code> - Default behavior rokne ke liye</li>
            <li><code>e.target.value</code> - Input ka value</li>
            <li><code>e.target.name</code> - Element ka name attribute</li>
          </ul>
        </div>
      </section>

      {/* Section 7: Conditional Rendering */}
      <section id="conditional" className="tutorial-section">
        <h2>7. Conditional Rendering 🔀</h2>
        <div className="content-box">
          <p>Condition ke basis par different UI show karne ke liye conditional rendering use karte hain.</p>
          
          <div className="code-example">
            <pre>{`function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Method 1: Ternary Operator */}
      {isLoggedIn ? (
        <p>Welcome back!</p>
      ) : (
        <p>Please login</p>
      )}

      {/* Method 2: && Operator */}
      {count > 0 && <p>Count is positive</p>}

      {/* Method 3: if-else (outside JSX) */}
      {(() => {
        if (count === 0) return <p>Zero</p>;
        if (count > 0) return <p>Positive</p>;
        return <p>Negative</p>;
      })()}

      {/* Method 4: Early Return */}
      {!isLoggedIn && <LoginForm />}
    </div>
  );
}`}</pre>
          </div>
        </div>
      </section>

      {/* Section 8: Lists & Keys */}
      <section id="lists" className="tutorial-section">
        <h2>8. Lists & Keys 📋</h2>
        <div className="content-box">
          <p>Array ko render karte waqt har element ko unique <code>key</code> dena zaroori hai.</p>
          
          <div className="code-example">
            <pre>{`function TodoList() {
  const todos = ["Learn React", "Build App", "Deploy"];

  return (
    <ul>
      {/* ✅ Correct - key use karo */}
      {todos.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}

      {/* ✅ Better - unique ID use karo */}
      {todos.map((todo) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}

// Complex Example
function UserList() {
  const users = [
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Ahmed", age: 30 }
  ];

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>Age: {user.age}</p>
        </div>
      ))}
    </div>
  );
}`}</pre>
          </div>

          <h3>Key Rules:</h3>
          <ul>
            <li>Har list item ko unique key chahiye</li>
            <li>Index use kar sakte ho, lekin better hai unique ID</li>
            <li>Key ko parent element par dena hai</li>
          </ul>

          <h3>Live Example:</h3>
          <div className="live-demo-box">
            <TodoList />
          </div>
        </div>
      </section>

      {/* Section 9: Hooks */}
      <section id="hooks" className="tutorial-section">
        <h2>9. Hooks 🪝</h2>
        <div className="content-box">
          <p><strong>Hooks</strong> special functions hain jo React features use karne dete hain.</p>
          
          <h3>useState Hook:</h3>
          <div className="code-example">
            <pre>{`import { useState } from 'react';

function App() {
  const [name, setName] = useState('React');
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  return (
    <div>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <p>{name}</p>
    </div>
  );
}`}</pre>
          </div>

          <h3>useEffect Hook:</h3>
          <p>Side effects (API calls, subscriptions, etc.) handle karne ke liye.</p>
          <div className="code-example">
            <pre>{`import { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState(null);

  // Component mount hone par run hota hai
  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(res => res.json())
      .then(data => setData(data));
  }, []); // Empty array = run only once

  // Dependency change hone par run hota hai
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]); // count change hone par run hoga

  // Cleanup function
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tick');
    }, 1000);

    return () => clearInterval(timer); // Cleanup
  }, []);

  return <div>{data && <p>{data}</p>}</div>;
}`}</pre>
          </div>

          <h3>Hook Rules:</h3>
          <ul>
            <li>Hooks ko component ke top level par call karo</li>
            <li>Loops ya conditions mein hooks mat use karo</li>
            <li>Hooks ko "use" se start karo (custom hooks)</li>
          </ul>
        </div>
      </section>

      {/* Section 10: Forms */}
      <section id="forms" className="tutorial-section">
        <h2>10. Forms 📝</h2>
        <div className="content-box">
          <p>React mein forms handle karne ke liye controlled components use karte hain.</p>
          
          <div className="code-example">
            <pre>{`function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}`}</pre>
          </div>

          <h3>Form Best Practices:</h3>
          <ul>
            <li>Controlled components use karo (value + onChange)</li>
            <li>onSubmit mein <code>e.preventDefault()</code> use karo</li>
            <li>Form validation add karo</li>
            <li>Multiple inputs ke liye object state use karo</li>
          </ul>
        </div>
      </section>

      {/* Summary */}
      <section className="tutorial-section summary-section">
        <h2>✅ Summary - React Basics</h2>
        <div className="summary-grid">
          <div className="summary-card">
            <h3>Components</h3>
            <p>Reusable UI pieces, function ya class based</p>
          </div>
          <div className="summary-card">
            <h3>JSX</h3>
            <p>HTML-like syntax JavaScript mein</p>
          </div>
          <div className="summary-card">
            <h3>Props</h3>
            <p>Parent se child ko data pass karna</p>
          </div>
          <div className="summary-card">
            <h3>State</h3>
            <p>Component ka changeable data</p>
          </div>
          <div className="summary-card">
            <h3>Events</h3>
            <p>User interactions handle karna</p>
          </div>
          <div className="summary-card">
            <h3>Hooks</h3>
            <p>useState, useEffect, etc.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
