import React from "react";
import { Link } from "react-router-dom";
import "./country.css"

export default function Countrycard({ name, flag, population, region, capital, code, data, allCountries }) {
    return (
        <Link
            className="country-card"
            to={`/${name}.html`}
            state={{ country: data, allCountries }}
        >
            <div className="flag-container">
                <img src={flag} alt={`${name} flag`} />
            </div>
            <div className="card-text">
                <h3 className="card-title">{name}</h3>
                <p><b>Population: </b>{population}</p>
                <p><b>Region: </b>{region}</p>
                <p><b>Capital: </b>{capital}</p>
            </div>
        </Link>
    )
}