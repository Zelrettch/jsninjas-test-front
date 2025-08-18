import { Route, Routes } from "react-router-dom";
import css from "./App.module.css";
import GalleryPage from "../../Pages/GalleryPage/GalleryPage";
import NotFoundPage from "../../Pages/NotFoundPage/NotFoundPage";
import HeroPage from "../../Pages/HeroPage/HeroPage";
import AddHeroPage from "../../Pages/AddHeroPage/AddHeroPage";
import { Toaster } from "react-hot-toast";
import UpdateHeroPage from "../../Pages/UpdateHeroPage/UpdateHeroPage";
import Header from "../Header.jsx/Header";

export default function App() {
  return (
    <div className={css.container}>
      <Header />
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/hero/:id" element={<HeroPage />} />
        <Route path="/hero/:id/edit" element={<UpdateHeroPage />} />
        <Route path="/add" element={<AddHeroPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster />
    </div>
  );
}
