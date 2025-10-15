import {useState, useEffect} from 'react';
import axios from 'axios';
import CountryCard from './CountryCard';
import {Link} from 'react-router-dom';
import './style.css';

function Home(){
    const [countries, setCountries] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/bucketlist")
        .then(res => setCountries(res.data))
        .catch(err => console.log(err));
    }, [])

    const handleUpdate = (updatedCountry)=>{
        setCountries(prev => prev.map(c => c._id === updatedCountry._id ? updatedCountry : c));
    };
    return (
        <div className='container'>
            <h1 className='title'>Travel Bucket List</h1>
            <Link to ='/visited'>Visited Countries</Link>
            <Link to ='/loved'>Favourite Countries</Link>
            <div className='cards'>
                {
                    countries.map(country => (<CountryCard key={country._id} country={country} onUpdate={handleUpdate} />))
                }
            </div>


        </div>
    )
}
export default Home;