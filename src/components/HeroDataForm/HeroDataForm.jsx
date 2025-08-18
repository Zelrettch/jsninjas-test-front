import { Field, Form, Formik, ErrorMessage } from "formik";
import { forwardRef } from "react";
import css from "./HeroDataForm.module.css";
import { heroSchema } from "../../validation/hero";
import { useId } from "react";

export default function HeroDataForm({
  handleSubmit,
  initialValues,
  submitBtnText,
}) {
  const nicknameId = useId();
  const realNameId = useId();
  const originDescriptionId = useId();
  const superpowersId = useId();
  const catchPhraseId = useId();

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={heroSchema}
    >
      <Form className={css.form}>
        <label htmlFor={nicknameId}>Nickname</label>
        <Field type="text" name="nickname" id={nicknameId} />
        <ErrorMessage name="nickname" component="span" className={css.error} />

        <label htmlFor={realNameId}>Real name</label>
        <Field type="text" name="real_name" id={realNameId} />
        <ErrorMessage name="real_name" component="span" className={css.error} />

        <label htmlFor={originDescriptionId}>Origin Description</label>
        <Field
          as="textarea"
          name="origin_description"
          id={originDescriptionId}
        />
        <ErrorMessage
          name="origin_description"
          component="span"
          className={css.error}
        />

        <label htmlFor={superpowersId}>Superpowers</label>
        <Field as="textarea" name="superpowers" id={superpowersId} />
        <ErrorMessage
          name="superpowers"
          component="span"
          className={css.error}
        />

        <label htmlFor={catchPhraseId}>Catch Phrase</label>
        <Field as="textarea" name="catch_phrase" id={catchPhraseId} />
        <ErrorMessage
          name="catch_phrase"
          component="span"
          className={css.error}
        />

        <button className={css.submitBtn} type="submit">
          {submitBtnText}
        </button>
      </Form>
    </Formik>
  );
}
