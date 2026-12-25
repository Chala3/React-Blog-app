import { createContext, useContext, useState } from 'react';

const PostsContext = createContext(null);

const educationalPosts = [
  {
    id: 1,
    title: 'Introduction to Computer Science',
    category: 'Computer Science',
    author: 'Education Team',
    body: 'Computer science is the study of computers, programming, algorithms and computational systems.'
  },
  {
    id: 2,
    title: 'Newton’s Laws of Motion',
    category: 'Physics',
    author: 'Science Team',
    body: 'Newton’s laws explain how forces affect the motion of objects. The second law is expressed as F = ma.'
  },
  {
    id: 3,
    title: 'Understanding Chemical Reactions',
    category: 'Chemistry',
    author: 'Chemistry Team',
    body: 'Chemical reactions transform substances into new substances through the breaking and formation of chemical bonds.'
  },
  {
    id: 4,
    title: 'Introduction to Mathematics',
    category: 'Mathematics',
    author: 'Education Team',
    body: 'Mathematics develops logical thinking and problem-solving skills through algebra, geometry and calculus.'
  },
  {
    id: 5,
    title: 'Understanding Photosynthesis',
    category: 'Biology',
    author: 'Biology Team',
    body: 'Photosynthesis is the process through which green plants use sunlight, water and carbon dioxide to produce glucose and oxygen.'
  }
];

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(educationalPosts);

  function addPost(newPost) {
    setPosts(current => [
      { ...newPost, id: Date.now() },
      ...current
    ]);
  }

  return (
    <PostsContext.Provider value={{ posts, addPost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}import { createContext, useContext, useState } from 'react';

const PostsContext = createContext(null);

const educationalPosts = [
  {
    id: 1,
    title: 'Introduction to Computer Science',
    category: 'Computer Science',
    author: 'Education Team',
    body: 'Computer science is the study of computers, programming, algorithms and computational systems.'
  },
  {
    id: 2,
    title: 'Newton’s Laws of Motion',
    category: 'Physics',
    author: 'Science Team',
    body: 'Newton’s laws explain how forces affect the motion of objects. The second law is expressed as F = ma.'
  },
  {
    id: 3,
    title: 'Understanding Chemical Reactions',
    category: 'Chemistry',
    author: 'Chemistry Team',
    body: 'Chemical reactions transform substances into new substances through the breaking and formation of chemical bonds.'
  },
  {
    id: 4,
    title: 'Introduction to Mathematics',
    category: 'Mathematics',
    author: 'Education Team',
    body: 'Mathematics develops logical thinking and problem-solving skills through algebra, geometry and calculus.'
  },
  {
    id: 5,
    title: 'Understanding Photosynthesis',
    category: 'Biology',
    author: 'Biology Team',
    body: 'Photosynthesis is the process through which green plants use sunlight, water and carbon dioxide to produce glucose and oxygen.'
  }
];

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(educationalPosts);

  function addPost(newPost) {
    setPosts(current => [
      { ...newPost, id: Date.now() },
      ...current
    ]);
  }

  return (
    <PostsContext.Provider value={{ posts, addPost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}