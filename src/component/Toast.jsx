import React from "react";
import "./toast.css";

const Toast = ({ message, show }) => {
  if (!show) return null;

  return <div className="toast-box">{message}</div>;
};

export default Toast;
