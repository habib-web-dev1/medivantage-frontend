"use client";
import { useEffect, useRef } from "react";
import { queryClient } from "@/lib/queryClient";
import { io, Socket } from "socket.io-client";
import { useAuthStore } from "@/store/authStore";

type NotificationHandler = (data: {
  message: string;
  appointmentId?: string;
  status?: string;
  pdfUrl?: string;
}) => void;

export function useSocket(onNotification: NotificationHandler) {
  const socketRef = useRef<Socket | null>(null);
  const accessToken = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    if (!accessToken) return;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") ||
      "http://localhost:5000";

    const socket = io(baseUrl, {
      auth: { token: accessToken },
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    const refresh = () => {
      for (const key of [
        "patient-appointments",
        "doctor-appointments",
        "appointment",
        "busy",
      ]) {
        void queryClient.invalidateQueries({ queryKey: [key] });
      }
    };
    const receive: NotificationHandler = (data) => {
      refresh();
      onNotification(data);
    };
    socket.on("connect", refresh);
    socket.on("notification:appointment", receive);
    socket.on("notification:prescription", receive);

    // Serverless deployments may not keep a socket open.
    const fallback = window.setInterval(() => {
      if (!socket.connected && document.visibilityState === "visible") refresh();
    }, 30000);
    return () => {
      window.clearInterval(fallback);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken, onNotification]);

  return socketRef;
}
