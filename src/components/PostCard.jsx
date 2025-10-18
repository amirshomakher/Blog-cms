import { collection, deleteDoc, doc } from 'firebase/firestore';
import React from 'react'
import { Link } from 'react-router-dom'
import { db } from '../firebase/config';
import { deletePost } from '../services/firestoreService';

function PostCard({ key, post, onDelete }) {

  const handleDeletePost = async (postId) => {
    // Implement delete functionality here

    try {
      const unsub = await onDelete(postId);
      console.log('Post deleted successfully:', unsub);
    } catch (error) {
      console.error('Error deleting post:', error);
    }
    console.log('Delete post with ID:', postId);
  }

  return (
    <div key={post.id} className="post-card">
      <button className='removpost' onClick={() => {handleDeletePost(post.id)}}>delete</button>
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
  )
}

export default PostCard