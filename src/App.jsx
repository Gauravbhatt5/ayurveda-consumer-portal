
import React from "react";
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Common/Navbar";
import Shop from "./Pages/Shop";
import Home from "./Pages/Home";
import ForumPage from "./Pages/Forum";


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/forum" element={<ForumPage />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
