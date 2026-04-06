import {useState} from 'react';

function SearchBar({ onSearch }){
    const [city, setCity] = useState('');
    const [inputError, setInputError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!city.trim()){
            setInputError('Please enter a city name.')
            return;
        }

        setInputError('');
        onSearch(city);
    };

    return(
        <>
            <form className="search-bar" onSubmit={handleSubmit}>
                <input 
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(event)=> setCity(event.target.value)}
                />
                 <button type="submit">Search</button>
            </form>
                {inputError && <p className="error-message">{inputError}</p>}
        </>
    );
}

export default SearchBar;