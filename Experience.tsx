import React, { useRef } from 'react';
import { OrbitControls, Environment, Float, Sparkles, ContactShadows, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { ChristmasTree } from './ChristmasTree';
import { Decor } from './Decor';

const Experience: React.FC = () => {
  const controlsRef = useRef<any>(null);

  return (
    <>
      {/* --- Controls --- */}
      <OrbitControls 
        ref={controlsRef}
        minPolarAngle={Math.PI / 3} 
        maxPolarAngle={Math.PI / 1.8}
        enablePan={false}
        minDistance={8} 
        maxDistance={25} 
        autoRotate
        autoRotateSpeed={0.5}
        dampingFactor={0.05}
      />

      {/* --- Environment & Lighting --- */}
      {/* Synthetic environment for nice reflections without external HDR */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          {/* Ceiling Light */}
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          {/* Side Lights for Reflections */}
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
          {/* Large Fill */}
          <Lightformer form="rect" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[10, 10, 1]} />
        </group>
      </Environment>
      
      {/* Mood Lighting */}
      <ambientLight intensity={0.2} color="#001a10" />
      
      {/* Key Light - Warm Gold */}
      <spotLight 
        position={[5, 8, 5]} 
        angle={0.5} 
        penumbra={1} 
        intensity={20} 
        castShadow 
        color="#fff5cc"
        shadow-bias={-0.0001}
      />
      
      {/* Rim Light - Cool Blue/Green */}
      <spotLight 
        position={[-5, 5, -5]} 
        angle={0.5} 
        penumbra={1} 
        intensity={10} 
        color="#aaddff" 
      />

      {/* Fill Light - Low warm */}
      <pointLight position={[0, -2, 3]} intensity={5} color="#D4AF37" distance={10} />

      {/* --- Scene Content --- */}
      {/* Lowered to -3.2 to ensure the tall star has plenty of space at top of mobile screen */}
      <group position={[0, -3.2, 0]}> 
        
        {/* The Tree */}
        <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
          <ChristmasTree />
          <Decor />
        </Float>

        {/* Floor Reflections/Shadows */}
        <ContactShadows 
          opacity={0.6} 
          scale={20} 
          blur={2.5} 
          far={5} 
          resolution={256} 
          color="#000000" 
        />
        
        {/* Magical Atmosphere */}
        <Sparkles 
          count={100} 
          scale={[8, 8, 8]} 
          size={4} 
          speed={0.4} 
          opacity={0.8} 
          color="#FEDC56"
        />
      </group>

      {/* --- Post Processing --- */}
      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={1.2} 
          mipmapBlur 
          intensity={1.5} 
          radius={0.6} 
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
        <Noise opacity={0.02} />
      </EffectComposer>
    </>
  );
};

export default Experience;