import { useEffect, useState } from 'react';

const Sandbox = () => {
  const [showErr, setShowErr] = useState(true)
  const [showMsg, setShowMsg] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMsg(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      <h1>React Testing Library Examples</h1>
      <p>You can search me with regular expression: 123-456-7890</p>

      {showErr && <p className='text-red-400'>Error Message</p> }
      <ul>
        <li>item 1</li>
        <li>item 1</li>
        <li>item 1</li>        
      </ul>
      {showMsg && <p>Async message</p>}
    </div>
  );
};
export default Sandbox;
