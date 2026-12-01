import { io } from 'socket.io-client';

// Connect to the same-origin WebSocket server (proxied by Vite in dev, served by Express in production)
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || undefined;

export const socket = io(SOCKET_URL, {
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
});
