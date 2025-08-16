// import { useEffect, useState, memo } from 'react'
import './App.css'
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil'
import { counterAtom, evenSelector } from '../store/atoms/counter'

function App(){
  return <div>
    <RecoilRoot>
    <Buttons/>
    <Counter/>
    <IsEven/>
    </RecoilRoot>
  </div>
}

function Buttons() {
const setCount = useSetRecoilState(counterAtom);
  function increase(){
    setCount(c => c+2)
  }

  function decrease(){
    setCount(c => c-1)
  }

  return <div>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
  </div>
}

function Counter(){
  const count = useRecoilValue(counterAtom);

  return <div>
    {count}
  </div>
}

function IsEven(){
  const even = useRecoilValue(evenSelector);

  return <div>
    {even ? "even": "odd"}
  </div>
}

export default App;










// function App() {
//    console.log("App rendered");
//   return (
//     <div>
//     {/* <RecoilRoot/> */}
//       <Counter/>
//     {/* </RecoilRoot> */}

//     </div>
//   )
// }

// function Counter(){
//    console.log("Counter rendered");
//    const [count, setCount] = useState(0);
//   //  useEffect(() => {
//     // setInterval(() => {
//       // setCount(c => c+1);
//     // },2000)
//   //  },[]);
//   return (
//     <div>
//     <CurrentCount/>
//     <Increase/>
//     <Decrease/>
//   </div>
//   )  
// }

// // const MemoizedCurrentCount = memo(CurrentCount);

// const CurrentCount = memo(function (){
//    console.log("CurrentCount rendered");
//   // const count = useRecoilValue(counterAtom);  //suscribe to the value  //can change the value of counter got the read access.
//   return (<div>
//     {/* {count} */}
//     1
//   </div>)
// })

// const  Decrease = memo(function (){
//   // const setCount = useSetRecoilState(counterAtom);  //suscribe to the setters // only have the access to setters not the actual value.
// function decrease(){
//   // setCount(c => c-1);
// }
// return (<div>
//   <button onClick={decrease}>Decrease</button>
// </div>)
// })

// const Increase = memo(function (){
//   // const setCount = useSetRecoilState(counterAtom);
// function increase(){
//   // setCount(c => c+1);
// }
// return (<div>
//   <button onClick={increase}>Increase</button>
// </div>)
// })


// export default App


//IMPORTANT: React says anytime a component re-renders all its children also re-renders.

//But if you wrap a component inside a memo Only if the props/state in that component has changed only then will it component re-renders

/*
Recoil says create a global state in the atom and then various selectors from that atom.

SELECTORS:- 

*/







// function Counter(){

//   const [count, setCount] = useState(0)
//   return (
//     <div>
//       <CurrentCount count={count}/>
//       <Increase setCount={setCount}/>
//       <Decrease setCount = {setCount}/>
//     </div>
//   )
// }

// function CurrentCount({count}){
//   return <div>
//     {count}
//   </div>
// }

// function Increase({setCount}){

//   function increase(){
//     setCount(c => c+1);
//   }

//   return <div>
//       <button onClick={increase}>Increase</button>
//     </div>
  
// }

// function Decrease({setCount}){

//   function decrese(){
//     setCount(c=> c-1);
//   }
  
//   return(
//     <button onClick={decrese}>Decrease</button>
//   )
// }


