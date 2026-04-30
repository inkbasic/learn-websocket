const { io } = require('socket.io-client');
const readline = require('readline');

const socket = io('http://localhost:3000/chat');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

socket.on('connect', () => {
  console.log('connected:', socket.id);
  console.log('type a message and press Enter (type /exit to quit)');
  rl.prompt();
});

socket.on('chat', (message) => {
  console.log('echo:', message);
  rl.prompt();
});

socket.on('api', (message) => {
  console.log('API message:', message);
  rl.prompt();
});

rl.on('line', (line) => {
  const text = line.trim();
  if (!text) {
    rl.prompt();
    return;
  }
  if (text === '/exit') {
    rl.close();
    socket.disconnect();
    return;
  }
  socket.emit('chat', text);
});

rl.on('close', () => {
  console.log('bye');
  process.exit(0);
});

socket.on('connect_error', (err) => {
  console.error('connect_error:', err.message);
  rl.prompt();
});
