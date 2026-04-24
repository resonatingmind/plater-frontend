import { io } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:8000';

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
});

export const connectSocket = (restaurantId: string) => {
  if (!socket.connected) {
    socket.connect();
    socket.on('connect', () => {
      console.log('🔌 Connected to socket server');
      socket.emit('join-restaurant', restaurantId);
    });
  }
};

export const disconnectSocket = () => {
  if (socket.connected) {
    socket.disconnect();
  }
};
