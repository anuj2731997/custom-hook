import { useState } from "react";


export function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = ()=>{
        setCount((prevCount)=> (prevCount + 1));
    }
    const decrement = ()=>{
        if(count < 1){
            alert("Count cannot be less than zero");
            return;
        }
        
        setCount((prevCount)=> (prevCount - 1));
    }

    const reset = ()=>{
        setCount(initialValue);
    }

    return {
        count,
        increment,
        decrement,
        reset
    }
}