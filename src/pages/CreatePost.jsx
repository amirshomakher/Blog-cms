import React, { useState } from 'react';
import { addPost} from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../index.css';
const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false)
  
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      await addPost({
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim())
      }, currentUser.uid);

      setModal(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      alert('خطا در ایجاد پست: ' + error.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="form-container create">
      <h2>ایجاد پست جدید</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="عنوان پست"
          className="form-input"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          required
        />
        
        <select 
          className="form-input"
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          required
        >
          <option value="">انتخاب دسته‌بندی</option>
          <option value="برنامه‌نویسی">برنامه‌نویسی</option>
          <option value="طراحی">طراحی</option>
          <option value="تکنولوژی">تکنولوژی</option>
          <option value="سبک زندگی">سبک زندگی</option>
        </select>
        
        <textarea
          placeholder="محتوای پست"
          className="createinp"
          rows="10"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          required
        ></textarea>
        
        <input
          type="text"
          placeholder="تگ‌ها (با کاما جدا کنید)"
          className="createinp"
          value={formData.tags}
          onChange={(e) => setFormData({...formData, tags: e.target.value})}
        />
        
        <button 
          type="submit" 
          className="btn-accent" 
          disabled={loading}
        >
          {loading ? 'در حال انتشار...' : 'انتشار پست'}
        </button>
      </form>

      {modal && (
        <div className="modal">
          <div className="modal-content">پست با موفقیت ایجاد شد!</div>
        </div>
      )}
    </div>
  );
};

export default CreatePost;