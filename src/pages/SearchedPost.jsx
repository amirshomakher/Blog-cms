import React from 'react'
import { Link } from 'react-router-dom'

function SearchedPost({ recipes }) {

    return (
        <div className='searchResult-main-content'>
            {recipes && recipes.map(recipe => (
                <div key={recipe.id} className="post-card">
                    <h3>{recipe.title}</h3>
                    <div className="post-meta">
                        <span className="category">{recipe.category}</span>
                        <span className="date">
                            {recipe.createdAt ? new Date(recipe.createdAt.toDate()).toLocaleDateString('fa-IR') : 'تاریخ نامعلوم'}
                        </span>
                    </div>
                    <p className="post-excerpt">
                        {recipe.content ? recipe.content.substring(0, 150) + '...' : 'محتوایی وجود ندارد'}
                    </p>
                    <div className="post-stats">
                        <span>👁️ {recipe.views || 0}</span>
                        <span>❤️ {recipe.likes || 0}</span>
                    </div>
                    <Link to={`/post/${recipe.id}`}>
                        <button className="btn-accent">مطالعه بیشتر</button>
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default SearchedPost