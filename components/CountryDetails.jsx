import React, { useContext, useEffect, useState } from "react";
import DetailsPageloading from "./DetailsPageloading";
import { Link, useOutletContext, useParams } from "react-router-dom";
import { ThemeContext } from "../contexts/ThemeContext";
import { useWindowSize } from "../Hooks/utility";

export default function CountryDetails() {
  const params = useParams();
  const countryName = params.country;

  const [isDark] = useContext(ThemeContext);
  const windowSize = useWindowSize();
  const [countryData, setCountryData] = useState(null);
  const [notfound, setnotfound] = useState(false);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        setCountryData({
          name: data.name.common,
          flag: data.flags.svg,
          nativeName: Object.values(data.name.nativeName)[0].common,
          population: data.population,
          region: data.region,
          subRegion: data.subregion,
          capital: data.capital,
          topLevelDomain: data.tld.join(", "),
          currencies: Object.values(data.currencies)
            .map((currency) => currency.name)
            .join(", "),
          languages: Object.values(data.languages).join(", "),
          borders: [],
        });

        if (!data.borders) {
          data.borders = [];
        }

        Promise.all(
          data.borders.map((border) => {
            return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
              .then((res) => res.json())
              .then(([borderCountries]) => borderCountries.name.common); // it returns a array of fulfilled promises
          })
        ).then((borders) => {
          setCountryData((prev) => ({ ...prev, borders: borders }));
        });
      })
      .catch((error) => {
        setnotfound(true);
      });
  }, [countryName]);

  if (notfound) {
    return <div>Country not found </div>;
  }

  return countryData === null ? (
    <DetailsPageloading />
  ) : (
    <main className={`${isDark ? "dark" : ""}`}>
      {/* <h1 style={{ textAlign: "center" }}>
        {window.innerWidth} X {window.innerHeight}
      </h1> */}
      <div className="country-details-container">
        <span className="back-button " onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left-long"></i> &nbsp; Back
        </span>

        <div className="country-details">
          <img src={countryData.flag} alt="" />

          <div className="detail-text-container">
            <h1>{countryData.name}</h1>
            <div className="detail-text">
              <p>
                <b>Native Name: </b>
                <span className="native-name">{countryData.nativeName}</span>
              </p>
              <p>
                <b>Population:</b>
                <span className="population">
                  {" "}
                  {countryData.population.toLocaleString("en-IN")}
                </span>
              </p>
              <p>
                <b>Region: </b>
                <span className="region">{countryData.region}</span>
              </p>
              <p>
                <b>Sub-Region:</b>
                <span>{countryData.subRegion}</span>
              </p>
              <p>
                <b>Capital: </b>
                <span className="capital">
                  {countryData.capital.join(", ")}
                </span>
              </p>
              <p>
                <b>Top Level Domain : </b>
                <span className="domain">{countryData.topLevelDomain}</span>
              </p>
              <p>
                <b>Currencies : </b>
                <span className="currencies">{countryData.currencies}</span>
              </p>
              <p>
                <b>Languages : </b>
                <span className="languages">{countryData.languages}</span>
              </p>
            </div>

            {countryData.borders.length !== 0 && (
              <div className="border-countries">
                <b> Border Countries: </b> &nbsp;
                {countryData.borders.map((border) => (
                  <Link key={border} to={`/${border}`}>
                    {border}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
