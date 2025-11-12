import React from 'react'
import "./App.css";
import Header from './component/header/Header';
import Home from './component/home/Home'; 
import About from './component/about/About';  
import Skills from './component/skills/Skills'
import Services from './component/services/Services';
import Qualification from './component/qualification/Qualification';
import Project from './component/project/Project'; 
import Certificate from './component/certificate/Certificate'; 
import Contact from './component/contact/Contact';
import Fotter from './component/footer/Fotter'


const App = () => {
  return (
    <>
    <Header/>

    <main className="main">
      <Home/>
      <About/>
      <Skills/>
      <Services/>
      <Qualification/>
      <Project/>
      <Certificate/>
      <Contact/>
      <Fotter/>
    </main>
    </>
  )
}

export default App
