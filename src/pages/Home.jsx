import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../services/firestoreService';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        loadPosts();

    }, []);

    const loadPosts = async () => {
        try {
            const postsData = await getPosts();
            setPosts(postsData);


            const uniqueCategories = [...new Set(postsData.map(post => post.category))];
            setCategories(uniqueCategories);
        } catch (error) {
            console.error('Error loading posts:', error);
        }
    };

    const filteredPosts = selectedCategory
        ? posts.filter(post => post.category === selectedCategory)
        : posts;

    const latestPosts = filteredPosts.slice(0, 6);
    const olderPosts = filteredPosts.slice(6);


    return (
        <div className="home">
            <div className="container">
                {/* دسته‌بندی‌ها */}
                <div className="categories">
                    <h3 className="section-title">دسته‌بندی‌ها</h3>
                    <div className="categories-list">
                        <button
                            className={`category-btn ${!selectedCategory ? 'active' : ''}`}
                            onClick={() => setSelectedCategory('')}
                        >
                            همه
                        </button>
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>


                <h3 className="section-title">جدیدترین مطالب</h3>
                <div className="posts-grid">
                    {latestPosts.map(post => (
                        <div key={post.id} className="post-card">
                            <h3>{post.title}</h3>
                            <div className="post-meta">
                                <span className="category">{post.category}</span>
                                <span className="date">
                                    {post.createdAt ? new Date(post.createdAt.toDate()).toLocaleDateString('fa-IR') : 'تاریخ نامعلوم'}
                                </span>
                            </div>
                            <p className="post-excerpt">
                                {post.content ? post.content.substring(0, 150) + '...' : 'محتوایی وجود ندارد'}
                            </p>
                            <div className="post-stats">
                                <span>👁️ {post.views || 0}</span>
                                <span>❤️ {post.likes || 0}</span>
                            </div>
                            <Link to={`/post/${post.id}`}>
                                <button className="btn-accent">مطالعه بیشتر</button>
                            </Link>
                        </div>
                    ))}
                </div>

                {olderPosts.length > 0 && (
                    <>
                        <h3 className="section-title">مطالب قبلی</h3>
                        <div className="posts-grid">
                            {olderPosts.map(post => (
                                <div key={post.id} className="post-card">
                                    <h3>{post.title}</h3>
                                    <div className="post-meta">
                                        <span>{post.category}</span>
                                    </div>
                                    <Link to={`/post/${post.id}`}>
                                        <button className="btn-accent">مطالعه</button>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {filteredPosts.length === 0 && (
                    <div className="no-posts">
                        <h3>پستی یافت نشد</h3>
                    </div>
                )}
            </div>
        </div>
    );

}

export default Home;