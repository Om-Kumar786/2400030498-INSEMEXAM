import ThemeToggle from './COMPONENTS/INSEM1';
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* ✅ Add this line to include ThemeToggle */}
      <ThemeToggle />

    
    </>
  );
}

export default App;