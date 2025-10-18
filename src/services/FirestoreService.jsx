import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const addPost = async (postData, userId) => {
  try {
    // console.log('Adding post with data:', { ...postData, userId });

    // const docRef = await addDoc(collection(db, "posts"), {
    //   title: postData.title,
    //   content: postData.content,
    //   category: postData.category,
    //   tags: postData.tags || [],
    //   userId: userId,
    //   authorEmail: postData.authorEmail || 'user@example.com',
    //   createdAt: serverTimestamp(),
    //   updatedAt: serverTimestamp(),
    //   likes: 0,
    //   views: 0,
    //   comments: 0
    // });

    // console.log('Post added with ID:', docRef.id);
    // return docRef.id;

    console.log('Adding post with data:', { ...postData, userId });

    const docRef = await addDoc(collection(db, "posts"), {
      title: postData.title,
      content: postData.content,
      category: postData.category,
      tags: postData.tags || [],
      userId: userId,
      authorEmail: postData.authorEmail || 'user@example.com',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      likes: 0,
      views: 0,
      comments: 0
    });

    console.log('post added:', docRef.id);
    return docRef;
    

  } catch (error) {
    console.error("Error adding post: ", error);
    throw error;
  }
};


export const getPosts = async () => {
  try {
    console.log('Fetching all posts...');
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);

    const posts = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      posts.push({
        id: doc.id,
        ...data,
        
        createdAt: data.createdAt || new Date(),
        updatedAt: data.updatedAt || new Date()
      });
    });

    console.log('Fetched posts:', posts.length);
    return posts;
  } catch (error) {
    console.error("Error getting posts: ", error);

    return [];
  }
};


export const getUserPosts = async (userId) => {
  try {
    console.log('Fetching posts for user:', userId);

    if (!userId) {
      console.log('No user ID provided');
      return [];
    }

    const q = query(
      collection(db, "posts"),
      where("userId", "==", userId)
    );

    const querySnapshot = await getDocs(q);
    const posts = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      posts.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt || new Date(),
        updatedAt: data.updatedAt || new Date()
      });
    });

    console.log('User posts found:', posts.length);
    return posts;
  } catch (error) {
    console.error("Error getting user posts: ", error);
    return [];
  }
};


export const getPost = async (id) => {
  try {
    const docRef = doc(db, "posts", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt || new Date(),
        updatedAt: data.updatedAt || new Date()
      };
    } else {
      console.log("Post not found");
      return null;
    }
  } catch (error) {
    console.error("Error getting post: ", error);
    throw error;
  }
};


export const updatePost = async (id, postData) => {
  try {
    const docRef = doc(db, "posts", id);
    await updateDoc(docRef, {
      ...postData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating post: ", error);
    throw error;
  }
};

export const deletePost = async (id) => {
  try {
    await deleteDoc(doc(db, "posts", id));
  } catch (error) {
    console.error("Error deleting post: ", error);
    throw error;
  }
};


export const createSamplePosts = async (userId) => {
  try {
    const samplePosts = [
      {
        title: "اولین پست آزمایشی",
        content: "این یک پست آزمایشی است برای تست عملکرد سیستم.",
        category: "برنامه‌نویسی",
        tags: ["تست", "نمونه"],
        userId: userId,
        authorEmail: "test@example.com",
        likes: 5,
        views: 23,
        comments: 2
      },
      {
        title: "آموزش React.js",
        content: "در این پست با مفاهیم پایه React.js آشنا می‌شوید...",
        category: "آموزش",
        tags: ["react", "javascript"],
        userId: userId,
        authorEmail: "test@example.com",
        likes: 12,
        views: 45,
        comments: 5
      }
    ];

    const promises = samplePosts.map(post =>
      addDoc(collection(db, "posts"), {
        ...post,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    );

    await Promise.all(promises);
    console.log('Sample posts created successfully');
  } catch (error) {
    console.error('Error creating sample posts:', error);
  }
};