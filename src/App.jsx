import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Staff from './components/Staff';
import Rehab from './components/Rehab';
import Access from './components/Access';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Staff />
        <Rehab />
        <Access />
      </main>
      <Footer />
    </div>
  )
}

export default App
