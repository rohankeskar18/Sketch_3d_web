import { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { createCubeGeometry, createCuboidGeometry, createSphereGeometry } from "../utils/stlExporter";
import type { Shape } from "./Canvas2D";

interface Scene3DProps {
  shape: Shape | null;
}

function Mesh({ geometry }: { geometry: THREE.BufferGeometry | null }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const onWheel = (event: ThreeEvent<WheelEvent>) => {
    event.stopPropagation();
    if (!meshRef.current) return;
    const delta = event.deltaY > 0 ? 0.9 : 1.1;
    meshRef.current.scale.multiplyScalar(delta);
  };

  if (!geometry) {
    return null;
  }

  return (
    <mesh ref={meshRef} geometry={geometry} onWheel={onWheel}>
      <meshPhongMaterial color="#0066cc" shininess={100} side={THREE.DoubleSide} />
    </mesh>
  );
}

function SceneContent({ geometry }: { geometry: THREE.BufferGeometry | null }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[-10, -10, 5]} intensity={0.4} />
      <gridHelper args={[20, 20]} position={[0, -6, 0]} />
      <axesHelper args={[5]} />
      <Mesh geometry={geometry} />
      <OrbitControls autoRotate={false} enableZoom={true} enablePan={true} enableRotate={true} />
    </>
  );
}

export default function Scene3D({ shape }: Scene3DProps) {
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    if (!shape) {
      setGeometry(null);
      return;
    }

    let newGeometry: THREE.BufferGeometry | null = null;

    if (shape.type === "square" && shape.size) {
      newGeometry = createCubeGeometry(shape.size / 100);
    } else if (shape.type === "rectangle" && shape.width && shape.height) {
      newGeometry = createCuboidGeometry(shape.width / 100, shape.height / 100);
    } else if (shape.type === "circle" && shape.radius) {
      newGeometry = createSphereGeometry(shape.radius / 100);
    }

    setGeometry(newGeometry);
  }, [shape]);

  return (
    <div className="scene-container">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }} className="canvas-3d">
        <SceneContent geometry={geometry} />
      </Canvas>
      {!geometry && <div className="placeholder">No shape to display. Draw a shape first!</div>}
    </div>
  );
}
