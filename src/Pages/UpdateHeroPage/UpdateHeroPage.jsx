import { useNavigate, useParams } from "react-router-dom";
import {
  deleteHero,
  fetchHeroById,
  updateHero,
  uploadHeroImage,
} from "../../api/backend";
import { useEffect, useState } from "react";
import HeroDataForm from "../../components/HeroDataForm/HeroDataForm";
import toast, { Toaster } from "react-hot-toast";
import UploadImages from "../../components/UploadImages/UploadImages";
import { uploadImages } from "../../util/uploadImages";
import ImageDeleteList from "../../components/ImageDeleteList/ImageDeleteList";
import css from "./UpdateHeroPage.module.css";

export default function UpdateHeroPage() {
  const [hero, setHero] = useState();
  const [images, setImages] = useState([]);
  const { id } = useParams();

  async function handleSubmit(values) {
    try {
      console.log(values);
      await updateHero(hero.id, values);
    } catch (error) {
      console.log(error);
      toast.error("Error while upadting hero");
    }
  }

  async function handleUpload() {
    await uploadImages(hero.id, images);
    setImages([]);
    await fetchHero();
  }

  const initialValues = {
    nickname: hero?.nickname,
    real_name: hero?.real_name,
    origin_description: hero?.origin_description,
    superpowers: hero?.superpowers,
    catch_phrase: hero?.catch_phrase,
  };

  async function fetchHero() {
    try {
      const response = await fetchHeroById(id);
      setHero(response.data.data);
    } catch (error) {
      if (error.status === 404) {
        navigate("/not-found");
      }
    }
  }

  useEffect(() => {
    fetchHero();
  }, []);
  return (
    hero && (
      <>
        <DeleteItem id={hero?.id} />
        <div className={css.form}>
          <HeroDataForm
            handleSubmit={handleSubmit}
            initialValues={initialValues}
            submitBtnText={"Change"}
          />
        </div>
        <div className={css.uploader}>
          <UploadImages images={images} setImages={setImages} />
          {images.length > 0 && <UploadImgBtn onClick={handleUpload} />}
        </div>
        <ImageDeleteList images={hero.images} refreshData={fetchHero} />
      </>
    )
  );
}

function DeleteItem({ id }) {
  const navigate = useNavigate();
  async function handleDeletePage() {
    try {
      await deleteHero(id);
      navigate("/");
    } catch (error) {
      toast.error("Error while deleting Hero page");
    }
  }
  return (
    <button onClick={handleDeletePage} className={css.deletePageBtn}>
      Delete This Page
    </button>
  );
}

function UploadImgBtn({ onClick }) {
  return (
    <button className={css.uploadBtn} onClick={onClick}>
      Upload Images
    </button>
  );
}
