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

  const handleAnswerClick = (option) => {
    if (option === question.correctAnswer) {
      console.log("Correct Answer!");
    } else {
      console.log("Wrong Answer!");
    }
  
    setCurrentQuestion(currentQuestion + 1)};

    function Displaywin () {
    if (currentQuestion >= questions.length) {
      return <h2>Congratulations! You've completed the quiz!</h2>;
    }
    return null;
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
      <h2>{question.questions}</h2>
      <ul>
        {question.options.map((option) => (
          <button key={option} onClick={() => handleAnswerClick(option)}>
            {option}
          </button>
        ))}
      </ul>
    </div>

    <Displaywin />
  </div>);




export default App;
