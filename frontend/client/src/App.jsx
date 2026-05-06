import { useEffect } from "react";

function App() {

  useEffect(() => {

    fetch(`${import.meta.env.VITE_API_URL}/api/message`)
      .then((res) => res.json())
      .then((data) => console.log(data));

  }, []);

  return (
    <div>
      <h1>Frontend Running</h1>
    </div>
  );
}

export default App;