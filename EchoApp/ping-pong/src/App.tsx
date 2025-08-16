import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [socket, setSocket] = useState();
  const inputRef = useRef();

  function sendMessage() {
    if(!socket){
      return ;
    }
    const message = inputRef.current.value
    socket.send(message);

  }

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");

    ws.onmessage = (ev) => {
      alert(ev.data);
      }
      setSocket(ws);
  },[])

  return (
    <>
      <input ref={inputRef} type="text" placeholder="Message...."></input>
      <button onClick={sendMessage}>Send</button>
    </>
  )
}

export default App
