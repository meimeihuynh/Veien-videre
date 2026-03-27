import { owls } from "./owl.js";
import "./App.css";
import { useState, useEffect } from "react";
import { questions } from "./quizdata.js";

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
      setFavourites(favourites.filter((fav) => fav !== id));
    } else {
      setFavourites([...favourites, id]);
    }
  };

  //--------------------------------
  //Quiz
  //--------------------------------

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const question = questions[currentQuestion];

  function Displaywin () {
    if (currentQuestion >= questions.length) {
      return <h2>Congratulations! You've completed the quiz!</h2>;
    }
  }
  



  //-----------------------------------
  //JSX
  //----------------------------------

  return (<div>
    <h1>NoctuaDex</h1>
    <ul>
      {owls.map((owl) => (
        <li key={owl.id}>
          <h2>{owl.commonName}({owl.scientificName})</h2>
          <p><strong>Habitat:</strong> {owl.habitat}</p>
          <p><strong>Wingspan:</strong> {owl.wingspan}</p>
          <img src={owl.image} alt={owl.pic} style={{ width: "500px", height: "auto" }} />
          <button onClick={() => toggleFavourite(owl.id)}>
          {favourites.includes(owl.id) ? "★" : "☆"}
          </button>
          <hr />
        </li>
      ))}
    </ul>

    <h1>Quiz</h1>
    <div className="quiz-container">
      <h2>{questions.questions[currentQuestion]}</h2>
      <ul>
        {questions.options[currentQuestion].map((options) => (
          <button key={options}>{options}</button>
        ))}
        <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>Next Question
        </button>
      </ul>
    </div>

    <Displaywin />
  </div>);
}



export default App;
