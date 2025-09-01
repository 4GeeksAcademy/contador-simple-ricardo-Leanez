import React from "react";
import ReactDOM from "react-dom/client";
import SecondsCounter from "./components/SecondsCounter.jsx";

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(<SecondsCounter start={10} countdown={true} alertAt={0} />);
window.onload = () => {
  renderCounter();
  setInterval(() => {
    secondsElapsed++;
    renderCounter();
  }, 1000);
};