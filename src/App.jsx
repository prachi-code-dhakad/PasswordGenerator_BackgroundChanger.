import { useState, useCallback, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState("pink"); // Background color
  const [length, setLength] = useState(8); // Password length
  const [numAllow, setNumAllow] = useState(false); // Allow numbers
  const [charAllow, setCharAllow] = useState(false); // Allow special characters
  const [password, setPassword] = useState(""); // Generated password
  const passwordRef = useRef(""); // Input ref (optional)

  // Password generator function
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllow) str += "0123456789";
    if (charAllow) str += "!@#$%^&*()_+-={[]}`~";

    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numAllow, charAllow]);

  const copyPasswordToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    alert("Password copied to clipboard!");
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllow, charAllow, passwordGenerator]);

  return (
    <div className="w-full h-screen flex items-center justify-center" style={{ backgroundColor: color }}>
      
      {/* Password Generator Box */}
      <div className="shadow-lg rounded-lg p-6 flex flex-col gap-4"
           style={{ backgroundColor: "#333333", minWidth: "300px", maxWidth: "400px" }}>
        <h1 className='text-white text-center text-2xl font-bold mb-4'>Password Generator</h1>

        {/* Password input */}
        <div className="flex shadow rounded-lg overflow-hidden">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-4 text-black"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="px-4 bg-white text-black rounded-r-lg"
          >
            Copy
          </button>
        </div>

        {/* Password length slider */}
        <div className='flex items-center gap-x-2'>
          <input
            type="range"
            min={8}
            max={20}
            value={length}
            className="cursor-pointer w-full"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label className="text-white">Length: {length}</label>
        </div>

        {/* Checkbox for numbers */}
        <div className='flex items-center gap-x-2'>
          <input
            type="checkbox"
            checked={numAllow}
            id="numberInput"
            onChange={() => setNumAllow(prev => !prev)}
          />
          <label htmlFor="numberInput" className="text-white">Numbers</label>
        </div>

        {/* Checkbox for special characters */}
        <div className='flex items-center gap-x-2'>
          <input
            type="checkbox"
            checked={charAllow}
            id="characterInput"
            onChange={() => setCharAllow(prev => !prev)}
          />
          <label htmlFor="characterInput" className="text-white">Characters</label>
        </div>
      </div>

      {/* Background color changer buttons */}
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-4 py-5 rounded-3xl'>
          {["red", "yellow", "blue", "green", "olive", "black", "gray", "lightblue", "violet", "orange", "pink"].map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className="outline-none px-4 py-3 rounded-full"
              style={{ backgroundColor: c }}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
