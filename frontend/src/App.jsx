import { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import KeyOnboarding from './components/KeyOnboarding';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Research from './pages/Research';
import Lab from './pages/Lab';
import Visualizations from './pages/Visualizations';

function App() {
  const { isAuthenticated } = useContext(AppContext);

  return (
    <div className="min-h-screen relative z-10 flex flex-col">
      {!isAuthenticated && <KeyOnboarding />}
      
      {isAuthenticated && (
        <>
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/research" element={<Research />} />
              <Route path="/lab" element={<Lab />} />
              <Route path="/visualizations" element={<Visualizations />} />
            </Routes>
          </main>
        </>
      )}
    </div>
  );
}

export default App;
