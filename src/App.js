import React, { useEffect } from 'react';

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
    }

    connect();

    return () => {};
  }, [url]);

  return <div>LiDAR Listener Active</div>;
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