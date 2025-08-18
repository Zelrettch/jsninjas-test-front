import toast from "react-hot-toast";
import { createHero, fetchHeroById, updateHero } from "../../api/backend";
import HeroDataForm from "../../components/HeroDataForm/HeroDataForm";
import UploadImages from "../../components/UploadImages/UploadImages";
import { uploadImages } from "../../util/uploadImages";
import css from "./AddHeroPage.module.css";

import { useState } from "react";

export default function AddHeroPage() {
  const [images, setImages] = useState([]);
  const initialValues = {
    nickname: "",
    real_name: "",
    origin_description: "",
    superpowers: "",
    catch_phrase: "",
  };

  async function handleSubmit(values, actions) {
    try {
      const createdHero = await createHero(values);
      if (images.length > 0) {
        await uploadImages(createdHero.data.data.id, images);
        const heroWithImages = await fetchHeroById(createdHero.data.data.id);
        await updateHero(createdHero.data.data.id, {
          thumbnail: heroWithImages.data.data.images[0],
        });
      }

      actions.resetForm();
      setImages([]);
    } catch (error) {
      toast.error("Error while adding hero");
    }
  }
  return (
    <div className={css.container}>
      <div className={css.form}>
        <HeroDataForm
          handleSubmit={handleSubmit}
          initialValues={initialValues}
          submitBtnText={"Add"}
        />
      </div>
      <UploadImages images={images} setImages={setImages} />
    </div>
  );
}
