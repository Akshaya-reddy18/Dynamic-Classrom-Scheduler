import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ClassroomScheduler from './pages/ClassroomScheduler';
import '@/App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ClassroomScheduler />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
