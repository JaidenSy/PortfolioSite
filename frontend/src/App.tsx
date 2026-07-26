import React from 'react';
import NavBar from './components/Navbar/Navbar.tsx';
import Hero from './components/Hero/Hero.tsx';
import Services from './components/Services/Services.tsx';
import Process from './components/Process/Process.tsx';
import Work from './components/Work/Work.tsx';
import About from './components/About/About.tsx';
import Contact from './components/Contact/Contact.tsx';
import Footer from './components/Footer/Footer.tsx';
import './static/App.css';

const App = () => (
  <div className="App">
    <NavBar />
    <main>
      <Hero />
      <Services />
      <Process />
      <Work />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default App;
