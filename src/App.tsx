import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import SearchMovies from "./pages/SearchMovies";
import SavedMovies from "./pages/SavedMovies";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";

const App: React.FC = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Navigate to="/search" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/search" element={
        <PrivateRoute>
          <SearchMovies />
        </PrivateRoute>
      } />
      <Route path="/saved" element={
        <PrivateRoute>
          <SavedMovies />
        </PrivateRoute>
      } />
      
      <Route path="*" element={<Navigate to="/search" />} />
    </Routes>
  </Router>
);

export default App;
