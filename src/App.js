import React, { useEffect } from 'react';
import * as THREE from 'three';

function Render({ url }) {
  useEffect(() => {
    let ws;

    function connect() {
      console.log('connect');
      ws = new WebSocket(url);

      ws.onopen = () => {
        console.log('connected');
      };

      ws.onerror = (error) => {
        console.error(`Error:: ${error}`);
      };

      ws.onmessage = (event) => {
        ws.binaryType = 'arraybuffer';
        const data = event.data;
        console.log(data);
      }
    }

    connect();

    return () => {};
  }, [url]);

  return <div></div>;
}

export default function App() {
  return (
    <div>
      hello world
      <Render url={'ws://localhost:8000/ws'} />
      <p>poop</p>
    </div>
  );
}