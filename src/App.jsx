import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./componens/Header";
import Main from "./componens/Main";
import Button from "./componens/Button";
import Botoon from "./componens/Botoon";
import Todo from "./componens/Todo";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Header />
      <Button />
      <Main />
      <Botoon />
      <Todo />
    </div>
  );
}

export default App;
