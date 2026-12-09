import ErrorBoundary from './components/ErrorBoundary';
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "./supragna2k27.css";
import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary fallback={<main role="alert"><h1>Unable to load the page</h1><p>Please reload to try again.</p><a href={import.meta.env.BASE_URL}>Reload home</a></main>}>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <App />
    </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
