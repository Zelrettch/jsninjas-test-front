import * as Yup from "yup";

export const heroSchema = Yup.object()
  .shape({
    nickname: Yup.string()
      .min(1, "Nickname is required")
      .required("Nickname is required"),
    real_name: Yup.string()
      .min(1, "Real name is required")
      .required("Real name is required"),
    origin_description: Yup.string()
      .min(1, "Origin description is required")
      .required("Origin description is required"),
    superpowers: Yup.string()
      .min(1, "Superpowers are required")
      .required("Superpowers are required"),
    catch_phrase: Yup.string()
      .min(1, "Catch phrase is required")
      .required("Catch phrase is required"),
  })
  .required();
