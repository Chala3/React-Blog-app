
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import PostDetails from './pages/PostDetails';
import NewPost from './pages/NewPost';
import About from './pages/About';
import NotFound from './pages/NotFound';

const lessons = [
  {
    title: 'Introduction to Computer Science',
    category: 'Computer Science',
    author: 'Education Team',
    body: 'Computer Science is the study of computers and computational systems. It includes programming, algorithms, databases, artificial intelligence and computer networks. It helps us solve problems using logical and computational thinking.'
  },
  {
    title: 'Newton’s Laws of Motion',
    category: 'Physics',
    author: 'Science Team',
    body: 'Newton’s laws describe the relationship between forces and motion. The first law explains inertia. The second law states that force equals mass multiplied by acceleration (F = ma). The third law states that every action has an equal and opposite reaction.'
  },
  {
    title: 'Understanding Chemical Reactions',
    category: 'Chemistry',
    author: 'Chemistry Team',
    body: 'A chemical reaction is a process in which substances change into new substances. Atoms are rearranged as chemical bonds break and form. Common reaction types include synthesis, decomposition, displacement and combustion.'
  },
  {
    title: 'Introduction to Calculus',
    category: 'Mathematics',
    author: 'Mathematics Team',
    body: 'Calculus is a branch of mathematics that studies change. Its two main ideas are differentiation and integration. Differentiation helps calculate rates of change, while integration is used to find accumulated quantities and areas.'
  },
  {
    title: 'Understanding Photosynthesis',
    category: 'Biology',
    author: 'Biology Team',
    body: 'Photosynthesis is the process by which green plants use light energy to produce glucose from carbon dioxide and water. Oxygen is released as a by-product. The process mainly takes place in chloroplasts.'
  },
  {
    title: 'What Is an Algorithm?',
    category: 'Computer Science',
    author: 'Programming Team',
    body: 'An algorithm is a finite sequence of clear instructions used to solve a problem. Algorithms are essential in programming because they provide logical steps for completing tasks efficiently.'
  },
  {
    title: 'Understanding Electricity',
    category: 'Physics',
    author: 'Physics Team',
    body: 'Electricity involves electric charges and their movement. Important quantities include current, voltage and resistance. Ohm’s law describes their relationship using the equation V = IR.'
  },
  {
    title: 'The Structure of a Human Cell',
    category: 'Biology',
    author: 'Biology Team',
    body: 'The cell is the basic structural and functional unit of life. Its important components include the cell membrane, cytoplasm, nucleus and organelles. Each component performs specific functions that support life.'
  }
];

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        );

        if (!response.ok) {
          throw new Error('Unable to load educational articles.');
        }

        const data = await response.json();

        const educationalPosts = data
          .slice(0, lessons.length)
          .map((item, index) => ({
            id: item.id,
            ...lessons[index]
          }));

        setPosts(educationalPosts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function addPost(newPost) {
    const post = {
      ...newPost,
      id: Date.now()
    };

    setPosts(currentPosts => [post, ...currentPosts]);
  }

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                posts={posts}
                loading={loading}
                error={error}
              />
            }
          />

          <Route
            path="/posts/:id"
            element={
              <PostDetails
                posts={posts}
                loading={loading}
                error={error}
              />
            }
          />

          <Route
            path="/new"
            element={<NewPost addPost={addPost} />}
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 EduBlog. Learn something new every day.</p>
      </footer>
    </div>
  );
}

export default App;
