import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FavoritesProvider } from './context/FavoritesContext';
import { TripProvider } from "./context/TripContext";
import { Toaster } from "react-hot-toast";
import "leaflet/dist/leaflet.css";import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <FavoritesProvider>
  <TripProvider>
    <App />
    <Toaster
  position="top-center"
  toastOptions={{
    duration: 2500,
    style: {
      background: "#0f172a",
      color: "#fff",
      border: "1px solid #06b6d4",
      borderRadius: "16px",
    },
  }}
/>
  </TripProvider>
</FavoritesProvider>
  </StrictMode>,
)
