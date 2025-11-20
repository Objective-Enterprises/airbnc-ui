import HomePage from "./HomePage";
import PropertiesPage from "./PropertiesPage";
import ProfilePage from "./ProfilePage";
import DetailsPage from "./DetailsPage";
import { Routes, Route, Link } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<PropertiesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/properties/:id" element={<DetailsPage />} />
    </Routes>
  )
}