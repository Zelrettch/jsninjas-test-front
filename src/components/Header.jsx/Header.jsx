import { Link } from "react-router-dom";
import css from "./Header.module.css";

export default function Header() {
  return (
    <nav className={css.nav}>
      <Link className={css.link} to={"/"}>
        Heroes List
      </Link>
      <Link className={css.link} to={"/add"}>
        Add Hero
      </Link>
    </nav>
  );
}
