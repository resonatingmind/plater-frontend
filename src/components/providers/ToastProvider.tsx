"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#191c1d",
          color: "#fff",
          borderRadius: "12px",
          fontSize: "14px",
        },
      }}
    />
  );
}
