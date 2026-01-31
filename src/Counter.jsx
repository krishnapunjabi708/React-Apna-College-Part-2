import { useState } from "react";

export default function Counter(params) {
//   let count = 0;
//   function inCount(event) {
//     event.preventDefault();
//     count += 1;
//     console.log(count);
//   }
let [count,setCount]=useState(0);
let increment=()=>{ 
    setCount(count+1);
}
    return (
        <div>
            <h3>Count={count}</h3>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
