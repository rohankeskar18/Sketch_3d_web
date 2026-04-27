import { useState } from "react";
import Canvas2D, { type Shape } from "./components/Canvas2D";
import Scene3D from "./components/Scene3D";
import { exportToSTL } from "./utils/stlExporter";
import * as THREE from "three";
import "./App.css";

export default function App() {
  const [shape, setShape] = useState<Shape | null>(null);
  const [selectedShape, setSelectedShape] = useState<"square" | "rectangle" | "circle" | null>(null);
  const [mode, setMode] = useState<'2d' | '3d'>('2d');

  const handleExportSTL = () => {
    if (shape) {
      
      let geometry: any = null;
      if (shape.type === "square" && shape.size) {
        const size = shape.size / 100;
        geometry = new THREE.BoxGeometry(size, size, size);
      } else if (shape.type === "rectangle" && shape.width && shape.height) {
        geometry = new THREE.BoxGeometry(shape.width / 100, shape.height / 100, 1);
      } else if (shape.type === "circle" && shape.radius) {
        geometry = new THREE.SphereGeometry(shape.radius / 100);
      }
      if (geometry) {
        const filename = `${shape.type}_${Date.now()}.stl`;
        exportToSTL(geometry, filename);
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>2D to 3D Shape Converter</h1>
        <p>Draw a 2D shape and convert it to 3D</p>
      </header>

      <div className="toolbar">
        <button
          className={`toolbar-btn ${selectedShape === "square" ? "active" : ""}`}
          onClick={() => setSelectedShape("square")}
        >
          ⬛ Square
        </button>
        <button
          className={`toolbar-btn ${selectedShape === "rectangle" ? "active" : ""}`}
          onClick={() => setSelectedShape("rectangle")}
        >
          ▭ Rectangle
        </button>
        <button
          className={`toolbar-btn ${selectedShape === "circle" ? "active" : ""}`}
          onClick={() => setSelectedShape("circle")}
        >
          ● Circle
        </button>        <button className="toolbar-btn" onClick={() => {}}>
          Convert to 3D
        </button>
      </div>

      <div className="main-view">
        {mode === '2d' ? (
          <Canvas2D selectedShape={selectedShape} onShapeDrawn={setShape} />
        ) : (
          <Scene3D shape={shape} />
        )}
      </div>

      <div className="toggle-container">
        {shape && (
          <button
            className="toggle-btn"
            onClick={() => setMode(mode === '2d' ? '3d' : '2d')}
          >
            {mode === '2d' ? 'Convert to 3D' : 'Back to 2D'}
          </button>
        )}
        {mode === '3d' && shape && (
          <button className="export-btn" onClick={handleExportSTL}>
            Export STL
          </button>
        )}
      </div>

     
    </div>
  );
}