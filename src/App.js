import React from "react";
import internalImage from "./images/welcome.jpg";

function App() {
  const userName = "Aiswarya";

  console.log("React app started");

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      
      <div className="card text-center shadow p-3" style={{ width: "25rem" }}>
        
        {/* Heading with inline CSS */}
        <h2 style={{ color: "purple", fontWeight: "bold" }}>
          Welcome to React Learning, {userName}
        </h2>

        {/* Internal Image */}
        <img
          src={internalImage}
          alt="Internal"
          className="img-fluid mx-auto d-block my-3 rounded"
          style={{ width: "200px" }}
        />

        {/* External Image */}
        <img
          src="https://images.unsplash.com/photo-1587620962725-abab7fe55159"
          alt="External"
          className="img-fluid mx-auto d-block my-3 rounded"
        />

        {/* Description */}
        <p className="text-primary fw-semibold">
          This is your first card with images and styles!
        </p>

      </div>
    </div>
  );
}

export default App;