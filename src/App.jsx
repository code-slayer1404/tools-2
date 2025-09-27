import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ToolsPage from "./components/ToolsPage";
import { useTheme } from "./contexts/ThemeContext";
import { useEffect } from "react";
import Footer from "./components/Footer";
import Test from "./components/Test";
import ReactLogo from "./assets/react.svg"

function App() {
  const { theme } = useTheme();
  const image = <img src={ReactLogo} alt="React Logo" />

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  return (
    <>
      
        <Router>
          <Navbar></Navbar>
          {image}
          <Header></Header>
          <Routes>
            <Route path="/" element={<ToolsPage />} />
          </Routes>
          <Test></Test>
          <Footer></Footer>
        </Router>
    
    </>
  );
}

export default App;
