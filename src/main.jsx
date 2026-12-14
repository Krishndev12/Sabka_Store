import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Store from "./Utils/Store.js";
Store;
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={Store}>
      <App />
    </Provider>
  </BrowserRouter>,
);
