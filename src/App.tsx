import Hero from "./assets/components/Hero";
import Navbar from "./assets/components/Navbar";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <div>
        <Navbar />
        <Hero />

        {/* 
        <Routes>
          <Route path="/" element={<Navbar />} />
           <Route path="/" element={<Hero />} />
        </Routes> */}
      </div>
    </>
  );
};

export default App;
