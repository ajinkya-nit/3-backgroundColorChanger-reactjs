import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (

    <>
      <div style={{ backgroundColor: color ,minHeight: "100vh"}}>

        <div id='outerdiv'>

          <nav className="navbar">
            <div id="red" onClick={() => setColor("red")}>Red</div>
            <div id="green" onClick={() => setColor("green")}>Green</div>
            <div id="blue" onClick={() => setColor("blue")}>Blue</div>
            <div id="white" onClick={() => setColor("white")}>White</div>
            <div id="black" onClick={() => setColor("black")}>Black</div>

          </nav>
        </div>
      </div>
    </>
  )
}

export default App
