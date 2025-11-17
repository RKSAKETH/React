import { useState } from "react"
import Todo from "./Todo"
import Lottery from "./Lottery"
import LotteryM from "./LotteryM"
import './App.css' 

function App() {
  return (
    <LotteryM/>
  )
}

export default App


// let [moves , setMoves] = useState({blue : 0 , yellow:0 ,green : 0 ,red : 0 })
  
//   let handleCount = (color) => {
//     setMoves((prevMoves) =>({ ...prevMoves , [color] : prevMoves[color] + 1,}))
//   }

//   return (
//     <div>
//       <h1>Board Game :</h1>
//       <div className="board">
//         <p>Blue Moves = {moves.blue}</p>
//         <button style={{backgroundColor : "blue"}} onClick={() => handleCount("blue")}>+1</button>
//         <br/>
//         <p>Yellow Moves = {moves.yellow}</p>
//         <button style={{backgroundColor : "yellow"}} onClick={() => handleCount("yellow")}>+1</button>
//         <br/>
//         <p>Green Moves = {moves.green}</p>
//         <button style={{backgroundColor : "green"}} onClick={() => handleCount("green")}>+1</button>
//         <br/>
//         <p>Red Moves = {moves.red}</p>
//         <button style={{backgroundColor : "red"}} onClick={() => handleCount("red")}>+1</button>
//         <br/>
//       </div>
//     </div>
//   )