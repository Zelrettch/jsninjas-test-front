import { BASE_URL } from "../../constants";
import ImgGallery from "../ImgGallery/ImgGallery";
import css from "./HeroInfo.module.css";
export default function HeroInfo({ hero }) {

  return (
    <div className={css.heroInfo}>
      <h1>{hero.nickname}</h1>
      <div className={css.heroDetails}>
        <ImgGallery images={hero.images} />
        <div className={css.heroDescription}>
          <p>Real Name: {hero.real_name}</p>
          <p>Description: {hero.origin_description}</p>
          <p>Superpowers: {hero.superpowers}</p>
          <p>Catch Phrase: {hero.catch_phrase}</p>
        </div>
      </div>
    </div>
  );
}
