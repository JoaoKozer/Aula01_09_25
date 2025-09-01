import { useState } from "react";
import "./App.css";


function App() {
  var nome = "João";
  var sobrenome = "Kozer"
  const [name, setName,]  = useState()
  const [sobreNome, setSobrenome,]  = useState()

  function mudarNome(event) {
   nome = event.target.value;
   setName(event.target.value)
    
  }
  function mudarSobrenome(event) {
    sobrenome = event.target.value
    setSobrenome(event.target.value)
  }
  return (
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome} />
      <input onChange={mudarSobrenome}/>
      1
      <p>{nome}</p>
      <p>{sobrenome}</p>
      
      <p>Agora via useState : {name}</p>
      <p>Agora via useState : {sobreNome}</p>
    </>
  );
}

export default App;
