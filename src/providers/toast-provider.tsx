"use client";

import { Slide, ToastContainer } from "react-toastify";

import { ToastCloseButton, toastIcons } from "./toast-visuals";

export function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3500}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
      transition={Slide}
      icon={toastIcons}
      closeButton={ToastCloseButton}
      theme="dark"
    />
  );
}
