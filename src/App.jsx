import { useState } from "react";
import NavigationMenu from "./NavigationMenu";
import logo from "./assets/logo.svg";
import HeroSection from "./HeroSection";

function App() {
  




  return (

    <div className="main-container">

    <header> 
      <img src={logo} alt="Logo" className="header-image" />
      <NavigationMenu />
    </header>

    <main> 
      <HeroSection />
    </main>


    <footer>

    </footer>
    </div>
  )
}

export default App;