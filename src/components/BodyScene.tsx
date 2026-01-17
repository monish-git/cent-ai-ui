import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import HumanModel from "./HumanModel";

type Props = {
  onSelect: (organ: string) => void;
};

export default function BodyScene({ onSelect }: Props) {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 1.8, 4.8], // 🔥 camera at chest height
        fov: 40,
        near: 0.1,
        far: 100,
      }}
    >
      {/* LIGHTING */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} />
      <directionalLight position={[-5, 10, -5]} intensity={0.6} />

      {/* MODEL */}
      <HumanModel onSelect={onSelect} />

      {/* CONTROLS */}
      <OrbitControls
        target={[0, 1.2, 0]}  // 🔥 LOOK AT CHEST, NOT FEET
        enablePan={false}
        minDistance={4}
        maxDistance={6}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
