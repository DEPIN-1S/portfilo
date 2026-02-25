import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload, Float, Html } from "@react-three/drei";
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm";

const Loader = () => {
    return (
        <Html center>
            <div className="text-white font-bold">Loading...</div>
        </Html>
    );
};

const Stars = (props: any) => {
    const ref = useRef<any>(null);
    // Generate random points in a sphere
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.2 }));

    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color='#f272c8'
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const HeroGeometry = () => {
    const meshRef = useRef<any>(null);

    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2;
            meshRef.current.rotation.y += delta * 0.2;
        }
    })

    return (
        <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} scale={2}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial color="#D4AF37" flatShading wireframe transparent opacity={0.2} />
            </mesh>
        </Float>
    )
}

const Hero3D = () => {
    return (
        <div className='w-full h-full absolute inset-0 z-[-1]'>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <Suspense fallback={<Loader />}>
                    <Stars />
                    <HeroGeometry />
                </Suspense>
                <Preload all />
            </Canvas>
        </div>
    );
};

export default Hero3D;
