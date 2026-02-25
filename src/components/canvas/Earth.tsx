import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Html } from "@react-three/drei";

const Loader = () => {
    return (
        <Html center>
            <div className="text-white font-bold">Loading...</div>
        </Html>
    );
};

// Procedural Earth for now since we don't have a GLTF asset
const Earth = () => {
    const meshRef = useRef<any>(null);

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.2;
        }
    })

    return (
        <mesh ref={meshRef} scale={2}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#D4AF37" wireframe />
            <mesh>
                <sphereGeometry args={[0.9, 32, 32]} />
                <meshStandardMaterial color="#100d25" />
            </mesh>
        </mesh>
    );
};

const EarthCanvas = () => {
    return (
        <Canvas
            shadows
            frameloop='always'
            gl={{ preserveDrawingBuffer: true }}
            camera={{
                fov: 45,
                near: 0.1,
                far: 200,
                position: [-4, 3, 6],
            }}
        >
            <Suspense fallback={<Loader />}>
                <OrbitControls
                    autoRotate
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <Earth />
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={1} />
            </Suspense>

            <Preload all />
        </Canvas>
    );
};

export default EarthCanvas;
