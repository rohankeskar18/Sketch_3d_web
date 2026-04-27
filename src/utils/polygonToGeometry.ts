import * as THREE from "three";
// @ts-ignore - earcut doesn't have TypeScript types
import earcut from "earcut";

/**
 * Convert 2D polygon points to 3D extruded geometry
 * @param points - Array of [x, y] coordinates
 * @param extrusion - Height of the extrusion
 * @returns THREE.BufferGeometry
 */
export function createExtrudedGeometry(
  points: number[][],
  extrusion: number = 2
): THREE.BufferGeometry {
  if (points.length < 3) {
    return new THREE.BufferGeometry();
  }

  // Normalize points to 0-1 range for triangulation
  const flattened = points.flat();
  const vertices: number[] = [];
  const indices: number[] = [];

  // Triangulate the polygon
  const triangles = earcut(flattened, undefined, 2);

  // Create vertices for top and bottom faces
  const vertexCount = points.length;

  // Bottom face vertices (z = 0)
  for (let i = 0; i < points.length; i++) {
    vertices.push(points[i][0], points[i][1], 0);
  }

  // Top face vertices (z = extrusion)
  for (let i = 0; i < points.length; i++) {
    vertices.push(points[i][0], points[i][1], extrusion);
  }

  // Bottom face indices
  for (let i = 0; i < triangles.length; i++) {
    indices.push(triangles[i]);
  }

  // Top face indices (reversed for correct normal)
  for (let i = triangles.length - 1; i >= 0; i--) {
    indices.push(triangles[i] + vertexCount);
  }

  // Side faces
  for (let i = 0; i < points.length; i++) {
    const next = (i + 1) % points.length;

    // First triangle of side face
    indices.push(i, next, i + vertexCount);

    // Second triangle of side face
    indices.push(next, next + vertexCount, i + vertexCount);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(vertices), 3));
  geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));
  geometry.computeVertexNormals();

  return geometry;
}

/**
 * Normalize polygon points to fit in a reasonable rendering space
 */
export function normalizePoints(points: number[][], width: number, height: number): number[][] {
  if (points.length === 0) return [];

  // Find min/max coordinates
  let minX = points[0][0];
  let maxX = points[0][0];
  let minY = points[0][1];
  let maxY = points[0][1];

  for (const [x, y] of points) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }

  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;

  // Normalize to range [-scale/2, scale/2]
  return points.map(([x, y]) => [
    ((x - minX) / rangeX - 0.5) * width * 0.8,
    ((y - minY) / rangeY - 0.5) * height * 0.8,
  ]);
}
