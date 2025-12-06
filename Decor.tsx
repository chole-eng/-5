import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Instance, Instances } from '@react-three/drei';

// Materials
const GoldMaterial = new THREE.MeshStandardMaterial({
  color: "#FFD700",
  metalness: 1.0,
  roughness: 0.15,
  envMapIntensity: 2.0,
});

const RedMaterial = new THREE.MeshStandardMaterial({
  color: "#D00000",
  metalness: 0.9,
  roughness: 0.1,
  envMapIntensity: 1.5,
});

const RibbonMaterial = new THREE.MeshStandardMaterial({
  color: "#b30000", // Bright elegant red
  roughness: 0.3,
  metalness: 0.4,
  side: THREE.DoubleSide,
});

const StarMaterial = new THREE.MeshStandardMaterial({
  color: "#FFD700",
  emissive: "#FFD700",
  emissiveIntensity: 2, 
  toneMapped: false,
  metalness: 1,
  roughness: 0
});

export const Decor: React.FC = () => {
  const starGroupRef = useRef<THREE.Group>(null);
  const starLightRef = useRef<THREE.PointLight>(null);
  
  // --- Gift Box / Ornament Logic ---
  const ornaments = useMemo(() => {
    const items: { pos: [number, number, number], rot: [number, number, number], type: 'gold' | 'red' }[] = [];
    const count = 70;
    
    const startHeight = -2.0; 
    const endHeight = 4.0;
    const heightRange = endHeight - startHeight;

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = startHeight + t * heightRange;
      
      const tInv = 1 - t;
      const radius = (tInv * tInv * 0.2 + tInv * 0.8) * 3.2; 
      
      const angle = t * Math.PI * 25 + (Math.random() * 1.0);
      const x = Math.cos(angle) * (radius + 0.3);
      const z = Math.sin(angle) * (radius + 0.3);
      
      const type = i % 2 === 0 ? 'gold' : 'red';
      
      const rot: [number, number, number] = [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ];

      items.push({ pos: [x, y, z], rot, type });
    }
    return items;
  }, []);

  // --- Ribbon Logic (Flat Rectangular Slice) ---
  const ribbonGeometry = useMemo(() => {
    // 1. Generate Spiral Path
    const points = [];
    const loops = 5; 
    const height = 7.5;
    const topY = 4.5;
    const pointsCount = 400;

    for (let i = 0; i <= pointsCount; i++) {
      const t = i / pointsCount;
      const y = topY - (t * height);
      
      const coneT = t; 
      // Floating radius
      const r = (coneT * coneT * 0.2 + coneT * 0.8) * 3.8 + 0.5; 

      const angle = t * Math.PI * 2 * loops;

      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      
      points.push(new THREE.Vector3(x, y, z));
    }
    
    const curve = new THREE.CatmullRomCurve3(points);

    // 2. Define Flat Rectangle Shape for Extrusion
    const shape = new THREE.Shape();
    const width = 0.35;
    const thickness = 0.02;
    
    shape.moveTo(-width / 2, -thickness / 2);
    shape.lineTo(width / 2, -thickness / 2);
    shape.lineTo(width / 2, thickness / 2);
    shape.lineTo(-width / 2, thickness / 2);
    shape.lineTo(-width / 2, -thickness / 2);

    // 3. Extrude
    return new THREE.ExtrudeGeometry(shape, {
      extrudePath: curve,
      steps: 400,
      bevelEnabled: false,
    });
  }, []);

  // --- Star Shape Logic ---
  const starShape = useMemo(() => {
    const shape = new THREE.Shape();
    const points = 5;
    const outerRadius = 1;
    const innerRadius = 0.4; // Sharper star
    
    // Start from top (90 degrees / pi/2)
    const startAngle = Math.PI / 2;

    for (let i = 0; i < points * 2; i++) {
      const angle = startAngle + (i / (points * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  }, []);

  // --- Fairy Lights Data Logic ---
  const fairyLightsData = useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => {
      const t = i / 120;
      const y = 4.5 - (t * 7.0); 
      const r = ((t * t * 0.2 + t * 0.8) * 3.3) + 0.1;
      const angle = -t * Math.PI * 15; 
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      return { position: [x, y, z] as [number, number, number] };
    });
  }, []);


  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Star Animation
    if (starGroupRef.current) {
      starGroupRef.current.rotation.y = time * 0.5;
    }
    
    // Blinking Light Effect
    if (starLightRef.current) {
      const blink = (Math.sin(time * 5) + 1) / 2; 
      starLightRef.current.intensity = 5 + (blink * 20); 
    }
  });

  return (
    <group>
      {/* --- The Top Star --- */}
      {/* Lifted to y=5.5 for maximum visibility */}
      <group position={[0, 5.5, 0]} ref={starGroupRef} scale={0.8}>
        <mesh material={StarMaterial}>
          <extrudeGeometry args={[starShape, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }]} />
        </mesh>
        
        {/* Blinking Light Source */}
        <pointLight 
            ref={starLightRef}
            position={[0, 0, 0.2]}
            distance={10} 
            color="#FFD700" 
            decay={1}
        />
      </group>

      {/* --- The Grand Ribbon --- */}
      <mesh geometry={ribbonGeometry} material={RibbonMaterial} />

      {/* --- Gift Boxes (Instanced) --- */}
      <group position={[0, 0, 0]}>
        {/* Gold Gifts */}
        <Instances range={40} material={GoldMaterial}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          {ornaments.filter(o => o.type === 'gold').map((o, i) => (
            <Instance 
                key={`gold-${i}`} 
                position={o.pos} 
                rotation={o.rot}
            />
          ))}
        </Instances>

        {/* Red Gifts */}
        <Instances range={40} material={RedMaterial}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          {ornaments.filter(o => o.type === 'red').map((o, i) => (
            <Instance 
                key={`red-${i}`} 
                position={o.pos} 
                rotation={o.rot}
            />
          ))}
        </Instances>
      </group>

      {/* --- Fairy Lights (Instanced) --- */}
      <Instances range={120}>
         <sphereGeometry args={[0.04, 8, 8]} />
         <meshStandardMaterial 
            color="#ffffaa" 
            emissive="#ffffaa" 
            emissiveIntensity={4} 
            toneMapped={false} 
         />
         {fairyLightsData.map((data, i) => (
            <Instance key={`light-${i}`} position={data.position} />
         ))}
      </Instances>
    </group>
  );
};