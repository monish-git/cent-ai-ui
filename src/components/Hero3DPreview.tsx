import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Bounds,
} from "@react-three/drei";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";

function HumanPreviewModel() {
  const { scene } = useGLTF("/models/human.glb");
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!ref.current) return;

    const box = new THREE.Box3().setFromObject(ref.current);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    ref.current.position.sub(center);

    const maxAxis = Math.max(size.x, size.y, size.z);
    ref.current.scale.setScalar(2.5 / maxAxis);
  }, []);

 return (
  <primitive
    ref={ref}
    object={scene}
    scale={0.7}
    position={[-0.2, -0.9, 0]}
  />
);

}

export default function Hero3DPreview() {
  return (
    <div className="w-full h-[520px]">
      <Canvas camera={{ fov: 35, position: [0, 1.2, 5] }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 6, 6]} intensity={1.4} />

        <Bounds fit clip observe margin={1.4}>
          <HumanPreviewModel />
        </Bounds>

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.4}
          enableZoom={false}
          enablePan={false}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
