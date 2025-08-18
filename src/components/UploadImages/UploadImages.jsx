import React, { useState, useRef, useEffect } from "react";
import { useId } from "react";
import { FaPlus } from "react-icons/fa";
import css from "./UploadImages.module.css";
import { FaFileImage } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export default function UploadImages({ images, setImages }) {
  const inputRef = useRef(null);

  function handleRemoveImage(id) {
    console.log("Removing image with id:", id);
    setImages((prevImages) => prevImages.filter((image) => image.id !== id));
  }

  function handleImageSelect(event) {
    if (!event.target.files?.length) return;
    const newImages = Array.from(event.target.files).map((file) => ({
      file,
      id: file.name,
    }));
    setImages([...images, ...newImages]);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  useEffect(() => {
    console.log("Current images:", images);
  }, [images]);

  return (
    <div className={css.container}>
      <h2>Upload Images</h2>
      <ImageInput inputRef={inputRef} onFileSelect={handleImageSelect} />
      {images.length > 0 && (
        <ImageList images={images} onRemove={handleRemoveImage} />
      )}
    </div>
  );
}

function ImageInput({ inputRef, onFileSelect }) {
  const inputId = useId();
  return (
    <>
      <input
        type="file"
        accept=".png, .jpg, .jpeg"
        ref={inputRef}
        onChange={onFileSelect}
        multiple
        className={css.hidden}
        id={inputId}
      />
      <label htmlFor={inputId} className={css.fileInputLabel}>
        <FaPlus />
      </label>
    </>
  );
}

function ImageList({ images, onRemove }) {
  return (
    <ul className={css.fileList}>
      {images.map((image) => (
        <ImageItem key={image.id} file={image} onRemove={onRemove} />
      ))}
    </ul>
  );
}

function ImageItem({ file, onRemove }) {
  return (
    <li className={css.fileItem}>
      <div className={css.info}>
        <FaFileImage size={"40"} />
        <span>{file.id}</span>
      </div>
      <button onClick={() => onRemove(file.id)} className={css.removeButton}>
        <MdDeleteForever size={"40"} color="red" />
      </button>
    </li>
  );
}
