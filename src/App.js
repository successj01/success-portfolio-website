//import logo from './logo.svg';
//import './App.css';
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About"
import Project from "./components/Project"
import Blogs from "./components/Blogs"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0a24] via-[#3b1766] to-[#5b1f8c]">
      <Navbar />
      <Home />
      <About />
      <Project />
      <Blogs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
