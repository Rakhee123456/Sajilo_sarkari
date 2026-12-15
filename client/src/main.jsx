import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Logo from "./Logo.jsx";
import "./styles.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("Sajilo Sarkari UI error:", error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div className="error-boundary">
          <Logo size={56} />
          <h1>Something went wrong</h1>
          <p>Please reload the page. If this keeps happening, check that the API server is running.</p>
          <button className="btn" onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
