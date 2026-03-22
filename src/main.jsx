import ReactDOMClient from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "@/assets/scss/style.scss";
import 'bootstrap/dist/css/bootstrap.min.css';
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import "rsuite/dist/rsuite.min.css";
import { CustomProvider } from "rsuite";

ReactDOMClient.createRoot(document.querySelector("#root")).render(
  <BrowserRouter>
    <CustomProvider>
      <ToastContainer />
      <App />
    </CustomProvider>
  </BrowserRouter>
);
