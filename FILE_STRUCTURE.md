# 2D to 3D Shape Transformer - File Structure & Guide

## Project Overview
This is a React + TypeScript + Three.js web application that allows users to draw 2D polygons and transform them into 3D extruded models in real-time.

## Current File Structure
```
Sketch_3d_web/
├── src/
│   ├── components/
│   │   ├── Canvas2D.tsx          # 2D drawing component
│   │   └── Scene3D.tsx           # 3D rendering component
│   ├── utils/
│   │   ├── shapeGenerator.ts     # (legacy - optional)
│   │   └── polygonToGeometry.ts  # Triangulation & extrusion logic
│   ├── App.tsx                   # Main app container
│   ├── App.css                   # Application styling
│   ├── index.css                 # Global styles
│   └── main.tsx                  # Entry point
├── public/                        # Static assets
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── vite.config.ts                # Vite build config
└── eslint.config.js              # Linting rules
```

## Key Components

### 1. Canvas2D.tsx
**Purpose**: Provides a 2D canvas where users draw polygons by clicking points.

**Features**:
- Click to add points to your polygon
- Visual feedback with:
  - Orange points for current vertices
  - Green point for starting vertex
  - Blue lines connecting points
  - Green dashed line showing closure
- Grid background for reference
- Undo and Reset buttons
- Click near first point to complete the shape

**Props**:
```typescript
interface Canvas2DProps {
  onPolygonComplete: (points: number[][]) => void;
  width?: number;  // Default: 400
  height?: number; // Default: 400
}
```

### 2. Scene3D.tsx
**Purpose**: Renders the 3D extruded model using React Three Fiber.

**Features**:
- Auto-rotating 3D model
- Interactive controls:
  - **Drag**: Rotate model
  - **Scroll**: Zoom in/out
  - **Right-click drag**: Pan
- Grid and axes helpers for orientation
- Professional lighting setup (3 light sources)
- Double-sided material for visibility

**Props**:
```typescript
interface Scene3DProps {
  points: number[][];
}
```

### 3. polygonToGeometry.ts
**Purpose**: Utility functions for polygon transformation.

**Key Functions**:
- `createExtrudedGeometry(points, extrusion)`: Converts 2D polygon to 3D using earcut triangulation
- `normalizePoints(points, width, height)`: Scales polygon to fit rendering space

**Algorithm**:
1. Takes 2D polygon points
2. Triangulates using ear clipping (earcut library)
3. Creates two faces (top and bottom)
4. Generates side faces by connecting vertices
5. Computes vertex normals for proper lighting

## How It Works

### Drawing Phase
1. User clicks on the 2D canvas to place points
2. Each click adds a vertex to the polygon
3. Points are connected with lines
4. A dashed line shows the closing edge
5. Click near the first point (within 10px) to complete the shape

### Transformation Phase
1. 2D points are normalized to fit the 3D scene
2. Earcut algorithm triangulates the polygon
3. ExtrudeGeometry creates 3D form with:
   - Bottom face (triangulated)
   - Top face (triangulated, reversed)
   - Side faces (rectangles + triangles)
4. Vertex normals are computed for lighting

### Rendering Phase
1. Three.js renders with:
   - Phong material (shininess: 100)
   - 3 light sources for depth
   - Blue color (#0066cc)
   - Double-sided rendering
2. Orbit controls allow full interaction
3. Auto-rotation provides visual feedback

## Dependencies

### Core
- **react**: UI framework
- **typescript**: Type safety
- **three**: 3D graphics
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful Three.js utilities

### Development
- **vite**: Fast build tool
- **eslint**: Code linting

### Utilities
- **earcut**: Polygon triangulation (efficient ear clipping algorithm)

## Running the App

### Development
```bash
npm run dev
# Opens at http://localhost:5174
```

### Production Build
```bash
npm run build
npm run preview
```

## Component Hierarchy

```
App (Main Container)
├── Canvas2D
│   ├── HTML Canvas
│   └── Input controls (Undo, Reset)
└── Scene3D
    └── Three.js Canvas
        ├── Lights
        ├── Grid
        ├── Axes
        ├── Extruded Mesh
        └── OrbitControls
```

## Key Features Explained

### 1. Point Normalization
The `normalizePoints` function:
- Finds bounding box of all points
- Scales to fit -4 to 4 range in X/Y
- Centers polygon at origin
- Ensures consistent 3D visualization

### 2. Triangulation
Using the earcut library:
- Handles any non-self-intersecting polygon
- O(n) time complexity for triangles
- Produces consistent winding order
- Essential for ExtrudeGeometry

### 3. Extrusion
The `createExtrudedGeometry` function:
- Duplicates vertices for top face (z = extrusion height)
- Creates indices for bottom face (normal pointing down)
- Creates indices for top face (normal pointing up)
- Connects adjacent vertices for side faces
- Computes vertex normals for smooth shading

### 4. Lighting
Three lights provide depth:
- **Ambient Light**: Base illumination (0.6 intensity)
- **Directional Light**: Main light from top-right (0.8 intensity)
- **Point Light**: Secondary light from bottom-left (0.4 intensity)

## Styling

**Color Scheme**:
- Primary: Purple gradient (#667eea to #764ba2)
- Accent: Blue (#0066cc)
- Error/Reset: Red (#ff6b6b)
- Background: White with subtle gradients

**Responsive**:
- Two-column layout on desktop (min 1024px)
- Single column on mobile
- Flexible padding and spacing
- Touch-friendly button sizes

## TypeScript Types

### Main Types
```typescript
// Canvas2D
interface Canvas2DProps {
  onPolygonComplete: (points: number[][]) => void;
  width?: number;
  height?: number;
}

// Scene3D
interface Scene3DProps {
  points: number[][];
}

interface SceneProps {
  geometry: THREE.BufferGeometry;
}
```

## Performance Considerations

1. **Triangulation**: O(n) using earcut algorithm
2. **Vertex Normals**: Computed once during geometry creation
3. **Auto-rotation**: Low-cost GLfloat operations (0.005 rad/frame)
4. **Responsive Design**: CSS media queries only
5. **Bundle Size**: ~1.1MB (Three.js contributes significantly)

## Browser Compatibility

Works on modern browsers supporting:
- WebGL 2.0
- ES2020+
- Canvas 2D API
- Flexbox CSS

## Common Use Cases

1. **Simple shapes**: Triangle, square, pentagon
2. **Complex polygons**: Stars, custom outlines
3. **Validation**: Non-self-intersecting polygons work best
4. **Education**: Learn about triangulation and 3D geometry

## Extending the App

### Adding Extrusion Height Control
```typescript
const [extrusion, setExtrusion] = useState(3);
const geo = createExtrudedGeometry(normalized, extrusion);
```

### Changing Materials
```typescript
<meshPhongMaterial
  color={userSelectedColor}
  metalness={0.5}
  roughness={0.3}
/>
```

### Export 3D Model
```typescript
const exporter = new GLTFExporter();
exporter.parse(mesh, (gltf) => {
  saveAsFile(gltf);
});
```

## Troubleshooting

**Self-intersecting polygons**: Earcut may produce unexpected results. Ensure polygon edges don't cross.

**No 3D shape shown**: 
- Ensure at least 3 points were added
- Click near the first point to complete

**Performance issues**:
- Three.js with large polygon count may slow down
- Typical limit: < 10,000 vertices

## Code Style

- Pure functional components
- React hooks (useState, useEffect, useRef, useFrame)
- TypeScript strict mode
- Clear separation of concerns
- Descriptive variable names
- Inline comments for complex logic
