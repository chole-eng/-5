import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Instances, Instance } from '@react-three/drei';

export const ChristmasTree: React.FC = () => {
  // --- Configuration ---
  // High count for the "fluffy" squirrel/furry look. 
  // Optimized to 2800 for mobile consistency (was 3500)
  const count = 2800; 
  const treeHeight = 7.5; 
  const baseRadius = 3.2;
  
  // --- Procedural Data Generation ---
  const { data, colorArray } = useMemo(() => {
    const temp = [];
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();
    
    // Updated Palette: Bright & Vibrant Greens for "Chole" Theme
    const colorPalette = [
      new THREE.Color("#008f39"), // Bright Vivid Green
      new THREE.Color("#2db34a"), // Lighter Leaf Green
      new THREE.Color("#006400"), // Dark Green base for contrast
      new THREE.Color("#4CBB17"), // Kelly Green (Pop)
    ];

    for (let i = 0; i < count; i++) {
      // Normalized height (0 at bottom, 1 at top)
      const t = Math.pow(Math.random(), 0.9); 
      const y = (1 - t) * treeHeight - 2.5; 

      // Radius at this height
      const curve = t * t * 0.2 + t * 0.8; 
      const r = curve * baseRadius; 

      // Random angle
      const theta = Math.random() * Math.PI * 2;

      // Jitter radius for "Fuzzy" edge
      const rJitter = r + (Math.random() - 0.5) * 1.0;
      
      const x = Math.cos(theta) * rJitter;
      const z = Math.sin(theta) * rJitter;

      // Orientation
      const lookAtPos = new THREE.Vector3(x * 2, y - 1, z * 2);
      const dummy = new THREE.Object3D();
      dummy.position.set(x, y, z);
      dummy.lookAt(lookAtPos);
      
      // Randomize rotation for "furry" texture
      dummy.rotateX(Math.random() * 0.5);
      dummy.rotateZ(Math.random() * 0.5);
      dummy.rotateY(Math.random() * 0.5);

      // Scale: Long and thin for "squirrel tail" pine needles
      const scaleBase = (1.5 - t * 0.5); 
      const sX = scaleBase * (0.8 + Math.random() * 0.5);
      const sY = scaleBase * (0.8 + Math.random() * 0.5);
      const sZ = scaleBase * (0.8 + Math.random() * 0.5);
      dummy.scale.set(sX, sY, sZ);

      dummy.updateMatrix();

      temp.push({ 
        position: [x, y, z] as [number, number, number], 
        rotation: [dummy.rotation.x, dummy.rotation.y, dummy.rotation.z] as [number, number, number], 
        scale: [sX, sY, sZ] as [number, number, number] 
      });

      // Color Variation
      const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      color.copy(randomColor).offsetHSL(0, 0.1, (Math.random() - 0.5) * 0.1); // Slight hue shift for vibrancy
      
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { data: temp, colorArray: colors };
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Trunk */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.4, 0.8, 4]} />
        <meshStandardMaterial color="#3d2817" roughness={1} />
      </mesh>

      {/* Instanced Bright Needles */}
      <Instances range={count}>
        {/* Sharp tetrahedron for pine needle cluster look */}
        <tetrahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial 
          roughness={0.5} 
          metalness={0.1}
          vertexColors 
        />
        
        {data.map((props, i) => (
          <Instance 
            key={i} 
            position={props.position} 
            rotation={props.rotation}
            scale={props.scale}
            color={new THREE.Color().fromArray(colorArray, i * 3)}
          />
        ))}
      </Instances>
    </group>
  );
};