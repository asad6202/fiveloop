import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './app/layout.jsx';
import Home from './app/page.jsx';
import AboutUs from './app/aboutUs/aboutUs.jsx';
import Blogs from './app/blogs/blogs.jsx';
import BlogDetails from './app/blogs/blogDetails.jsx';
import CaseStudies from './app/case-studies/caseStudies.jsx';
import CaseStudyDetails from './app/case-studies/caseStudiesDetails.jsx';
import ContactUs from './app/contact/contactUs.jsx';
import Services from './app/services/page.jsx';
import ServiceDetails from './app/services/servicesDetails.jsx';
import './App.css';


function App() {
  return (
    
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
      </Route>
    </Routes>
  );
}

export default App;
