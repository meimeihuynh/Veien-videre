import { owls } from "./owl.js";

function App() {
  return (<div>
    <h1>Noctuae</h1>
    <ul>
      {owls.map((owl))} = (
        <li key={owl.id}>
          <h2>{owl.commonName} | ({owl.scientificName})</h2>
          <p><strong>Habitat:</strong> {owl.habitat}</p>
          <p><strong>Wingspan:</strong> {owl.wingspan}</p>
          <img src={owl.image} alt={owl.commonName} style={{ width: "300px", height: "auto" }} />
        </li>
      )
    </ul>
  </div>)
};

export default App;
