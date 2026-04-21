import * as THREE from 'three';

export type ShapeType = 'square' | 'rectangle' | 'circle';

// Generate 2D shape using Three.js Shape
export const generate2DShape = (shapeType: ShapeType): THREE.Shape => {
  const shape = new THREE.Shape();

  switch (shapeType) {
    case 'square':
      // Create a square
      shape.moveTo(-1, -1);
      shape.lineTo(1, -1);
      shape.lineTo(1, 1);
      shape.lineTo(-1, 1);
      shape.lineTo(-1, -1);
      break;

    case 'rectangle':
      // Create a rectangle
      shape.moveTo(-2, -1);
      shape.lineTo(2, -1);
      shape.lineTo(2, 1);
      shape.lineTo(-2, 1);
      shape.lineTo(-2, -1);
      break;

    case 'circle':
      // Create a circle using arc
      shape.arc(0, 0, 1.5, 0, Math.PI * 2);
      break;

    default:
      // Default to square
      shape.moveTo(-1, -1);
      shape.lineTo(1, -1);
      shape.lineTo(1, 1);
      shape.lineTo(-1, 1);
      shape.lineTo(-1, -1);
  }

  return shape;
};

// Create 3D extruded geometry from 2D shape
export const createExtrudedGeometry = (
  shapeType: ShapeType,
  depth: number = 1
): THREE.ExtrudeGeometry => {
  const shape = generate2DShape(shapeType);

  const extrudeSettings = {
    depth: depth,
    bevelEnabled: true,
    bevelThickness: 0.2,
    bevelSize: 0.2,
    bevelSegments: 3,
  };

  return new THREE.ExtrudeGeometry(shape, extrudeSettings);
};
