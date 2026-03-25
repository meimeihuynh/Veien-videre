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

const toggleFavourite = (id) => {
  if (favourites.includes(id)) {
    setfavourites(favourites.filter((fav) => fav !== id));
  } else {
    setFavourites([...favourites, id]);
  }
};

//-----------------------------------
//JSX
//----------------------------------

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

<button onClick={() => toggleFavourite(owl.id)}>
  {favourites.includes(owl.id) ? "⭐" : "☆"}
</button>
}



export default App;
