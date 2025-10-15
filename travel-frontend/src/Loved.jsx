import { useState, useEffect } from "react";
import axios from "axios";
import CountryCard from "./CountryCard";
import { Link } from "react-router-dom";
import './style.css';

function Loved() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/bucketlist")
      .then(res => setCountries(res.data.filter(c => c.favorite)))
      .catch(err => console.log(err));
  }, []);

  const handleUpdate = (updatedCountry) => {
    setCountries(prev => prev.map(c => c._id === updatedCountry._id ? updatedCountry : c)
      .filter(c => c.favorite)); // Keep only favorite
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 className="title2">Favorite Countries</h1>
      <Link to="/">Home</Link>
      <div className="favcards" style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {countries.map(country => (
          <CountryCard key={country._id} country={country} onUpdate={handleUpdate} />
        ))}
      </div>
    </div>
  );
}

export default Loved;
