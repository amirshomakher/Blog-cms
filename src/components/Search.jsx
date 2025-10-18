import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../index.css'

function Search() {
    const [term, setTerm] = useState('');
    const Navigation = useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();
        Navigation(`/Searched?q=${term}`)
    }
    return (
        <div className='Searchbar'>
            <form onSubmit={handleSubmit}>
                <label htmlFor="search">Search:</label>

                <input type="text" id='search' onChange={(e) => setTerm(e.target.value)} required />

            </form>
        </div>
    )
}

export default Search