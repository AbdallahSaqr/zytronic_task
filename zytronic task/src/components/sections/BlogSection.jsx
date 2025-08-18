import React from 'react';
import { Calendar, User, ArrowUpRight } from 'lucide-react';

const BlogCard = ({ image, title, date, author, category, delay }) => {
  return (
    <div className="blog-card animate-fade-in-up" data-delay={delay}>
      <div className="blog-image">
        <img src={image} alt={title} />
        <div className="blog-category">{category}</div>
      </div>
      <div className="blog-content">
        <div className="blog-meta">
          <span className="meta-item">
            <Calendar size={16} />
            <span className="mt-1" >{date}</span>
          </span>
          <span className="meta-item">
            <User size={16} />
            <span className="mt-1">{author}</span>
          </span>
        </div>
        <h4 className="blog-title">{title}</h4>
        <p className="blog-description">
          Perspiciatis omniste volup dtate accusan tlume doloremque laudantium, totam aperiam
        </p>
        <button className="btn read-more-btn">
          Read More <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
};

const BlogSection = () => {
  const blogPosts = [
    {
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80",
      title: "Most Expensive Hotel Rooms In New York",
      date: "January 16, 2024",
      author: "Admin",
      category: "Hotel",
      delay: 0
    },
    {
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Our New Miami Beach Hotel Is Open",
      date: "January 16, 2024",
      author: "Admin",
      category: "Room",
      delay: 200
    },
    {
      image: "https://plus.unsplash.com/premium_photo-1675745329954-9639d3b74bbf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Guests Offers Exclusive Facilities To Services",
      date: "January 16, 2024",
      author: "Admin",
      category: "Resort",
      delay: 400
    }
  ];

  return (
    <section id="blog" className="blog-section">
      <div className="container text-center">
        <div className="services-badge">Hotels News</div>
        <h2 className="section-title text-center animate-fade-in-up">Get More Update For Fixyland</h2>
        <div className="row g-4">
          {blogPosts.map((post, index) => (
            <div key={index} className="col-lg-4">
              <BlogCard {...post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
