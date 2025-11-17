import { useState } from "react"

// Always use the callback form when your new state depends on the previous state.
export default function Counter(){
   let [count , setCount] =useState(0)
    console.log("Component is Rendered !")
    console.log(`count = ${count}`)

   function incCount(){
        // setCount(20)
        setCount((currCount)=>{
            return currCount+1;
        })
        // setCount((currCount)=>{
        //     return currCount+1;
        // })
        console.log(`Inside incCount , count = ${count}`)
    }

   return (
    <>
        <h1>Count is : {count}</h1>
        <button onClick={incCount}>Increase Count</button>
    </>
   )
}

