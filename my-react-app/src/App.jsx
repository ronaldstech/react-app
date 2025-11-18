import { useState } from "react";

function App() {

  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }
  return (
    <form>
      <label>Enter your first name</label><br></br>
      <input type="text" value={name} onChange={handleChange}/>
      <p>Your name is: {name}</p>
    </form>
  );
}

export default App;