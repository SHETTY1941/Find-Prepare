import react from 'react';
import "./styles/navbar.css";
const Navbar = ({toggledarkmode,darkmode,onHomeClick}) => {
  return (
    <div className='navbar'>
      <h1 className='logo' onClick={onHomeClick}>Find Prepare</h1>
      <button className='darkbtn' onClick={toggledarkmode}>{darkmode ? "Light":"Dark"}
        
      </button>
    </div>

  )
}
export default Navbar