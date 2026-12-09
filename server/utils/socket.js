/**
 * Socket.IO server initialization and singleton accessor for real-time order & KDS events.
 */
const { Server } = require('socket.io');

let io = null;

const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    // Client connected
    socket.on('joinOrder', (orderId) => {
      if (typeof orderId === 'string' && orderId.trim().length > 0) {
        socket.join(`order_${orderId.trim()}`);
      }
    });

    socket.on('disconnect', () => {
      // Handled cleanly
    });
  });

  return io;
};

const getIO = () => {
  return io;
};

module.exports = {
  initSocket,
  getIO,
};
