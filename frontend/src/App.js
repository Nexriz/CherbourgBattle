import React, { useEffect, useState } from "react";
import Grid from "./components/Grid";
import Header from "./components/header";
import "./CSS/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [ws, setWs] = useState(null);
  const [joueurs, setJoueurs] = useState([]);

  // Connexion WebSocket
  useEffect(() => {
    const socket = new WebSocket(process.env.REACT_APP_WS_URL);
    fetch(`${process.env.REACT_APP_API_URL}/joueurs`)

    socket.onopen = () => console.log("WebSocket connecté");
    setWs(socket);
    return () => socket.close();
  }, []);

  // Charger les joueurs via API
  useEffect(() => {
    fetch("http://localhost:3001/api/joueurs")
      .then((res) => res.json())
      .then((data) => setJoueurs(data))
      .catch(console.error);
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <div className="">
          <Header />
          <Routes>
            <Route path="/" exact>
            </Route>
            <Route path="/play">
            </Route>
            <Route path="/regles">
            </Route>
            <Route path="/propos">
            </Route>
            <Route path="/history">
            </Route>
            <Route path="/statistique">
            </Route>  
          </Routes>
        </div>
      </BrowserRouter>
      <Grid ws={ws} />
      <ul>
        {joueurs.map((j) => (
          <li key={j.id}>{j.pseudo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
