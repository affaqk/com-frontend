import About from "./About.jsx"
import Home from "./Home.jsx"
import Navbar from "./Navbar.jsx"
import "./App.css"
import { Route, Routes } from "react-router-dom"
import Contact from "./Contact.jsx"
import Footer from "./Footer.jsx"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/about-us" element = {<About/>}/>
        <Route path = "/contact-us" element = {<Contact/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App