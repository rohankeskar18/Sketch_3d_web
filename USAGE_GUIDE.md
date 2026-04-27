# 2D to 3D Shape Transformer - Usage Guide

## Quick Start

### 1. Installation & Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5174
```

### 2. Drawing Your First Shape

#### Simple Triangle
1. Click three points to form a triangle
2. Click near the first point to complete
3. Your 3D model appears instantly on the right

#### Complex Pentagon
1. Click 5 times to form a pentagon outline
2. Click back to the starting point
3. Watch it transform into 3D

#### Star Shape
1. Click 10 times alternating between outer and inner points
2. Complete the shape
3. See your star pop into 3D!

## Controls Explained

### 2D Canvas (Left Side)

**Point Placement**:
- **Click anywhere** to add a vertex
- Points turn **orange** when placed
- **Green circle** marks the starting point
- **Blue lines** connect the points
- **Green dashed line** shows where closure will be

**Completing the Shape**:
- Click **within 10 pixels** of the first point
- The shape must have **at least 3 points**
- After closure, the 3D model renders

**Buttons**:
- **↶ Undo**: Remove the last point
- **🔄 Reset**: Clear and start over
- **← Start Over**: Available after shape completes

### 3D Scene (Right Side)

**Mouse Interactions**:
- **Left Click + Drag**: Rotate the model (most common)
- **Scroll Up/Down**: Zoom in and out
- **Right Click + Drag**: Pan the view (move left/right/up/down)
- **Middle Click**: Reset view (on some systems)

**Visual Reference**:
- **Gray grid**: Ground plane (helps with depth)
- **Red/Green/Blue axes**: X/Y/Z orientation
  - Red = X axis (left/right)
  - Green = Y axis (up/down)
  - Blue = Z axis (front/back)

**Auto-Rotation**: Model slowly rotates to show all angles

## Example Shapes to Try

### Example 1: Triangle
```
Click 3 points:
  (100, 100) → top vertex
  (300, 50)  → bottom right
  (50, 250)  → bottom left
Close the shape
```
Result: A 3-sided pyramid

### Example 2: Square
```
Click 4 points:
  (100, 100) → top-left
  (300, 100) → top-right
  (300, 300) → bottom-right
  (100, 300) → bottom-left
Close the shape
```
Result: A cube-like extruded square

### Example 3: House Shape
```
Click 5 points in order:
  (100, 100) → peak
  (300, 100) → top-right
  (300, 250) → bottom-right
  (100, 250) → bottom-left
  (50, 150)  → left roof
Close the shape
```
Result: A house-shaped 3D prism

### Example 4: Pentagon
```
Click 5 points in circular order:
  (200, 50)   → top
  (350, 110)  → upper-right
  (310, 260)  → lower-right
  (90, 260)   → lower-left
  (50, 110)   → upper-left
Close the shape
```
Result: A regular pentagon prism

## Tips & Tricks

### 1. Making Accurate Shapes
- Use the grid lines as guides
- Try to maintain consistent spacing
- The app will handle imperfect shapes

### 2. Viewing Your Model
- **Orbit**: Drag with left mouse button to see all sides
- **Zoom**: Scroll to get a better view
- **Reset**: Release the mouse and wait; it auto-rotates
- **Examine details**: Zoom in close to see the triangulation

### 3. Fixing Mistakes
- **Wrong point?** Click Undo before closing
- **Want to restart?** Click Reset
- **Already closed?** Click "Start Over"

### 4. Advanced Shapes
- **Concave polygons**: Work with earcut (e.g., L-shapes, crescent)
- **Self-intersecting**: Don't work well; try a different approach
- **Very complex**: More vertices = more details but slower

## Understanding What You're Seeing

### The 2D Canvas
Displays your drawing in progress. Click to add points, creating a polygon outline.

### Point Colors
- **Green square**: Starting point (helps close the shape)
- **Orange squares**: Other vertices you've placed
- **Blue lines**: Edges of your polygon
- **Green dashed line**: The closing edge (not yet confirmed)

### The 3D Model
Once you close the shape, the app:
1. **Triangulates** your polygon (divides into triangles)
2. **Extrudes** it (pulls it up to height of 3 units)
3. **Renders** it with professional lighting and shading

This creates a 3D shape with:
- A flat bottom (your polygon shape)
- A flat top (same shape, raised up)
- Slanted sides connecting them

## Keyboard Shortcuts (Future)
Currently no keyboard shortcuts, but you can:
- Click anywhere on the canvas to add points
- Right-click might activate pan mode on some browsers

## Troubleshooting

### Issue: Nothing happens when I click
- Make sure you're clicking on the white canvas area
- Check that you have at least 3 points
- Try clicking closer to an existing point if trying to close

### Issue: Shape closes too early
- The touch-zone for closing is 10 pixels from the starting point
- If you want more points, place them further away
- Use the grid lines to maintain distance

### Issue: 3D model looks weird
- **Twisted**: The polygon might self-intersect; start over
- **Flat**: Make sure to click at least 3 points
- **Invisible**: Try rotating with the mouse drag

### Issue: 3D controls not responding
- Click on the white 3D canvas area first to focus it
- Try left-click drag to rotate
- Scroll to zoom should work without clicking first

## Browser Requirements

- **Chrome/Edge**: Best performance
- **Firefox**: Works great
- **Safari**: Should work
- **Older browsers**: May not support WebGL

## Performance Notes

- Drawing: Instant, no lag
- Shapes with < 1000 vertices: Very smooth
- Really complex shapes: May need a moment to triangulate
- Auto-rotation: Very smooth, uses GPU acceleration

## Experiment Ideas

1. **Symmetry**: Draw symmetrical shapes and see if the 3D matches your expectations
2. **Spirals**: Draw a spiral pattern and see how it extrudes
3. **Text outlines**: Trace letter shapes
4. **Wave patterns**: Draw wavy lines
5. **Nested shapes**: Draw one shape inside another (be careful with self-intersection)

## Sharing Your Creations

Currently, you can:
- Take a screenshot of the 3D view
- Share the 2D drawing explanation with others
- Describe the point coordinates

Future enhancement: Export as 3D model file (STL, OBJ, GLB)

## Learning Resources

This app teaches:
- **2D Canvas**: Basic drawing and mouse interaction
- **Triangulation**: How polygons become triangles (earcut algorithm)
- **3D Graphics**: How 2D shapes extend into 3D
- **Three.js**: Professional WebGL library
- **React**: Component-based UI architecture
- **TypeScript**: Type-safe JavaScript

## Enjoy Creating!

The 2D to 3D transformer is your creative playground. Draw anything, and watch it come to life in 3D!
