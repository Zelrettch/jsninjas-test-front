import css from "./Pagination.module.css";
import ReactPaginate from "react-paginate";
export default function Paginate({ pageCount, onPageChange }) {
  return (
    <ReactPaginate
      breakLabel="..."
      nextLabel=">"
      onPageChange={onPageChange}
      pageRangeDisplayed={5}
      pageCount={pageCount}
      previousLabel="<"
      renderOnZeroPageCount={null}
      className={css.pagination}
      pageClassName={css.page}
      activeClassName={css.active}
      nextClassName={css.page}
      previousClassName={css.page}
    />
  );
}
