import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import FormBuilder from "./pages/FormBuilder";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/forms/new" element={<FormBuilder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
