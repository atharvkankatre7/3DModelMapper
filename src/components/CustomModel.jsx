import React, { useRef, useEffect, useState, Suspense } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';

/**
 * Loading Fallback Component
 */
const LoadingFallback = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#667eea" wireframe />
    </mesh>
  );
};

/**
 * GLTF Model Component
 * Renders uploaded GLB/GLTF models with automatic scaling and centering
 */
const GLTFModel = ({ url, organHighlights }) => {
  const gltf = useLoader(GLTFLoader, url);
  const modelRef = useRef();
  const [modelScale, setModelScale] = useState(1);

  useEffect(() => {
    if (gltf.scene) {
      // Calculate bounding box to auto-scale the model
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      
      // Scale to fit within a reasonable size (5 units tall)
      const targetSize = 5;
      const scale = targetSize / maxDim;
      setModelScale(scale);

      // Center the model
      const center = box.getCenter(new THREE.Vector3());
      gltf.scene.position.sub(center.multiplyScalar(scale));

      // Apply materials and enable shadows
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          
          // Check if this mesh name matches any highlighted organ
          const meshName = child.name.toLowerCase();
          
          // Try to find matching organ highlight
          let matchedHighlight = null;
          Object.entries(organHighlights || {}).forEach(([organ, highlight]) => {
            if (meshName.includes(organ.toLowerCase()) || 
                organ.toLowerCase().includes(meshName)) {
              matchedHighlight = highlight;
            }
          });

          if (matchedHighlight) {
            // Apply highlight color to matching meshes
            if (child.material) {
              child.material = child.material.clone();
              child.material.color = new THREE.Color(matchedHighlight.finalColor);
              child.material.emissive = new THREE.Color(matchedHighlight.finalColor);
              child.material.emissiveIntensity = 0.3;
            }
          }
        }
      });
    }
  }, [gltf, organHighlights]);

  // Subtle rotation animation
  useFrame((state) => {
    if (modelRef.current) {
      // Optional: gentle floating animation
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={modelRef} scale={[modelScale, modelScale, modelScale]}>
      <primitive object={gltf.scene} />
    </group>
  );
};

/**
 * Custom Model Wrapper with Error Boundary
 */
const CustomModel = ({ modelData, organHighlights }) => {
  const [error, setError] = useState(null);

  if (error) {
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#ff6b6b" wireframe />
      </mesh>
    );
  }

  if (!modelData?.url) {
    return null;
  }

  return (
    <Suspense fallback={<LoadingFallback />}>
      <GLTFModel 
        url={modelData.url} 
        organHighlights={organHighlights}
      />
    </Suspense>
  );
};

export default CustomModel;

