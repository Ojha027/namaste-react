import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import RestuContainer from "./Components/Body";

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <RestuContainer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
