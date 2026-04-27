import { useRef, useEffect, useState } from "react";

interface Canvas2DProps {
  selectedShape: "square" | "rectangle" | "circle" | null;
  onShapeDrawn: (shape: Shape) => void;
}

export interface Shape {
  type: "square" | "rectangle" | "circle";
  size?: number; // for square
  width?: number; // for rectangle
  height?: number; // for rectangle
  radius?: number; // for circle
}

export default function Canvas2D({ selectedShape, onShapeDrawn }: Canvas2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });
  const [drawnShape, setDrawnShape] = useState<Shape | null>(null);

  const width = 500;
  const height = 500;

  // Redraw canvas
  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas with white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = "#f0f0f0";
    ctx.lineWidth = 1;
    const gridSize = 20;
    for (let i = 0; i <= width; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i <= height; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Draw border
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);

    // Draw preview while dragging
    if (isDrawing && selectedShape) {
      drawShapePreview(ctx, selectedShape, startPos, currentPos);
    }

    // Draw final shape if exists
    if (drawnShape) {
      drawShape(ctx, drawnShape);
    }
  };

  const drawShapePreview = (
    ctx: CanvasRenderingContext2D,
    shape: string,
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    ctx.strokeStyle = "#0066cc";
    ctx.fillStyle = "rgba(0, 102, 204, 0.2)";
    ctx.lineWidth = 2;

    const width = Math.abs(end.x - start.x);
    const height = Math.abs(end.y - start.y);
    const size = Math.max(width, height);

    if (shape === "square") {
      ctx.fillRect(start.x, start.y, size, size);
      ctx.strokeRect(start.x, start.y, size, size);
    } else if (shape === "rectangle") {
      ctx.fillRect(start.x, start.y, width, height);
      ctx.strokeRect(start.x, start.y, width, height);
    } else if (shape === "circle") {
      const radius = size / 2;
      ctx.beginPath();
      ctx.arc(start.x, start.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  };

  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape) => {
    ctx.strokeStyle = "#ff6600";
    ctx.fillStyle = "rgba(255, 102, 0, 0.3)";
    ctx.lineWidth = 2;

    if (shape.type === "square" && shape.size) {
      const centerX = width / 2;
      const centerY = height / 2;
      const offset = shape.size / 2;
      ctx.fillRect(centerX - offset, centerY - offset, shape.size, shape.size);
      ctx.strokeRect(centerX - offset, centerY - offset, shape.size, shape.size);
    } else if (shape.type === "rectangle" && shape.width && shape.height) {
      const centerX = width / 2;
      const centerY = height / 2;
      ctx.fillRect(centerX - shape.width / 2, centerY - shape.height / 2, shape.width, shape.height);
      ctx.strokeRect(centerX - shape.width / 2, centerY - shape.height / 2, shape.width, shape.height);
    } else if (shape.type === "circle" && shape.radius) {
      const centerX = width / 2;
      const centerY = height / 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, shape.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  };

  useEffect(() => {
    redraw();
  }, [isDrawing, startPos, currentPos, selectedShape, drawnShape]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedShape) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    setIsDrawing(true);
    setStartPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    setCurrentPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseUp = () => {
    if (!isDrawing || !selectedShape) return;

    const deltaX = Math.abs(currentPos.x - startPos.x);
    const deltaY = Math.abs(currentPos.y - startPos.y);
    const size = Math.max(deltaX, deltaY);

    if (size > 10) {
      let shape: Shape = {} as Shape;

      if (selectedShape === "square") {
        shape = { type: "square", size };
      } else if (selectedShape === "rectangle") {
        shape = { type: "rectangle", width: deltaX, height: deltaY };
      } else if (selectedShape === "circle") {
        shape = { type: "circle", radius: size / 2 };
      }

      setDrawnShape(shape);
      onShapeDrawn(shape);
    }

    setIsDrawing(false);
  };

  const handleReset = () => {
    setDrawnShape(null);
    setIsDrawing(false);
  };

  return (
    <div className="canvas-container">
      <div className="canvas-header">
        <h2>Draw 2D Shape</h2>
        <p className="hint">Drag on canvas to draw the selected shape</p>
      </div>

      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="canvas-2d"
      />

      <div className="canvas-info">
        {drawnShape && <p>Shape: {drawnShape.type}</p>}
        {!drawnShape && <p>No shape drawn yet</p>}
      </div>

      <div className="button-group">
        <button onClick={handleReset}>🔄 Reset</button>
      </div>
    </div>
  );
}
