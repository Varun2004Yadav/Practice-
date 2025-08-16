import { useState } from 'react'
import { useFetch } from './hooks/useFetch';
import { usePrev } from './hooks/usePrev';
import { useDebounce2 } from './hooks/useDebounce';
import './App.css'

//custom hook.
function useCounter(){

  const[count,setCount] = useState(0);
  function increaseCount(){
    setCount(count+1);
  }
return{
  count: count,
  increaseCount: increaseCount
}
}

function App() {
  // const postTitle = usePostTitle();
//   const [currentPost, setCurrentPost] = useState(1);
//   const {finalData , loading} = useFetch("https://jsonplaceholder.typicode.com/posts/"+ currentPost);

//   if(loading){
//     return<div>
//       loading.....
//     </div>
//   }

// return (
//   <div>
//     <button onClick={() => setCurrentPost(1)}>1</button>
//     <button onClick={() => setCurrentPost(2)}>2</button>
//     <button onClick={() => setCurrentPost(3)}>3</button>
//     {JSON.stringify(finalData)}
//   </div>
//   )
// const[state, setState] = useState(0);

// const prev = usePrev(state);

// return (
//   <div>
//     <p> {state}</p>
//     <button onClick={() => {
//       setState((curr) => curr + 1);
//     }}
//     >Click Me..</button>
//     <p> The previous value was {prev}</p>
//   </div>
// )}

function sendDatatoBackend(){
    fetch("api.amazon.com/search/");
}

const [inputVal, setInputVal] = useSate("");
const debounceValue = useDebounce2(inputVal,200);
const debounceFn = useDebounce(sendDatatoBackend)

function change(e){
  setInputVal(e.target.value);
}

return(
  <div>
    <input type="text" onChange={debounceFn}></input>
    </div> 
)}


function Counter(){
  const{count,increaseCount} = useCounter();
  return(
    <div>

      <button onClick={increaseCount}>Increase {count}</button>

    </div>
  )
}

export default App

//useRef-  save the value  and when value is changed then  re render dont occur.

//recoil:- state management library.

/*  
1.useState
2.Recoil
3.redux
4.mobx

KEY CONCEPT IN RECOID:

1.ATOMS
2.SELECTORS

*/