# 2D Shape Drawer

A simple and beginner-friendly React + TypeScript application for drawing 2D shapes using HTML Canvas.

## 🎯 Features

- **Draw Shapes**: Click buttons to instantly draw Square, Rectangle, or Circle
- **Simple UI**: Clean, intuitive interface with color-coded buttons
- **Canvas-based**: Uses native HTML Canvas API for fast rendering
- **Clear Function**: Easy button to clear and start over
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Beginner-Friendly**: Easy-to-understand code with clear comments

## 🚀 Quick Start

### 1. Start Development Server
```bash
npm run dev
```

Open your browser to **http://localhost:5175**

### 2. Draw Shapes
- **Blue Square** - Draws a centered square (150×150px)
- **Green Rectangle** - Draws a centered rectangle (250×120px)
- **Orange Circle** - Draws a centered circle (75px radius)
- **Red Clear** - Clears the canvas

### 3. Build for Production
```bash
npm run build
```

Creates optimized files in `dist/` folder for deployment.

## 📁 Project Structure

```
src/
├── App.tsx       ← All code in one file!
├── App.css       ← Styling
├── main.tsx      ← React entry point
└── vite-env.d.ts ← TypeScript definitions
```

## 💡 How It Works

### App.tsx Structure

```typescript
1. useRef Hook
   └─ Create reference to canvas element

2. Drawing Functions
   ├─ drawSquare()    - Draws blue square
   ├─ drawRectangle() - Draws green rectangle
   ├─ drawCircle()    - Draws orange circle
   └─ clearCanvas()   - Clears the canvas

3. Button Click Handlers
   └─ onClick={() => drawShape()} - Calls drawing functions

4. Canvas Rendering
   └─ <canvas ref={canvasRef} /> - Displays the drawn shapes
```

### Drawing Code Example (Square)

```typescript
const drawSquare = () => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');
  
  // Clear canvas
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Calculate position
  const size = 150;
  const x = (canvas.width - size) / 2;
  const y = (canvas.height - size) / 2;
  
  // Draw shape
  ctx.fillStyle = '#3b82f6'; // Blue color
  ctx.fillRect(x, y, size, size);
  
  // Draw border
  ctx.strokeStyle = '#1e40af'; // Dark blue
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, size, size);
};
```

## 🎨 Customization Guide

### Change Shape Colors

Edit `App.tsx` and modify the `fillStyle` values:

```typescript
// For square (find drawSquare function)
ctx.fillStyle = '#3b82f6';   // Change this color!
ctx.strokeStyle = '#1e40af'; // And this one!
```

**Popular Colors:**
- Blue: `#3b82f6`
- Green: `#10b981`
- Red: `#ef4444`
- Purple: `#a855f7`
- Pink: `#ec4899`

### Change Shape Sizes

Modify the size values in each drawing function:

```typescript
// In drawSquare()
const size = 150;  // Change to make bigger/smaller

// In drawRectangle()
const width = 250;
const height = 120; // Change these values

// In drawCircle()
const radius = 75;  // Change radius size
```

### Change Canvas Size

Edit `App.tsx` in the canvas element:

```typescript
<canvas
  ref={canvasRef}
  width={600}   // ← Change width
  height={500}  // ← Change height
  className="drawing-canvas"
/>
```

### Add New Shapes

1. Create a new drawing function in `App.tsx`:

```typescript
const drawTriangle = () => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const size = 100;
  
  ctx.fillStyle = '#8b5cf6'; // Purple
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - size);
  ctx.lineTo(centerX + size, centerY + size);
  ctx.lineTo(centerX - size, centerY + size);
  ctx.closePath();
  ctx.fill();
};
```

2. Add a button for the new shape:

```typescript
<button
  onClick={drawTriangle}
  className="shape-button triangle-btn"
>
  △ Triangle
</button>
```

3. Add CSS styling in `App.css`:

```css
.triangle-btn {
  background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
  border-color: #6d28d9;
}
```

## 📌 Canvas API Basics Used

- **`getContext('2d')`** - Get 2D drawing context
- **`fillRect(x, y, w, h)`** - Draw filled rectangle
- **`strokeRect(x, y, w, h)`** - Draw rectangle border
- **`beginPath()`** - Start new path
- **`arc(x, y, r, start, end)`** - Draw circle/arc
- **`fill()`** - Fill the path
- **`stroke()`** - Draw the path outline
- **`fillStyle`** - Set fill color
- **`strokeStyle`** - Set stroke color
- **`lineWidth`** - Set border thickness

## 🎓 Learning Resources

### Canvas Documentation
- [MDN: Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)

### React Hooks Used
- **`useRef`** - Access DOM elements directly
- [React useRef Documentation](https://react.dev/reference/react/useRef)

### TypeScript
- **`useRef<HTMLCanvasElement>(null)`** - Type-safe canvas reference
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

## 🚀 Deployment

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to Netlify Dashboard
```

### GitHub Pages
```bash
npm run build
# Upload dist/ contents to gh-pages branch
```

## 🐛 Troubleshooting

### Canvas not showing shapes
- Check browser console (F12) for errors
- Ensure canvas ref is properly set
- Check that fillStyle has valid color

### Shapes appear inside each other
- Each drawing function clears previous shape
- This is intentional - only one shape per click

### Colors don't look right
- Use hex colors: `#RRGGBB`
- Use CSS color names: `'blue'`, `'red'`, `'green'`
- Use rgb: `'rgb(100, 150, 200)'`

## 📊 File Statistics

| File | Lines | Purpose |
|------|-------|---------|
| `App.tsx` | 120 | All drawing logic |
| `App.css` | 160 | Styling |
| `main.tsx` | 7 | Entry point |
| **Total** | **287** | **Complete app** |

## ✨ Next Steps

1. **Change Colors**: Edit fillStyle values
2. **Add Shapes**: Follow "Add New Shapes" section
3. **Adjust Sizes**: Modify width/height variables
4. **Deploy**: Push to Vercel or Netlify
5. **Experiment**: Try different Canvas API functions

## 🎉 That's It!

Your simple 2D shape drawer is ready! Edit `App.tsx` to customize colors, sizes, and add new shapes.

**Happy drawing!** 🎨✨

---

**Created**: April 21, 2026  
**Framework**: React 18 + TypeScript  
**Build Tool**: Vite  
**Canvas API**: HTML5 Canvas
# 2D to 3D Shape Transformation Web Application

A powerful and interactive React + TypeScript web application that transforms 2D shapes into stunning 3D objects using Three.js and React Three Fiber.

## 🎯 Features

- **2D Shape Selection**: Choose between Square, Rectangle, and Circle
- **3D Transformation**: Watch your 2D shapes instantly transform into 3D extruded objects
- **Interactive Controls**: 
  - Rotate with mouse drag
  - Zoom with mouse scroll
  - Pan with middle mouse button
- **Real-time Animation**: Shapes automatically rotate for better visualization
- **Beautiful UI**: Modern, responsive design with gradient backgrounds and smooth animations
- **Beginner-Friendly Code**: Clean TypeScript components with clear separation of concerns

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd Sketch_3d_web

# Install dependencies (already done)
npm install
```

### Development

```bash
npm run dev
```

The app opens at `http://localhost:5173` with hot module reloading enabled.

### Production Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
Sketch_3d_web/
├── src/
│   ├── components/
│   │   ├── Controls.tsx          # Shape selection buttons
│   │   └── Scene3D.tsx           # 3D scene with Three.js rendering
│   ├── utils/
│   │   └── shapeGenerator.ts     # Shape creation utilities
│   ├── App.tsx                   # Main application component
│   ├── App.css                   # Application styles
│   ├── main.tsx                  # React entry point
│   └── vite-env.d.ts            # Vite types
├── public/                        # Static assets
├── index.html                     # HTML entry point
├── package.json                   # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                      # This file
```

## 📦 Tech Stack

### Core Libraries
- **React 18** - UI library for building components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Lightning-fast build tool and dev server

### 3D Libraries
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber

## 🎨 Component Overview

### Controls Component (`src/components/Controls.tsx`)
Renders three buttons for shape selection:
- **Square**: 2x2 unit square → 3D cube-like shape
- **Rectangle**: 4x2 unit rectangle → 3D rectangular prism
- **Circle**: Circular shape → 3D cylinder

**Props:**
```typescript
interface ControlsProps {
  selectedShape: ShapeType;
  onShapeChange: (shape: ShapeType) => void;
}
```

### Scene3D Component (`src/components/Scene3D.tsx`)
Manages the 3D visualization:
- **Canvas**: Three.js rendering canvas via React Three Fiber
- **Lighting**: Ambient and point lights for realistic shading
- **Shape3D**: Internal mesh component that renders the 3D object
- **OrbitControls**: Enables mouse interaction with the 3D scene

**Props:**
```typescript
interface Scene3DProps {
  selectedShape: ShapeType;
}
```

### Shape Generator Utility (`src/utils/shapeGenerator.ts`)
Provides shape generation functions:

**`generate2DShape(shapeType: ShapeType): THREE.Shape`**
Creates 2D shapes using Three.js Shape API.

**`createExtrudedGeometry(shapeType: ShapeType, depth: number): THREE.ExtrudeGeometry`**
Converts 2D shapes to 3D using ExtrudeGeometry with:
- Customizable depth
- Bevel effects for realistic edges
- Smooth geometry segments

## 🎮 User Interaction Guide

1. **Select a Shape**: Click any of the three buttons (Square, Rectangle, Circle)
2. **Rotate**: Click and drag with your mouse to rotate the 3D object
3. **Zoom**: Scroll with your mouse wheel to zoom in/out
4. **Pan**: Middle mouse button to pan around
5. **Switch Shapes**: Click different buttons to see the transformation
6. **Auto Rotation**: The shape automatically rotates slowly for better visualization

## 🔧 Customization Guide

### Modify Shape Dimensions

Edit `src/utils/shapeGenerator.ts`:

```typescript
case 'square':
  // Change dimensions here
  shape.moveTo(-1, -1);    // bottom-left
  shape.lineTo(1, -1);     // bottom-right
  shape.lineTo(1, 1);      // top-right
  shape.lineTo(-1, 1);     // top-left
  shape.lineTo(-1, -1);    // close path
  break;
```

### Adjust 3D Extrusion

Modify the `extrudeSettings` in `shapeGenerator.ts`:

```typescript
const extrudeSettings = {
  depth: 1.5,              // Change 3D depth
  bevelThickness: 0.2,     // Adjust bevel amount
  bevelSize: 0.2,
  bevelSegments: 3,        // Smoothness of bevels
};
```

### Change Materials and Colors

In `src/components/Scene3D.tsx`, modify the `meshPhongMaterial`:

```typescript
<meshPhongMaterial
  color="#3b82f6"        // Primary color (blue)
  emissive="#1e40af"     // Glow/emissive color
  shininess={100}        // Material shininess
  wireframe={false}      // Set to true for wireframe
/>
```

### Customize Lighting

Adjust lighting in `Scene3D.tsx`:

```typescript
<ambientLight intensity={0.5} />
<pointLight position={[10, 10, 10]} intensity={1} />
<pointLight position={[-10, -10, 10]} intensity={0.5} />
```

### Style the UI

Edit `src/App.css` to customize:
- Colors and gradients
- Button styles
- Layout and spacing
- Responsive breakpoints

## 📚 Learning Resources

### Three.js Documentation
- [Three.js Docs](https://threejs.org/docs/)
- [Shape Geometry](https://threejs.org/docs/#api/en/geometries/ShapeGeometry)
- [Extrude Geometry](https://threejs.org/docs/#api/en/geometries/ExtrudeGeometry)

### React Three Fiber
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Drei Documentation](https://github.com/pmndrs/drei)

### Vite Documentation
- [Vite Guide](https://vitejs.dev/guide/)

## 🚀 Deployment

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### Deploy to GitHub Pages

Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/repository-name/',
  // ... rest of config
})
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new shapes or features
- Improve the code or documentation
- Add new 3D effects

## 📝 License

This project is open source and available under the MIT License.

## 🎓 Next Steps to Extend

- **Add More Shapes**: Extend `shapeGenerator.ts` with star, heart, or polygon shapes
- **Animations**: Add scale, color, or position animations
- **Multiple Objects**: Display multiple shapes and interact with them individually
- **Export Features**: Add ability to export 3D model as .obj or .gltf
- **Material Library**: Create a selection of different materials and textures
- **Performance**: Implement LOD (Level of Detail) for complex geometries

## ❓ Troubleshooting

### "Canvas is not defined" error
Ensure React Three Fiber is properly installed: `npm install @react-three/fiber`

### 3D object not showing
Check browser console for errors. Ensure WebGL is enabled in your browser.

### Performance issues
- Reduce geometry complexity
- Lower `bevelSegments` value
- Disable auto-rotation
- Reduce lighting count

### Build size is too large
Three.js libraries are large. Consider using Three.js tree-shaking or alternative libraries like Babylon.js.

## 📧 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Happy 3D Creating!** 🎨✨
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
