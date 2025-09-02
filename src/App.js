import React from "react"; 
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NutritionMeter from "./NutritionMeter"; 
import Login from "./components/Login";
import Signup from "./components/Signup"
  
function App() { 
  return ( 
    <div className=""> 
      <BrowserRouter>
          <div className="container">
            <div className="row">
              <div className="col-xd">
                <Routes>
                  <Route path="/" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/home" element={<NutritionMeter/>} />
                  </Routes>
                  </div>
                  </div></div></BrowserRouter>
    </div> 
  ); 
} 
  
export default App;