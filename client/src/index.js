import React from "react";
import ReactDOM from "react-dom/client"; // ✅ Use this instead of "react-dom"
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Provider } from "react-redux";
import Store from "./redux/store";

// ✅ Create the root using React 18's API
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={Store}>
    <App />
  </Provider>
);

reportWebVitals();
