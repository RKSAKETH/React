import { useState } from "react"

export default function Todo() {
    let [Todo , setTodo] = useState([])
    let handleSubmit = () =>{

    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>Enter Task:</label>&nbsp;&nbsp;
                <input type="text"></input>&nbsp; &nbsp;
                <button className="add-btn" >Add</button>
            </form>
            <ul>
                {Todo.map((task) => <li>task</li>)}
            </ul>
        </>
    )
}