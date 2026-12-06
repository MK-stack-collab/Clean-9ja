import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RequestPickup from "./pages/RequestPickup";
import Schedule from "./pages/Schedule";
import "./App.css";

export default function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/request" element={<RequestPickup />} />
                <Route path="/schedule" element={<Schedule />} />
            </Routes>
        </Router>
    );
}