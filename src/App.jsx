//import { useState , useEffect , useRef, useLayoutEffect} from 'react'
import './App.css'
import Home from './components/Home';
import Login from './components/Login';
import Navbar from './components/Navbar'
import User from './components/User';
//import MainComponent from './components/MainComponent';
//import LoginContext from './Context/LoginContext';
import { createBrowserRouter , RouterProvider} from 'react-router-dom'

function App() {
 const router = createBrowserRouter([
  {path:'/', element:  <><Navbar/><Home/></>},
  {path:'/login' , element:<><Navbar></Navbar><Login></Login></>},
  {path:'/user/:username' , element:<><Navbar></Navbar><User></User></>}
 ]);
// const [details,setDetails]=useState({counter :0, name :""})
// const addValue = ()=>{
// setDetails((prev)=>({
//   ...prev,
//   counter : prev.counter +1,
  
// }))
//   }

// useEffect hook-
// const [count, setCount] = useState(0);
// const [otherCount,setOtherCount] = useState(5);
// const [time , setTime]=useState(0);

// useEffect(()=>{
//   document.title = `${otherCount} new messages` ;
// },[otherCount])

// useEffect(()=>{
//   let timer = setInterval(() => {
//     setTime(time +1);
//   }, 1000);

  // cleanup function
//   return()=>{
// clearInterval(timer);
//   }
// })

//  useRef hook -
//const inputele = useRef();
//const handleClick = ()=>{
//  console.log(inputele);
//  inputele.current.style.width = "300px";
  // inputele.current.focus();
  // const [toggle , setToggle]=useState(false);
// useEffect(()=>{
//   console.log("useEffect hook");
  
// },[toggle])

// useLayoutEffect(()=>{
//   console.log("useLayout hook");
  
// },[toggle])
  return (
    <>       
           {/* <input type='text' onChange={(e)=>e.target.value}></input>
          <h1>{details.name} has clicked {details.counter}</h1>
           <button onClick={addValue}>Increase Counter</button> */}

            {/* useEfect hook */}
           {/* <button onClick={()=>setCount(count +1)}>Increase</button>
           <h1>{count} new messages</h1>
           <button onClick={()=>setOtherCount(otherCount +5)}>Increase by 5</button>
           <h2>{time}</h2> */}
    
    {/* <LoginContext>
      <MainComponent></MainComponent>
    </LoginContext> */}
    {/* <input type='text' ref={inputele}></input>
    <button onClick={handleClick}>Click Me</button>

    <button onClick={()=>setToggle(!toggle)} >Toggle</button>
    {toggle && <h2>Code bless you!!</h2>} */}

<RouterProvider router={router}></RouterProvider>

    </>

   
  )
}





export default App
