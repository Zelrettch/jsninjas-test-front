import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { BASE_URL } from "../../constants";
import css from "./ImgGallery.module.css";

export default function ImgGallery({ images }) {
  const hasImages = images.length > 0;
  const items = images.map((image) => ({
    original: `${BASE_URL}/images/${image}`,
    thumbnail: `${BASE_URL}/images/${image}`,
  }));
  return hasImages ? (
    <div className="gallery-wrapper">
      <ImageGallery items={items} additionalClass={css.gallery} />
    </div>
  ) : (
    <img src={`${BASE_URL}/images/no_image.png`} alt={"No Image available"} />
  );
}
