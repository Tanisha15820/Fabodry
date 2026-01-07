
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TOAST_DEFAULTS = {
  position: "top-right",
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  newestOnTop: true,
  theme: "colored",
};

// Global toast ID to allow only one toast at a time
let globalToastId = null;

export const showToastMessage = (type, message) => {
  // If a toast is already active, update it instead of creating a new one
  if (globalToastId && toast.isActive(globalToastId)) {
    toast.update(globalToastId, {
      render: message,
      type: type,
      ...TOAST_DEFAULTS,
      autoClose: 3000, // optional
    });
    return;
  }

  // Create new toast
  switch (type) {
    case "success":
      globalToastId = toast.success(message, { ...TOAST_DEFAULTS, autoClose: 3000 });
      break;
    case "error":
      globalToastId = toast.error(message, { ...TOAST_DEFAULTS, autoClose: 3000 });
      break;
    case "info":
      globalToastId = toast.info(message, { ...TOAST_DEFAULTS, autoClose: 3000 });
      break;
    case "warning":
      globalToastId = toast.warn(message, { ...TOAST_DEFAULTS, autoClose: 3000 });
      break;
    default:
      globalToastId = toast(message, { ...TOAST_DEFAULTS, autoClose: 3000 });
  }
};
