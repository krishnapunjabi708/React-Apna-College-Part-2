import { useState } from "react";

export default function Counter(params) {
//   let count = 0;
//   function inCount(event) {
//     event.preventDefault();
//     count += 1;
//     console.log(count);
//   }
function init(){
    return Math.random()*10;
}
let [count,setCount]=useState(init);//intialization function to avoid re running of logic on every render
// let increment=()=>{ 
//     setCount(count+1);
//     setCount(count+1);
//     setCount(count+1);  This will do only one increment as state updates are batched
// }
let increment=()=>{ 
    setCount((count)=>{ return count+1});
    setCount((count)=>{ return count+1});
    setCount((count)=>{ return count+1});  // This will do three increments as we are using functional updates
}
    return (
        <div>
            <h3>Count={count}</h3>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
