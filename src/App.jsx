import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './app/layout.jsx';
import Home from './app/page.jsx';
import './App.css';

const AboutUs = lazy(() => import('./app/aboutUs/aboutUs.jsx'));
const Blogs = lazy(() => import('./app/blogs/blogs.jsx'));
const BlogDetails = lazy(() => import('./app/blogs/blogDetails.jsx'));
const CaseStudies = lazy(() => import('./app/case-studies/caseStudies.jsx'));
const CaseStudyDetails = lazy(() => import('./app/case-studies/caseStudiesDetails.jsx'));
const ContactUs = lazy(() => import('./app/contact/contactUs.jsx'));
const Services = lazy(() => import('./app/services/page.jsx'));
const ServiceDetails = lazy(() => import('./app/services/servicesDetails.jsx'));
const NotFound = lazy(() => import('./app/NotFound.jsx'));

function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm text-text-muted">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:slug" element={<BlogDetails />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="case-studies/:slug" element={<CaseStudyDetails />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
