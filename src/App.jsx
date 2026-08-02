import React from "react";
import "./style.css";
import { useRoutes } from "react-router-dom";
import router from "./routes";
import routes from "./routes";

function App() {
  let router = useRoutes(routes);
  return <>{router}</>;
}

export default App;
