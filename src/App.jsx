import { BrowserRouter } from "react-router";
import './app.css';
import Navbar from "./Navbar";
import Router from "./Router";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Navbar />
        <Router />
      </div>
    </BrowserRouter>
  )
}