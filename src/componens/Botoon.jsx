import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [displayText, setDisplayText] = useState("");

  const handleClick = () => {
    setDisplayText(text); 
    setText(""); 
  };




  return (
    <div className="flex flex-col items-center mt-20 space-y-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)} 
        className="border border-gray-400 p-2 rounded w-64 text-center"
        placeholder="Login"
      />
   
 

      <button
        onClick={handleClick}
       
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Показать текст
      </button>
    

      {}
      <div className="text-2xl font-bold text-blac-500">{displayText}</div>
     





      
      <footer className="bg-white rounded-lg shadow-sm m-4 dark:bg-gray-800 mt-40">
        <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2023{" "}
            <a href="https://flowbite.com/" className="hover:underline">
              Flowbite™
            </a>
            . All Rights Reserved.
          </span>
          <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Licensing
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
