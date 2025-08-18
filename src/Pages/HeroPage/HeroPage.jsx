import { useEffect, useState } from "react";
import { fetchHeroById } from "../../api/backend";
import { useParams, useNavigate, Link } from "react-router-dom";
import HeroInfo from "../../components/HeroInfo/HeroInfo";
import css from "./HeroPage.module.css";

export default function HeroPage() {
  const [hero, setHero] = useState();
  const { id } = useParams();
  const navigate = useNavigate();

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
        <EditHero id={id} />
        <HeroInfo hero={hero} />
      </>
    )
  );
}

function EditHero({ id }) {
  return (
    <Link to={`/hero/${id}/edit`} className={css.edit}>
      Edit this page
    </Link>
  );
}
