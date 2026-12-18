import React, { useEffect, useState } from "react";
// import countrydata from "../countrydata.js";
import Countrycard from "./countrycard";
import Countrieslistshrimmer from "./CountriesListShimmer";

export default function Countrylist({ query }) {
    const [countriesdata, setcountriesdata] = useState([])

    useEffect(() => {
        fetch('https://countries.dev/countries')
            .then(res => {
                if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
                return res.json();
            })
            .then(data => {
                console.log(data[0]);
                setcountriesdata(data);
            })
            .catch(error => console.log(error));
    }, [])

    return (
        <>

            {!countriesdata.length ? 
            <Countrieslistshrimmer/> :<div className="countries-container">
                {countriesdata
                    .filter((country) =>
                        country.name.toLowerCase().includes(query.toLowerCase()) || country.region.toLowerCase().includes(query.toLowerCase())
                    )
                    .map((country) => {
                        return (
                            <Countrycard
                            
                                code={country.alpha2Code}
                                key={country.alpha2Code}
                                name={country.name}
                                flag={country.flags.svg}
                                population={country.population.toLocaleString("en-IN")}
                                region={country.region}
                                capital={country.capital}
                                data={country}
                                allCountries={countriesdata}
                            />
                        );
                    })}
            </div>}
        </>
    );

}


