import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserPosts, getPosts, deletePost } from '../services/firestoreService';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [userPosts, setUserPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    console.log('Current User in Dashboard:', currentUser);
    if (currentUser) {
      loadData();
    }
  }, [currentUser]);


  const loadData = async () => {
    try {
      setLoading(true);
      console.log('Loading data for user ID:', currentUser?.uid);

      const userPostsData = await getUserPosts(currentUser.uid);
      const allPostsData = await getPosts();

      console.log('User Posts Data:', userPostsData);
      console.log('All Posts Data:', allPostsData);

      setUserPosts(userPostsData);
      setAllPosts(allPostsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

    const handleDeletePost = async (postId) => {
    try {
      await deletePost(postId);
  
      setUserPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
      setAllPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
      
      console.log('Post deleted successfully');
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error; 
    }
  };

  const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0);
  const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes || 0), 0);
  const categoriesCount = [...new Set(userPosts.map(post => post.category))].length;

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <div className="dashboard-content">
          <div className="loading">در حال بارگذاری...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1> {currentUser?.displayName || currentUser?.email.slice(0, currentUser?.email.indexOf('@'))} خوش امدید</h1>
          <p>خوش آمدید! اینجا می‌توانید پست‌های خود را مدیریت کنید</p>
        </div>


        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{userPosts.length}</div>
            <div className="stat-label">پست‌های شما</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalViews}</div>
            <div className="stat-label">بازدید کل</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalLikes}</div>
            <div className="stat-label">لایک کل</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{categoriesCount}</div>
            <div className="stat-label">دسته‌بندی‌ها</div>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            flexDirection: 'row-reverse',
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '600' }}>پست‌های اخیر شما</h2>
            <Link to="/create-post" className="btn btn-primary">
              + پست جدید
            </Link>
          </div>

          {userPosts.length > 0 ? (
            <div className="posts-grid">
              {userPosts.slice(0, 6).map(post => (
                <PostCard key={post.id} post={post} onDelete={handleDeletePost} />
              ))}
            </div>
          ) : (
            <div className="no-posts">
              <p>هنوز پستی ایجاد نکرده‌اید</p>
              <Link to="/create-post" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                ایجاد اولین پست
              </Link>
            </div>
          )}
        </div>


      </div>
    </div>
  );
};

export default Dashboard;