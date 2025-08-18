import { useEffect, useMemo, useState } from "react";
import { fetchHeroes } from "../../api/backend";
import HeroCard from "../../components/HeroCard/HeroCard";
import css from "./GalleryPage.module.css";
import Pagination from "../../components/Pagination/Pagination";
import { useSearchParams } from "react-router-dom";

export default function Gallery() {
  const [heroes, setHeroes] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = useMemo(() => {
    const pageParam = searchParams.get("page");
    return pageParam ?? 1;
  }, [searchParams]);

  function updateParam(key, value) {
    const params = new URLSearchParams(searchParams);
    params.set(key, value);
    setSearchParams(params);
  }

  function handlePageClick(event) {
    updateParam("page", event.selected + 1);
  }
  useEffect(() => {
    (async () => {
      const response = await fetchHeroes(page);
      setHeroes(response.data.data.heroes);
      setTotalPages(response.data.data.totalPages);
    })();
  }, [page]);
  return (
    <div>
      <ul className={css.gallery}>
        {heroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </ul>
      <Pagination pageCount={totalPages} onPageChange={handlePageClick} />
    </div>
  );
}
