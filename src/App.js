import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function Render({ url }) {
  const pointsRef = useRef();

  useEffect(() => {
    let ws, reconnect;
    let mounted = true;

    function connect() {
      ws = new WebSocket(url);
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => {
        if (!mounted) {
          return;
        }
        console.log('connected');
      }

      ws.onmessage = (event) => {
        if (!pointsRef.current?.geometry) return;
        
        const data = new Float32Array(event.data);
        const pointCount = data.length / 3;
        const geometry = pointsRef.current.geometry;
        
        geometry.setAttribute('position', new THREE.BufferAttribute(data, 3));
        
        geometry.setDrawRange(0, pointCount);
        
        geometry.attributes.position.needsUpdate = true;
      };
      ws.onerror = (error) => {
        console.error("connection error");
      }
  
      ws.onclose = () => {
        if (!mounted) return;
        console.log('retrying');
        reconnect = setTimeout(connect, 5000);
      }
    }

    connect();

    
    return () => {
      mounted = false;
      if (reconnect) {
        clearTimeout(reconnect);
      }
    };
  }, [url]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.05}
        color="#00ff88"
        sizeAttenuation={true}
      />
    </points>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111' }}>
      <h1 style={{ color: 'white', position: 'absolute', zIndex: 10, margin: 10 }}>
        LiDAR Live Stream
      </h1>

      {/* 3D Canvas Context */}
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
        {/* Adds mouse rotation, zoom, and pan */}
        <OrbitControls
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI}
        />

        {/* Your high-performance streaming component */}
        <Render url="ws://localhost:8000/ws" />
      </Canvas>
    </div>
  );
}