import { useEffect, useState } from "react";

function CityList() {

  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/cities")
      .then(res => res.json())
      .then(data => setCities(data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>

      <h2>Cities</h2>

      {cities.map(city => (
        <div key={city.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
          <p><b>{city.name}</b></p>
          <p>Population: {city.population}</p>
          <p>Country ID: {city.country_id}</p>
        </div>
      ))}

    </div>
  );
}

export default CityList;