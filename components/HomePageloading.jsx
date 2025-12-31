import React from "react";
import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";

export default function HomePageloading() {
  const numbers = [];

  for (let i = 0; i < 30; i++) {
    numbers.push(i);
  }

  const more = numbers.map((i) => (
 
      <a key={i}  className="country-card color">
        <img style={{height:250}} />
        <div className="card-text">
          <h3 className="card-title"></h3>
          <p>
            <b>Population: </b>
          </p>
          <p>
            <b>Region: </b>
          </p>
          <p>
            <b>Capital: </b>
          </p>
        </div>
      </a>
  
  ));

  return (
    <>
     <div className="countries-container"> {more} </ div>
    </>
  );
}
