import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_DATABASE_URL,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
  measurementId: import.meta.env.VITE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// Carga diferida de Auth para que el visitante en puerta no descargue ese módulo
export const obtenerAuth = async () => {
  const { getAuth } = await import("firebase/auth");
  return getAuth(app);
};

// Verificar soporte real de FCM en el navegador (carga diferida)
let messagingPromise = null;

export const obtenerMessaging = async () => {
  if (!messagingPromise) {
    messagingPromise = (async () => {
      const { isSupported, getMessaging } = await import("firebase/messaging");
      const soportado = await isSupported();
      return soportado ? getMessaging(app) : null;
    })();
  }
  return messagingPromise;
};

// Obtener token Push.
export const solicitarPermisoNotificaciones = async () => {
  try {
    if (!('Notification' in window)) {
      throw new Error('El navegador no soporta notificaciones.');
    }

    if (!('serviceWorker' in navigator)) {
      throw new Error('El navegador no soporta Service Workers.');
    }

    if (!import.meta.env.VITE_FIREBASE_VAPID_KEY) {
      throw new Error('Falta configurar la clave VAPID.');
    }

    const messaging = await obtenerMessaging();

    if (!messaging) {
      throw new Error('Firebase Messaging no está soportado.');
    }

    const permiso = await Notification.requestPermission();

    if (permiso !== 'granted') {
      return null;
    }

    const registro = await navigator.serviceWorker.ready;

    if (!registro.active) {
      throw new Error('El Service Worker todavía no está activo.');
    }

    const { getToken } = await import("firebase/messaging");
    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      serviceWorkerRegistration: registro
    });

    if (!token) {
      throw new Error('No se pudo obtener el token FCM.');
    }

    return token;
  } catch (error) {
    console.error('Error registrando notificaciones:', error);
    throw error;
  }
};

// Escuchar mensajes cuando PortalBell está abierto.
export const escucharMensajesPush = async (callback) => {
  const messaging = await obtenerMessaging();
  if (!messaging) return () => {};
  const { onMessage } = await import("firebase/messaging");
  return onMessage(messaging, callback);
};
