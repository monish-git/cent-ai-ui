import { useGLTF } from "@react-three/drei";
import { Group, Object3D } from "three";

type HumanModelProps = {
  onSelect: (organ: string) => void;
};

export default function HumanModel({ onSelect }: HumanModelProps) {
  const { scene } = useGLTF("/models/human.glb") as { scene: Group };

  scene.traverse((child: Object3D) => {
    if ((child as any).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;

      (child as any).onPointerDown = () => {
        onSelect(child.name || "Unknown organ");
      };
    }
  });

  return (
    <primitive
      object={scene}
      scale={0.75}          // 🔥 smaller, realistic size
      position={[0, 0.9, 0]} // 🔥 MOVE BODY UP
      rotation={[0, Math.PI, 0]}
    />
  );
}

useGLTF.preload("/models/human.glb");
