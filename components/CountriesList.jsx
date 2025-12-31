import React, { useEffect, useState } from "react";
// import Countriesdata from "../Countriesdata";
import CountryCard from "./CountryCard";
import HomePageloading from "./HomePageloading";

export default function CountriesList({ query }) {
  const [Countriesdata, setCountriesdata] = useState(null);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountriesdata(data);
      });
  }, []);

  return Countriesdata === null ? (
    <HomePageloading />
  ) : (
    <>
      <div className="countries-container">
        {Countriesdata.filter((country) => {
          return (
            country.name.common.toLowerCase().includes(query) ||
            country.region.toLowerCase().includes(query)
          );
        }).map((country) => {
          return (
            <CountryCard
              key={country.name.common}
              name={country.name.common}
              flag={country.flags.svg}
              population={country.population.toLocaleString("en-IN")}
              region={country.region}
              capital={country.capital?.[0]}
            />
          );
        })}
      </div>
    </>
  );
}
