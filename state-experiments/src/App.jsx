import { createContext, useContext, useState } from 'react'
import './App.css'

const bulbContext = createContext();


export function BulbProvider({children}){
const[bulbOn, setBulbOn] = useState(true);
return <bulbContext.Provider value={{
      bulbOn: bulbOn,
      setBulbOn: setBulbOn
    }}>
      {children}
    </bulbContext.Provider>
}


function App() {
  return (
   <div>
    <BulbProvider>
      <Light/>
    </BulbProvider>
   </div>
  )
}

function Light(){
  return <div>
   
    {/* <LightBulb bulbOn={bulbOn}/>
    <LightSwitch bulbOn={bulbOn} setBulbOn={setBulbOn}/> */}
    <LightBulb/>
    <LightSwitch/>
  </div>
}

function LightBulb(){
const {bulbOn} = useContext(bulbContext);
  return <div>
    {bulbOn ? "Bulb On" : "Bulb Off"}
  </div>
}

function LightSwitch(){
const {bulbOn, setBulbOn} = useContext(bulbContext);
function toggle(){
  setBulbOn(!bulbOn);
}
  return <div>
    <button onClick={toggle}>Toggle the Bulb</button>

  </div>
}

export default App

// CONTEXT API : enables you to manage state across your application more effectively ,  especially when dealing with deeply nested components

//useState: Store  a state variable , re-render a component when the variable changes.
//useEffect: Run an effect whenever a dependency chagnes

///custom hook: 
// always start with use.
// always use some another hook