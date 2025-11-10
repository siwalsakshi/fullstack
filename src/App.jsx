import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/nav";
import Book from "./components/Book";
import Login from "./components/login";
import Register from "./components/register";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div id="adi">
        <Routes>
          {/* Home Page (Books) */}
          <Route
            path="/"
            element={
              <div id="book">
                <Book image="https://thumbs.dreamstime.com/b/pastel-geometric-math-book-cover-251577903.jpg" title="Math" Price={200} />
                <Book image="https://www.shutterstock.com/shutterstock/photos/2309245545/display_1500/stock-photo-physics-class-and-book-cover-idea-2309245545.jpg" title="Physics" Price={500} />
                <Book image="https://images.booksense.com/images/352/610/9781727610352.jpg" title="Chemistry" Price={900} />
              </div>
            
            }
          />

          {/* Login Page */}
          <Route path="/login" element={<Login />} />

          {/* Register Page */}
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;