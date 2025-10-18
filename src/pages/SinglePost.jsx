import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPost } from '../services/firestoreService';

const SinglePost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      const postData = await getPost(id);
      setPost(postData);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">در حال بارگذاری...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <div className="error">پست یافت نشد</div>
        <Link to="/" className="btn-accent">بازگشت به خانه</Link>
      </div>
    );
  }

  return (
    <div className="single-post">
      <div className="container">
        <Link to="/" className="back-btn">← بازگشت به خانه</Link>
        
        <article className="post-content">
          <header className="post-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span className="category">{post.category}</span>
              <span className="date">
                {post.createdAt ? new Date(post.createdAt.toDate()).toLocaleDateString('fa-IR') : 'تاریخ نامعلوم'}
              </span>
            </div>
          </header>

          <div className="post-body">
            <p>{post.content}</p>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              <strong>تگ‌ها: </strong>
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">#{tag}</span>
              ))}
            </div>
          )}

          <div className="post-stats">
            <div className="stat">
              <span>👁️ {post.views || 0} بازدید</span>
            </div>
            <div className="stat">
              <span>❤️ {post.likes || 0} لایک</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default SinglePost;