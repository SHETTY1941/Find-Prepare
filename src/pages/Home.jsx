import React,{useState,useEffect} from 'react'
import { fetchrecipe } from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import Loader from '../components/Loader';
import "./Home.css"
import RecipeModel from '../components/RecipeModel';
import Searchbar from '../components/Searchbar';

const Home = ({resetHome}) => {

  const [chickenRecipes,setChickenrecipes] = useState([]);
  const [soupRecipes,setsouprecipes] = useState([]);
  const [ExploreAll,setExploreAll] = useState([]);
  const [VisibleCount,setVisibleCount] = useState(15);
  const [loading,setloading] = useState(true);
  const [selectedrecipe,setSelectedrecipe] = useState(null);
  
  const [searchQuery,setsearchQuery] = useState("");
  const [recipes,setrecipes] = useState([]);
  
  // console.log(searchQuery);
  // console.log(recipes);

  useEffect(()=>{
    setsearchQuery(""); 
    setrecipes([]);
    setSelectedrecipe(null);
  },[resetHome])

  useEffect( () =>{
    const fetchData = async() =>{
      setloading(true);
      const chicken = await fetchrecipe("chicken");//console.log(chicken)to check in console
      setChickenrecipes(chicken.slice(0,5))
      const soup = await fetchrecipe("soup");
      setsouprecipes(soup.slice(0,5));
      const all = await fetchrecipe("a");
      setExploreAll(all);
      setloading(false);
    }
    fetchData();
  },[]);
  

  const handleSearch = async(query)=>{ 
    setsearchQuery(query);
    if(query.trim() === "") return;
    setloading(true);
    const results = await fetchrecipe(query);
      setrecipes(results);
      setloading(false);  
  };

  const clearSearch = () =>{
    setsearchQuery("");
    setrecipes([]);
  }
  const Showmore = () =>{
    setVisibleCount((prev) => prev+5)
  }
  if(loading) return <Loader />
  return (
    <div className='home-container'>
      <Searchbar onSearch={handleSearch} onClear={clearSearch} />
      {
        searchQuery ? (
        <div className='section'>
          <h2>Search Result for "{searchQuery}"</h2>
          {
            recipes.length>0 ? ( 
            <div className='recipe-grid'>
              {
                 recipes.map((r)=>(
                  <RecipeCard 
                       key={r.idMeal} 
                       recipe={r} 
                       selected={()=>setSelectedrecipe(r)}
                  />
                ))
              }
            </div>
            ):(<p>No Recipes Found for "{searchQuery}"</p>)
          }
        </div>) : (
        <>
          <div className='section'>
        <h2>Chicken Recipes</h2>
        <div className='recipe-grid'>
          {chickenRecipes.map((r)=>(
            <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedrecipe} />
          ))}
        </div>
      </div>
      
      <div className='section'>
        <h2>Soup Recipes</h2>
        <div className='recipe-grid'>
          {soupRecipes.map((r)=>(
            <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedrecipe}/>
          ))}
        </div>
      </div>

      <div className='section'>
        <h2>Explore ALL Recipes</h2>
        <div className='recipe-grid'>
          {ExploreAll.slice(0,VisibleCount).map((r)=>(
            <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedrecipe}/>
          ))}
        </div>
          {VisibleCount < ExploreAll.length && (
            <button className="loadmore" onClick={Showmore}>Show More</button>)}
      </div>
        </>)
      }
      {
        selectedrecipe && <RecipeModel recipe={selectedrecipe} onClose={()=>setSelectedrecipe(null)}/>
      }
    </div>
  )
}

export default Home