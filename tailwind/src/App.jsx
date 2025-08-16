import { Button } from './Button'
import './index.css'

function App() {
  return (
    <>
    <div className='h-screen bg-blue-700'>
      <Button disabled={true}>Sign Up</Button>
      <Input type={type} placeholder={placeholder} className="bg-blue-500 outline-none p-4"></Input>
      </div>
    </>
  )
}

export default App

  




/* <div style={{display:"flex",justifyContent:"flex-start"}}> */
  /* <div className='grid  grid-cols-12'>
  <div className='col-span-12 sm:col-span-5 bg-red-500 '>child 1</div>
  <div className='col-span-12 sm:col-span-5 bg-green-200'>child 2</div>
  <div classNam
  e='col-span-12 sm:col-span-2 bg-blue-300'>child 3</div>
  </div> */
