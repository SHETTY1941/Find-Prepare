import react from 'react';
import "./styles/loader.css";
const Loader = () => {
  return (
    <div className='loader'>
      <div className='spinner'>
          <p>Loading Recipes</p>
      </div>
    </div>
  )
}
export default Loader