import React, { useEffect, useState } from "react";
import Grid from "./components/Grid";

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
    <div style={{ padding: "20px" }}>
      <h1>Bataille Navale</h1>
      <Grid ws={ws} />
      <h2>Joueurs :</h2>
      <ul>
        {joueurs.map((j) => (
          <li key={j.id}>{j.pseudo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
