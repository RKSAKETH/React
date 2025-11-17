import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function Todo(){
    let [Todo , setTodo] = useState([])
    let [Task , setTask] = useState("")

    // isDone is a property for each task : Observe, map function 
    // let styles = {textDecoration : todo.isDone ? "line-through": "none"}
    let addTask = (e) =>{   
       setTodo((prevTodo) => (
            [...prevTodo,{task : Task , id : uuidv4() , isDone : false }]
       ))
       setTask("")
    }

    let deleteTask = (Id) => {
        setTodo((prevTodo) => (
            prevTodo.filter((task) => task.id != Id)
        ))
    }

    let UpperCaseAll = () => {
    setTodo((prevTodo) =>
      prevTodo.map((todo) => ({
        ...todo,
        task: todo.task.toUpperCase(),
      }))
    );
   };

  let updateOne = (Id) => {
    setTodo((prevTodo) => (
        prevTodo.map(todo => (todo.id == Id ? {...todo , task : todo.task.toUpperCase()} : todo))
    ))
  }

  let MarkOne = (Id) => {
    setTodo((prevTodo) => (
      prevTodo.map((todo) => todo.id == Id ? {...todo , isDone : true } : todo)
    ))
  }

    return (
       <>
        <input type="text" value={Task}  onChange={(e) => setTask(e.target.value)} ></input><br/><br/>
        <button onClick={addTask}>Add The Task</button>
        <hr/>

        <h4>Tasks :</h4>
        <ul>
            {Todo.map((todo) => 
                <li key={todo.id}>
                    <span style={{textDecoration : todo.isDone ? "line-through": "none"}}>{todo.task}</span> 
                    &nbsp;&nbsp;
                    <button onClick={() => deleteTask(todo.id)}>Delete</button>
                    <button onClick={() => updateOne(todo.id)}>Update</button>
                    <button onClick={() => MarkOne(todo.id)}>Mark As Done</button>
                    <br/>
                </li>
            )}
        </ul>
        <br/><br/>
        <button onClick={UpperCaseAll}>UpperCase All</button>
       </>
    )
}

