import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      
      {/* Placeholder sections */}
      <section id="about" style={{ minHeight: '100vh', padding: '100px 20px', background: '#f8f9fa' }}>
        <div className="container">
          <h2>About Section</h2>
          <p>Content coming soon...</p>
        </div>
      </section>
      
      <section id="succes-sstories" style={{ minHeight: '100vh', padding: '100px 20px' }}>
        <div className="container">
          <h2>succes-sstories</h2>
          <p>Content coming soon...</p>
        </div>
      </section>
      
      <section id="apply-now" style={{ minHeight: '100vh', padding: '100px 20px', background: '#f8f9fa' }}>
        <div className="container">
          <h2>apply-now</h2>
          <p>Content coming soon...</p>
        </div>
      </section>
      
      <section id="contact" style={{ minHeight: '100vh', padding: '100px 20px' }}>
        <div className="container">
          <h2>Contact Section</h2>
          <p>Content coming soon...</p>
        </div>
      </section>
    </div>
  );
}

export default App;