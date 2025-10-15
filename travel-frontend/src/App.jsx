import  {BrowserRouter as Router, Routes, Route}   from "react-router-dom";
import Home from './Home';
import Visited from './Visited';
import Loved from './Loved';
import './style.css';
function App(){
  return (
    <>
    <Router>
      <Routes>
        <Route path ='/' element={<Home/>}></Route>
        <Route path ='/visited' element={<Visited/>}></Route>
        <Route path ='/loved' element={<Loved/>}></Route>
      </Routes>
    </Router>

    </>
  )
}
export default App;