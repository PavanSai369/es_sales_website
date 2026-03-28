
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Partnerships from './components/Partnerships';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Partnerships />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
