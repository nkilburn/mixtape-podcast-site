
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Episodes from './pages/Episodes';
import Playlists from './pages/Playlists';
import About from './pages/About';
import Header from './components/Header';
import Footer from './components/Footer';
import MiniPlayer from './components/MiniPlayer';

const App: React.FC = () => {
  const [currentTrack, setCurrentTrack] = useState({
    title: 'The Architecture of Sound',
    episode: 'S2 EP.14',
    time: '04:22',
    isPlaying: false
  });

  return (
    <Router>
      <div className="flex flex-col min-h-screen relative">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/episodes" element={<Episodes />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />
        
        {/* Sticky Global Mini Player */}
        <MiniPlayer 
          track={currentTrack} 
          onPlayPause={() => setCurrentTrack(prev => ({ ...prev, isPlaying: !prev.isPlaying }))}
        />
      </div>
    </Router>
  );
};

export default App;
