import toast from "react-hot-toast";
import { deleteImage } from "../../api/backend";
import { BASE_URL } from "../../constants";
import css from "./ImageDeleteList.module.css";
import { HiOutlineXMark } from "react-icons/hi2";

export default function ImageDeleteList({ images, refreshData }) {
  return (
    <ul className={css.list}>
      {images.map((image) => (
        <Item image={image} refreshData={refreshData} key={image} />
      ))}
    </ul>
  );
}

function Item({ image, refreshData }) {
  async function handleDeleteImage() {
    try {
      await deleteImage(image);
    } catch (error) {
      toast.error("Error while deleting image");
    }
    refreshData();
  }
  return (
    <li className={css.el}>
      <img src={`${BASE_URL}/images/${image}`} />
      <button className={css.delBtn} type="button" onClick={handleDeleteImage}>
        <HiOutlineXMark size={40} />
      </button>
    </li>
  );
}
