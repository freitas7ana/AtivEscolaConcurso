import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Concursos from "./components/Concursos";
import Sobre from "./components/Sobre";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/concursos">Concursos</Link> | 
        <Link to="/sobre">Sobre</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/concursos" element={<Concursos />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </>
  );
}

export default App;
