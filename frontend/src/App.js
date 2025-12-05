import { useEffect, useState } from "react";
import Header from "./components/header";
import Rule from "./components/Rule";
import Game from "./components/Game";
import Home from "./components/Home";
import About from "./components/About";
import Statistics from "./components/Statistic";
import History from "./components/History";
import Login from "./components/Login";
import "./CSS/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [ws, setWs] = useState(null);
  const [joueurs, setJoueurs] = useState([]);
  const [selectedCell, setSelectedCell] = useState({ x: 0, y: 0 });
  const [shots, setShots] = useState([]); // cases tirées
  const [user, setUser] = useState("Michel");

  // Connexion WebSocket
  useEffect(() => {
    const socket = new WebSocket(process.env.REACT_APP_WS_URL);
    fetch(`${process.env.REACT_APP_API_URL}/joueurs`)

    socket.onopen = () => console.log("WebSocket connecté");
    setWs(socket);
    return () => socket.close();
  }, []);

   // Reception WebSocket
  useEffect(() => {
    if (!ws) return;
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.action === "move") {
        setSelectedCell({ x: data.x, y: data.y });
      } else if (data.action === "tir") {
        setShots((prev) => [...prev, { x: data.x, y: data.y, resultat: data.resultat }]);
      }
    };
  }, [ws]);

  // Charger les joueurs via API
  useEffect(() => {
    fetch("http://localhost:3001/api/joueurs")
      .then((res) => res.json())
      .then((data) => setJoueurs(data))
      .catch(console.error);
  }, []);

  const handleLogin = () => {

  };

  const handleLogout = () => {
    const response = window.confirm("Voulez-vous vraiment vous déconnecter du compte ?");
    if(response){
      console.log("Fermeture de la connexion");

      setShots([]);
      setSelectedCell({x : 0, y: 0});
      setUser(null);

    }
  };

  if(!user){
    return <Login sendUser={handleLogin} />
  };

  return (
    <div className="App">
      <BrowserRouter>
        <div className="app-container">
          <Header onLogout={handleLogout}/>
          <Routes>
            <Route path="/" element={<Home />}>
            </Route>
            <Route path="/play" element={<Game shots={shots} cell={selectedCell} />}>
            </Route>
            <Route path="/regles" element={<Rule />}>
            </Route>
            <Route path="/propos" element={<About />}>
            </Route>
            <Route path="/history" element={<History />}>
            </Route>
            <Route path="/statistique" element={<Statistics />}>
            </Route>  
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
