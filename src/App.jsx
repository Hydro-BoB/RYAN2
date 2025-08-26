import Silk from "./Silk";
import "./index.css";

function App() {
  return (
    <div className="app">
      <div className="card">
        <Silk
          speed={5}
          scale={1}
          color="#7B7481"
          noiseIntensity={1.5}
          rotation={0}
        />
        <h1>Card 1</h1>
        <h1 className="scroll">Scroll down</h1>
      </div>

      <div className="card">
        <Silk
          speed={3}
          scale={1.2}
          color="#FFD93D"
          noiseIntensity={2}
          rotation={0.2}
        />
        <h1>Card 2</h1>
      </div>

      <div className="card">
        <Silk
          speed={4}
          scale={0.8}
          color="#FF9A00"
          noiseIntensity={1.8}
          rotation={0.5}
        />
        <h1>Card 3</h1>
      </div>

      <div className="card">
        <Silk
          speed={2}
          scale={1}
          color="#4F200D"
          noiseIntensity={1.2}
          rotation={0.1}
        />
        <h1>Card 4</h1>
      </div>
    </div>
  );
}

export default App;
