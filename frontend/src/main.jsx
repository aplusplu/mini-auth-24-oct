import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// comment these out temporarily if you suspect CSS path issues
// import "./styles/glass.css";
// import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
