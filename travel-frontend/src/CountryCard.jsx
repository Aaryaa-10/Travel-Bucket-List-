import axios from "axios";
import './style.css';

function CountryCard({ country, onUpdate }) {

  const toggleVisited = () => {
    axios.put(`http://localhost:5000/bucketlist/${country._id}`, {
      visited: !country.visited,
      favorite: country.favorite
    }).then(res => onUpdate(res.data));
  };

  const toggleFavorite = () => {
    axios.put(`http://localhost:5000/bucketlist/${country._id}`, {
      visited: country.visited,
      favorite: !country.favorite
    }).then(res => onUpdate(res.data));
  };

  const deleteCountry = () => {
    axios.delete(`http://localhost:5000/bucketlist/${country._id}`)
      .then(res => onUpdate({ ...country, deleted: true }));
  };

  // If deleted, don’t render
  if (country.deleted) return null;

  return (
    <div className="country-card">
      <img 
        src={`http://localhost:5000${country.image}`} 
        alt={country.countryName} 
        className="card-image" 
      />
      <div className="card-content">
        <h2 className="card-title">{country.countryName}</h2>
        <p className="card-description">{country.countryCode}</p>
        <div className="card-buttons">
          <button 
            className={`visited-btn ${country.visited ? "active" : ""}`} 
            onClick={toggleVisited}
          >
            {country.visited ? "Visited ✔" : "Mark Visited"}
          </button>
          <button 
            className={`favorite-btn ${country.favorite ? "active" : ""}`} 
            onClick={toggleFavorite}
          >
            ♥
          </button>
          <button 
            className="delete-btn"
            onClick={deleteCountry}
          >
            🗑 Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default CountryCard;
