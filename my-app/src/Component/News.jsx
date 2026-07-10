import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function News({ category, title }) {
  const [news, setNews] = useState([]);

  async function getNews() {
    let { data } = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=28ecc2fc0e774905bc6fd00ba0f65002`
    );

    setNews(data.articles);
  }

  useEffect(() => {
    getNews();
  }, [category]);

  return (
  <>
    <div className="hero">
      <div className="overlay">
        <h1>{title}</h1>
        <p>Latest News From Around The World</p>
      </div>
    </div>

    <div className="container my-5">
      <div className="row">
        {news.map((x, index) => (
          <div className="col-md-3" key={index}>
            <Link to="/details" state={x}>
              <img
                src={x.urlToImage}
                className="w-100 border border-2 border-info rounded-3"
                alt={x.title}
              />
            </Link>

            <h4 className="text-center text-info mt-3">
              {x.author}
            </h4>
          </div>
        ))}
      </div>
    </div>
  </>
);
}