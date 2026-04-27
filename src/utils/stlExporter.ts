import * as THREE from "three";

/**
 * Export a Three.js mesh or geometry to STL format
 */
export function exportToSTL(geometry: THREE.BufferGeometry, filename: string = "model.stl"): void {
  if (!geometry) {
    console.error("No geometry to export");
    return;
  }

  // Get position and index data
  const positions = geometry.getAttribute("position").array as Float32Array;
  const indices = geometry.getIndex()?.array as Uint32Array | null;

  // Create STL data
  const stl = createSTL(positions, indices);

  // Create blob and download
  const blob = new Blob([stl], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Create binary STL data from geometry
 */
function createSTL(positions: Float32Array, indices: Uint32Array | null): ArrayBuffer {
  // STL header (80 bytes)
  const header = new ArrayBuffer(80);
  const headerView = new Uint8Array(header);
  const headerText = "Three.js STL exported model";
  for (let i = 0; i < headerText.length; i++) {
    headerView[i] = headerText.charCodeAt(i);
  }

  // Calculate number of triangles
  let triangles = 0;
  if (indices) {
    triangles = indices.length / 3;
  } else {
    triangles = positions.length / 9; // 3 vertices * 3 coordinates
  }

  // Create buffer for triangle data (50 bytes per triangle)
  const triangleDataSize = triangles * 50;
  const data = new ArrayBuffer(80 + 4 + triangleDataSize);
  const view = new DataView(data);

  // Copy header
  const headerBytes = new Uint8Array(header);
  for (let i = 0; i < 80; i++) {
    view.setUint8(i, headerBytes[i]);
  }

  // Write number of triangles (little-endian)
  view.setUint32(80, triangles, true);

  // Write triangle data
  let offset = 84;
  const tempVec1 = new THREE.Vector3();
  const tempVec2 = new THREE.Vector3();
  const tempVec3 = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i < triangles; i++) {
    let i1, i2, i3;

    if (indices) {
      i1 = indices[i * 3];
      i2 = indices[i * 3 + 1];
      i3 = indices[i * 3 + 2];
    } else {
      i1 = i * 3;
      i2 = i * 3 + 1;
      i3 = i * 3 + 2;
    }

    // Get vertices
    tempVec1.fromArray(positions as any, i1 * 3);
    tempVec2.fromArray(positions as any, i2 * 3);
    tempVec3.fromArray(positions as any, i3 * 3);

    // Calculate normal
    const edge1 = tempVec2.clone().sub(tempVec1);
    const edge2 = tempVec3.clone().sub(tempVec1);
    normal.crossVectors(edge1, edge2).normalize();

    // Write normal (3 floats)
    view.setFloat32(offset, normal.x, true);
    offset += 4;
    view.setFloat32(offset, normal.y, true);
    offset += 4;
    view.setFloat32(offset, normal.z, true);
    offset += 4;

    // Write vertices (3 vertices * 3 floats each)
    view.setFloat32(offset, tempVec1.x, true);
    offset += 4;
    view.setFloat32(offset, tempVec1.y, true);
    offset += 4;
    view.setFloat32(offset, tempVec1.z, true);
    offset += 4;

    view.setFloat32(offset, tempVec2.x, true);
    offset += 4;
    view.setFloat32(offset, tempVec2.y, true);
    offset += 4;
    view.setFloat32(offset, tempVec2.z, true);
    offset += 4;

    view.setFloat32(offset, tempVec3.x, true);
    offset += 4;
    view.setFloat32(offset, tempVec3.y, true);
    offset += 4;
    view.setFloat32(offset, tempVec3.z, true);
    offset += 4;

    // Write attribute byte count (2 bytes, always 0)
    view.setUint16(offset, 0, true);
    offset += 2;
  }

  return data;
}

/**
 * Shapes to 3D geometry converters
 */
export function createCubeGeometry(size: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(size, size, size);
}

export function createCuboidGeometry(width: number, height: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(width, height, 2);
}

export function createSphereGeometry(radius: number): THREE.BufferGeometry {
  return new THREE.SphereGeometry(radius, 32, 32);
}
