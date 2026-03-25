import { owls } from "./owl.js";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  //LocalStorage og useState for å lagre favoritter
const [favourites, setFavourites] = useState([]);

useEffect(() => {
  const saved = localStorage.getItem("favourites");
  if (saved) {
    setFavourites(JSON.parse(saved));
  }
}, []);

useEffect(() => {
  localStorage.setItem("favourites", JSON.stringify(favourites));
}, [favourites]);

  return (<div>
    <h1>Noctuae</h1>
    <ul>
      {owls.map((owl) => (
        <li key={owl.id}>
          <h2>{owl.commonName}({owl.scientificName})</h2>
          <p><strong>Habitat:</strong> {owl.habitat}</p>
          <p><strong>Wingspan:</strong> {owl.wingspan}</p>
          <img src={owl.image} alt={owl.pic} style={{ width: "500px", height: "auto" }} />
          <hr/>
        </li>
      ))}
    </ul>
  </div>)
};


export default App;
