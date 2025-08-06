import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import Analysis from './components/Analysis';
import About from './components/About';
import Model from './components/Model';
import RealTime from './components/RealTime';
import MusicSession from './components/MusicSession';
import PastSessions from './components/PastSessions';
import './styles/App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/model" element={<Model />} />
          <Route path="/realtime" element={<RealTime />} />
          <Route path="/music-session" element={<MusicSession />} />
          <Route path="/past-sessions" element={<PastSessions />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
