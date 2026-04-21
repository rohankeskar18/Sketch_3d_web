import { useRef, useState } from "react";

type ShapeType = "rectangle" | "square" | "circle";

type Shape = {
  type: ShapeType;
  x: number;
  y: number;
  w: number;
  h: number;
};

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [shapeType, setShapeType] = useState<ShapeType>("rectangle");
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [movingIndex, setMovingIndex] = useState<number | null>(null);
  const [start, setStart] = useState({ x: 0, y: 0 });

  // Redraw all shapes
  const redraw = (ctx: CanvasRenderingContext2D, shapes: Shape[]) => {
    ctx.clearRect(0, 0, 500, 500);

    shapes.forEach((s) => {
      if (s.type === "rectangle") {
        ctx.strokeRect(s.x, s.y, s.w, s.h);
      }

      if (s.type === "square") {
        const size = Math.min(Math.abs(s.w), Math.abs(s.h));
        ctx.strokeRect(s.x, s.y, size, size);
      }

      if (s.type === "circle") {
        const r = Math.sqrt(s.w * s.w + s.h * s.h);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
  };

  // Check if click inside shape
  const isInside = (x: number, y: number, s: Shape) => {
    if (s.type === "circle") {
      const r = Math.sqrt(s.w * s.w + s.h * s.h);
      return Math.sqrt((x - s.x) ** 2 + (y - s.y) ** 2) <= r;
    }
    return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;

    // check existing shape
    for (let i = shapes.length - 1; i >= 0; i--) {
      if (isInside(x, y, shapes[i])) {
        setMovingIndex(i);
        setStart({ x, y });
        return;
      }
    }

    setDrawing(true);
    setStart({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;

    // Move shape
    if (movingIndex !== null) {
      const dx = x - start.x;
      const dy = y - start.y;

      const updated = [...shapes];
      updated[movingIndex].x += dx;
      updated[movingIndex].y += dy;

      setShapes(updated);
      setStart({ x, y });
      redraw(ctx, updated);
      return;
    }

    // Draw preview
    if (!drawing) return;

    redraw(ctx, shapes);

    const w = x - start.x;
    const h = y - start.y;

    if (shapeType === "rectangle") {
      ctx.strokeRect(start.x, start.y, w, h);
    }

    if (shapeType === "square") {
      const size = Math.min(Math.abs(w), Math.abs(h));
      ctx.strokeRect(
        start.x,
        start.y,
        w < 0 ? -size : size,
        h < 0 ? -size : size
      );
    }

    if (shapeType === "circle") {
      const r = Math.sqrt(w * w + h * h);
      ctx.beginPath();
      ctx.arc(start.x, start.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;

    if (drawing) {
      const newShape: Shape = {
        type: shapeType,
        x: start.x,
        y: start.y,
        w: x - start.x,
        h: y - start.y,
      };

      const updated = [...shapes, newShape];
      setShapes(updated);
      redraw(ctx, updated);
    }

    setDrawing(false);
    setMovingIndex(null);
  };

  // 🔥 Clear All Shapes
  const clearAll = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, 500, 500);
    setShapes([]);
  };

  return (
    <div>
      <h3>Draw & Move Shapes</h3>

      <button onClick={() => setShapeType("rectangle")}>Rectangle</button>
      <button onClick={() => setShapeType("square")}>Square</button>
      <button onClick={() => setShapeType("circle")}>Circle</button>
      <button onClick={clearAll}>Clear All</button>

      <br /><br />

      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        style={{ border: "1px solid black" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />
    </div>
  );
}