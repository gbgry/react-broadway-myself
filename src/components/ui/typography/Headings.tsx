import style from "./headings.module.css";
export const Heading = () => {
  const pageTitle = "SignIn Page";
  return <h1 className={`${style.heading}`}>{pageTitle}</h1>;
};
