function connect(url) {
  let websocket;
  console.log(websocket);
  try {
    websocket = new WebSocket(url);
  } catch (error) {
    console.log(`Error:: ${error}`)
  }

  if (websocket === undefined) {
    console.log('Error:: Trying again after 10 seconds');
    setTimeout(() => connect(url), 10000);
  }

  return websocket;
}

// export default function Hello () {
//   const websocket = new WebSocket('ws://localhost:8000/ws');

//   websocket.binaryType = 'arraybuffer';
  
//   websocket.addEventListener("open", () => {
//     console.log("hello");
//   });
  
//   websocket.addEventListener("message", (m) => {
//     console.log(m.data);
//   });
// }
connect('sdws://localhost:8000');