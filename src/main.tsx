import { createRoot } from "react-dom/client";
// @ts-ignore
import App from "./portal/App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./portal/assets/styles/main.css";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
  <App />
);
