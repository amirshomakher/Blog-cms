import { collection, doc, onSnapshot } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import { db } from '../firebase/config';
import SearchedPost from './SearchedPost';

function Searched() {
    const queryString = useLocation().search;
    const queryParams = new URLSearchParams(queryString);
    const queryTerm = queryParams.get('q');

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);
    const [data, setData] = useState(null);

    useEffect(() => {
        let ref = collection(db, "posts");

        const unsub = onSnapshot(ref, (snapshot) => {
            setIsLoading(true);
            if (snapshot.empty) {
                setError('No posts to load');
                setIsLoading(false);
            } else {
                let result = [];
                snapshot.docs.forEach(doc => {
                    result.push({ id: doc.id, ...doc.data() });
                })

                if (queryTerm) {
                    const filteredResults = result.filter(post =>
                        post.title?.toLowerCase().includes(queryTerm.toLowerCase()) ||
                        post.content?.toLowerCase().includes(queryTerm.toLowerCase()) ||
                        post.category?.toLowerCase().includes(queryTerm.toLowerCase())
                    );
                    setData(filteredResults);
                } else {
                    setData(result);
                }

                setIsLoading(false);
            }
        })

        return () => unsub();
    }, [queryTerm])


    return (
        <div>
            <h2 className="result-title">Result for : "{queryTerm}" </h2>
            {error && <p className='error'>{error}</p>}

            {isLoading && <p className='loading'>Loading...</p>}

            {data && data.length > 0 ? (
                <SearchedPost recipes={data} />
            ) : (
                !isLoading && <p className='Searcherror'>No posts found for "{queryTerm}"</p>
            )}


        </div>
    )
}

export default Searched