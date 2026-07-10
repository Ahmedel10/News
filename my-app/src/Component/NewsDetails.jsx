import { useLocation } from "react-router-dom";

export default function NewsDetails() {
  const { state } = useLocation();

  if (!state) {
    return <h2>No News Found</h2>;
  }

  return (
    <div className="container my-5">
      <h1>{state.title}</h1>

      <img src={state.urlToImage} className="w-100 my-3" alt="" />

      <p>{state.description}</p>

      <p>{state.content}</p>

      <a
        href={state.url}
        target="_blank"
        rel="noreferrer"
        className="btn btn-primary"
      >
        Read Full Article
      </a>
    </div>
  );
}