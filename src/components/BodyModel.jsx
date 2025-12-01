import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid } from '@react-three/drei';
import Organ from './Organ';
import CustomModel from './CustomModel';
import { organData } from '../data/organPositions';
import { getOrganHighlights } from '../utils/organHighlighter';

/**
 * Main 3D Body Model Component
 * Renders the complete body with all organs and handles patient-specific highlighting
 * Supports custom 3D model uploads
 */
const BodyModel = ({ patient, onOrganClick, onOrganHover, customModel }) => {
  const [hoveredOrgan, setHoveredOrgan] = useState(null);

  // Get organ highlights for current patient
  const organHighlights = patient ? getOrganHighlights(patient) : {};
  
  // Check if using custom model
  const useCustomModel = customModel && customModel.url;

  // Handle organ hover
  const handleOrganHover = (organName, isHovering) => {
    setHoveredOrgan(isHovering ? organName : null);
    if (onOrganHover) {
      onOrganHover(organName, isHovering);
    }
  };

  // Handle organ click
  const handleOrganClick = (organName, conditions) => {
    if (onOrganClick) {
      onOrganClick(organName, conditions);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Canvas>
        <Suspense fallback={null}>
          {/* Camera Setup */}
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
          
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} />
          <pointLight position={[0, 5, 5]} intensity={0.5} />
          
          {/* Environment */}
          <Environment preset="studio" />
          
          {/* Controls */}
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={20}
            autoRotate={false}
            autoRotateSpeed={0.5}
          />
          
          {/* Grid Helper (optional) */}
          <Grid
            args={[20, 20]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#6f6f6f"
            sectionSize={5}
            sectionThickness={1}
            sectionColor="#9d4b4b"
            fadeDistance={25}
            fadeStrength={1}
            followCamera={false}
            infiniteGrid={false}
            position={[0, -3, 0]}
          />
          
          {/* Conditional rendering: Custom Model OR Default Organs */}
          {useCustomModel ? (
            /* Render Custom Uploaded 3D Model */
            <CustomModel 
              modelData={customModel} 
              organHighlights={organHighlights}
            />
          ) : (
            <>
              {/* Body Frame (optional silhouette) */}
              <mesh position={[0, 0.5, -0.5]}>
                <cylinderGeometry args={[0.8, 1, 5, 32]} />
                <meshStandardMaterial
                  color="#f0e6d2"
                  transparent
                  opacity={0.1}
                  side={2}
                />
              </mesh>
              
              {/* Render all default organs */}
              {Object.entries(organData).map(([organName, data]) => {
                const highlight = organHighlights[organName];
                const isHighlighted = !!highlight;
                
                return (
                  <Organ
                    key={organName}
                    organName={organName}
                    position={data.position}
                    scale={data.scale}
                    type={data.type}
                    defaultColor={data.defaultColor}
                    highlightColor={isHighlighted ? highlight.finalColor : null}
                    isHighlighted={isHighlighted}
                    severity={isHighlighted ? highlight.severityLevel : 'low'}
                    conditions={isHighlighted ? highlight.conditions : []}
                    onClick={handleOrganClick}
                    onHover={handleOrganHover}
                  />
                );
              })}
            </>
          )}
        </Suspense>
      </Canvas>
      
      {/* Floating label for hovered organ */}
      {hoveredOrgan && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0, 0, 0, 0.8)',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '5px',
          fontSize: '16px',
          fontWeight: 'bold',
          pointerEvents: 'none',
          zIndex: 1000,
          textTransform: 'capitalize'
        }}>
          {hoveredOrgan.replace(/_/g, ' ')}
        </div>
      )}
      
      {/* Controls instructions */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '15px',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#333',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Controls:</div>
        <div>🖱️ Drag to rotate</div>
        <div>🔍 Scroll to zoom</div>
        <div>👆 Click organ for details</div>
      </div>
    </div>
  );
};

export default BodyModel;

