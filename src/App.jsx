import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import PracticeIndex from './pages/PracticeIndex.jsx';
import PracticeDetail from './pages/PracticeDetail.jsx';
import Article from './pages/Articles.jsx';
import ArticleDetail from './pages/ArticleDetail.jsx';

import Careers from './pages/Careers.jsx';
import JobDetail from './pages/JobDetail.jsx';
import AddJob from './pages/AddJob.jsx';
import JobOverview from './pages/JobOverview.jsx';

import Approach from './pages/Approach.jsx';
import Publications from './pages/Publications.jsx';
import Disclaimer from './pages/Disclaimer.jsx';
import Privacy from './pages/Privacy.jsx';
import AddArticle from './pages/AddArticle.jsx';
import ArticleOverview from './pages/ArticleOverview.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="practice" element={<PracticeIndex />} />
        <Route path="practice/:slug" element={<PracticeDetail />} />
        <Route path="approach" element={<Approach />} />

        <Route path="/admin/" element={<Admin />} />
        <Route path="/article-overview/" element={<ArticleOverview />} />
        <Route path="/edit-article/:slug/" element={<AddArticle />} />
        <Route path="/add-article/" element={<AddArticle />} />
        <Route path="/article/" element={<Article />} />
        <Route path="/article/:slug/" element={<ArticleDetail />} />

        <Route path="/careers/" element={<Careers />} />
        <Route path="/careers/:slug/" element={<JobDetail />} />
        <Route path="/add-job/" element={<AddJob />} />
        <Route path="/edit-job/:slug/" element={<AddJob />} />
        <Route path="/job-overview/" element={<JobOverview />} />

        <Route path="/publications/" element={<Publications />} />
        <Route path="/disclaimer/" element={<Disclaimer />} />
        <Route path="/privacy/" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}