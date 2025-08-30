import { useState, useEffect } from "react";

const Sandbox = () => {
  const [showError, setShowError] = useState(false)
  const [showAsyncButton, setShowAsyncButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAsyncButton(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      <nav>
        <a href='/'>Home</a>
        <a href='/about'>About</a>
      </nav>

      {/* Headings */}
      <h1>Main Heading</h1>
      <h2>Subheading</h2>

      <img src='example.jpg' alt='Example' />

      {/* List */}
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
      </ul>

      {/* Cards */}
      <article>card</article>
      <article>card</article>
      <article>card</article>

      {/* Regular buttons */}
      <button>Click me</button>
      <button>Cancel</button>

      {/* Conditional error button to demonstrate queryByRole */}
      {showError && <button>Error</button>}

      {/* Async button to demonstrate findByRole */}
      {showAsyncButton && <button>Async Button</button>}

      <form>
        <label htmlFor="username">Username</label>
        <input type="text" id="username" />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" />

        <button type="submit">Submit</button>
      </form>
    </div>
  )
};
export default Sandbox;
