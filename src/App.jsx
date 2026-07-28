import react, { useState } from 'react';
import "./App.css";
import Navbar from './components/Navbar';
import Home from "./pages/Home";
const App = () => {
  const [darkmode,setdarkmode] = useState(false);
  const [resetHome,setResetHome] = useState(0);
  const toggledarkmode =()=>{
    const newmode = !darkmode;
    setdarkmode(newmode);
    document.body.classList.toggle("dark",newmode)
  }
  const handleHomeClick = ()=>{
    setResetHome(prev=>prev+1)
  }
  return (
    <div>
      <Navbar toggledarkmode={toggledarkmode} darkmode={darkmode} onHomeClick = {handleHomeClick}/> 
      <Home resetHome = {resetHome}/>
    </div>
  )
}
export default App