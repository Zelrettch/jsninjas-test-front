import { Link } from "react-router-dom";
import { BASE_URL } from "../../constants";
import css from "./HeroCard.module.css";

export default function HeroCard({ hero }) {
  return (
    <li className={css.heroCard}>
      <Link to={`/hero/${hero.id}`}>
        <div className={css.imgWrapper}>
          <img
            src={`${BASE_URL}/images/${hero.thumbnailName ?? "no_image.png"}`}
            alt={hero.nickname}
          />
        </div>
        <h2>{hero.nickname}</h2>
      </Link>
    </li>
  );
}
