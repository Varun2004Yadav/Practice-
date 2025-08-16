import { useState } from "react"

export default function Counter() {

    // let [setVariable,setStateVariable] = useState(initialState);
    let[count, setCount] = useState(0);
    //mounting , re-rendering, unmoutning , useEffect(function(){};)
    function incCount()  {
        setCount (count+1);
        console.log(count);
    }
//dependency array, clearnup, fetch inside  useEffect  => conditional rendering

//hot module replacement

    return(
        <div>
           <h3>Count = {count}</h3>
           <button onClick={incCount}>Increase Count</button>
        </div>
    )
}