import { useState } from 'react'
import './App.css'
function App() {

  const [bill, setBill] = useState("");
  const [percentage, setPercentage] = useState("");
  const [totalTip, setTotalTip] = useState("");

  const calculateTip = () => {
    console.log(typeof bill)
    let newTip = Number(bill) + ((bill * percentage) / 100)
    setTotalTip(newTip)
  }
  return (
    <>
      <div class="container">
        <h1>Tip Calculator</h1>
        <p>Enter the bill amount and tip percentage to calculate the total.</p>
        <label for="bill">Bill amount:</label>
        <input type="number" id="bill" value={bill} onChange={(e) => setBill(e.target.value)} />
        <br />
        <label for="tip">Tip percentage:</label>
        <input type="number" value={percentage} id="tip" onChange={(e) => setPercentage(e.target.value)} />
        <br />
        <button id="calculate" onClick={calculateTip}>Calculate</button>
        <br />
        <label for="total">Total:</label>
        <span id="total">{totalTip}</span>
      </div>
    </>
  )
}

export default App
