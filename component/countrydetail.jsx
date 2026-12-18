
import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Themecontext } from "../contents/themecontent";
import CountryDetailShimmer from "./countryDetailShimmer";
import CountriesListShimmer from "./CountriesListShimmer";
import "./CountryDetail.css"

export default function Detail() {
   const [isdark] = useContext(Themecontext)
  const params = useParams();
  const location = useLocation();
  const country = location.state?.country;
  const countriesList = location.state?.allCountries || [];
  const countryName = params.country;

  const [Countries, setcountries] = useState(null);

  const [allCountries, setAllCountries] = useState(countriesList);

  function usercountryData(data) {
    setAllCountries(data);
    console.log(data[0])
    const matchedCountry = data.find((country) => {
      return country.name.toLowerCase() === countryName.toLowerCase();
    });

    console.log(countryName, matchedCountry);

    if (!matchedCountry) {
      throw new Error("Country not found");
    }

    fetch(`https://countries.dev/alpha/${matchedCountry.alpha2Code}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Country not found");
        }
        return res.json();
      })
      .then((data) => {
        console.log(data)
        setcountries({

          name: data.name,
          nativename: (data.nativeName || data.name),
          population: data.population,
          region: data.region,
          subregion: (data.subregion || {}),
          capital: data.capital,
          flags: data.flags.svg,
          TopLevelDomain: data.topLevelDomain,
          currencies: Object.values(data.currencies || [])
            .map((currency) => currency.name)
            .join(", "),
          languages: (data.languages || [])
            .map((lang) => lang.name)
            .join(", "),
          borders: data.borders,

        });
        console.log(data.borders)
      });
  }

  useEffect(() => {
    if (country) {
      setcountries({
        name: country.name,
        population: country.population,
        region: country.region,
        capital: country.capital,
        flags: country.flags.svg,
        borders: country.borders || [],
      });

      return;
    }

    fetch("https://countries.dev/countries")
      .then((res) => res.json())
      .then((data) => {
        usercountryData(data);
      })
      .catch((error) => console.log(error));

  }, [countryName, country]);

  return (
    Countries === null ? (
      <CountriesListShimmer/>
    ) : (
    <main className={isdark ? "dark" : ""}>
      <div className="country-details-container">
        <span
          className="back-button"
          onClick={() => window.history.back()}
        >
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        {Countries === null ? (
          <CountryDetailShimmer/> 
        ) : (

        <div className="country-details">
          <img src={Countries.flags} alt={`${Countries.name} flag`} />

          <div className="details-text-container">
            <h1>{Countries.name}</h1>

            <div className="details-text">
              <p><b>Native Name: {Countries.nativename || Countries.name}</b></p>
              <p><b>Population: {Countries.population?.toLocaleString("en-IN")}</b></p>
              <p><b>Region: {Countries.region}</b></p>
              <p><b>Sub Region: {Countries.subregion || ""}</b></p>
              <p><b>Capital: {Countries.capital}</b></p>
              <p><b>Top Level Domain: {Countries.TopLevelDomain}</b></p>
              <p><b>Currencies: {Countries.currencies}</b></p>
              <p><b>Languages: {Countries.languages}</b></p>
            </div>


            {Countries.borders?.length > 0 && <div className="border-countries">
              <b>Border Countries:</b>&nbsp;
              {
                Countries.borders?.map((border) => {
                  const matched = allCountries.find((country) => {

                    return country.alpha3Code === border

                  })
                  console.log(border, matched);
                  return (
                    <Link
                      key={border}
                      to={`/${matched?.name}.html`}
                      state={{ country: matched, allCountries }}
                    >
                      {matched?.name}
                    </Link>

                  )
                })

              }
            </div>}
          </div>
        </div>
        )}
      </div>
    </main>
    )
  );
}
