import { useState } from "react";
import "./App.css";
import { Route, Routes, Link, useNavigate } from "react-router-dom";
import DemoForm from "./DemoForm";
import Thankyou from "./Thankyou";
function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<DemoForm />} />
        <Route path="/thankyou" element={<Thankyou />} />

      </Routes>
    </div>
  );
}

export default App;
