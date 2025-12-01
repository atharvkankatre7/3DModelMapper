import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Individual organ component for the 3D body model
 * Handles rendering, highlighting, and animation of a single organ
 */
const Organ = ({ 
  organName,
  position = [0, 0, 0],
  scale = [1, 1, 1],
  type = 'sphere',
  defaultColor = '#CCCCCC',
  highlightColor = null,
  isHighlighted = false,
  severity = 'low',
  onClick = null,
  onHover = null,
  conditions = []
}) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Animation for highlighted organs (pulsing effect)
  useFrame((state) => {
    if (meshRef.current && isHighlighted) {
      // Pulsing animation based on severity
      const speed = severity === 'critical' ? 2 : severity === 'high' ? 1.5 : 1;
      const intensity = severity === 'critical' ? 0.15 : severity === 'high' ? 0.1 : 0.05;
      const pulse = Math.sin(state.clock.elapsedTime * speed) * intensity + 1;
      meshRef.current.scale.set(scale[0] * pulse, scale[1] * pulse, scale[2] * pulse);
    }
  });

  // Determine final color
  const finalColor = isHighlighted && highlightColor ? highlightColor : defaultColor;
  
  // Increase opacity when highlighted
  const opacity = isHighlighted ? 0.9 : 0.7;
  const emissive = isHighlighted ? highlightColor || defaultColor : '#000000';
  const emissiveIntensity = isHighlighted ? 0.3 : 0;

  // Handle pointer events
  const handlePointerOver = () => {
    setHovered(true);
    document.body.style.cursor = 'pointer';
    if (onHover) onHover(organName, true);
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'default';
    if (onHover) onHover(organName, false);
  };

  const handleClick = () => {
    if (onClick) onClick(organName, conditions);
  };

  // Render different geometries based on organ type
  const renderGeometry = () => {
    switch (type) {
      case 'sphere':
        return <sphereGeometry args={[1, 32, 32]} />;
      
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
      
      case 'heart':
        // Simplified heart shape using sphere
        return <sphereGeometry args={[1, 32, 32]} />;
      
      case 'lungs':
        // Two connected spheres for lungs
        return <sphereGeometry args={[1, 32, 32]} />;
      
      case 'coil':
        // Coiled shape for intestines (using torus)
        return <torusGeometry args={[0.5, 0.2, 16, 100]} />;
      
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {renderGeometry()}
      <meshStandardMaterial
        color={finalColor}
        transparent
        opacity={hovered ? opacity + 0.1 : opacity}
        emissive={emissive}
        emissiveIntensity={hovered ? emissiveIntensity + 0.2 : emissiveIntensity}
        metalness={0.3}
        roughness={0.7}
      />
      
      {/* Wireframe overlay for highlighted organs */}
      {isHighlighted && (
        <mesh>
          {renderGeometry()}
          <meshBasicMaterial
            color={highlightColor}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      )}
      
      {/* Glow effect for critical conditions */}
      {isHighlighted && severity === 'critical' && (
        <mesh scale={[1.2, 1.2, 1.2]}>
          {renderGeometry()}
          <meshBasicMaterial
            color={highlightColor}
            transparent
            opacity={0.2}
            side={THREE.BackSide}
          />
        </mesh>
      )}
    </mesh>
  );
};

export default Organ;

