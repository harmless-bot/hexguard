import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Research from './pages/Research'
import Lab from './pages/Lab'
import Projects from './pages/Projects'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/"         element={<Home />} />
            <Route path="/research" element={<Research />} />
            <Route path="/lab"      element={<Lab />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <div className="container">
            <div className="footer-inner">
              <div className="footer-brand">
                <span className="footer-logo mono text-green">HEX<span style={{color:'var(--accent-cyan)'}}>GUARD</span></span>
                <p className="footer-tagline">AI Security Research Platform</p>
              </div>
              <div className="footer-meta">
                <span className="mono" style={{color:'var(--text-muted)', fontSize:'12px'}}>
                  Divyanshu Rai · 2025
                </span>
                <span className="mono" style={{color:'var(--text-muted)', fontSize:'12px', marginTop:'4px', display:'block'}}>
                  Educational & Research Purposes Only
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
