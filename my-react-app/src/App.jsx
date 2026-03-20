import { useState, useEffect } from 'react';

function App() {
  const [owlImage, setOwlImage] = useState(assets/Borealowl.jpg);
  return (
    <div className="Owlpic">
      <h1>my favourite owl</h1>
      <img src={owlImage} alt="My Favourite Owl" />
    </div>
  )

}

export default App
