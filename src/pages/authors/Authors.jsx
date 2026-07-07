import { useState } from "react";
import { authors } from "../../data/authors";
import "./authors.css";
const Authors = () => {
  const [searchValue, setSearchValue] = useState("");
  return (
    <div className="authors">
      <div className="author-search-wrapper">
        <input
          type="search"
          placeholder="search by author"
          className="input-search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      <div className="author-wrapper">
        {authors
          .filter((a) => a.name.toLocaleLowerCase().includes(searchValue))
          .map((author) => {
            return (
              <div className="author" key={author.id}>
                <img
                  src={author.image}
                  alt={author.name}
                  className="author-img"
                />
                <h2 className="author-name">{author.name}</h2>
              </div>
            );
          })}
      </div>
    </div>
  );
};
export default Authors;
