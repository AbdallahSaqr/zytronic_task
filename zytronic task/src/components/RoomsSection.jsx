import React from 'react';
import { Bed, Bath, ArrowUpRight } from 'lucide-react';

const RoomCard = ({ image, title, price, description, beds, baths, delay }) => {
  return (
    <div className="room-card animate-fade-in-up" data-delay={delay}>
      <div className="room-image">
        <img src={image} alt={title} />
        <div className="room-price">{price}</div>
      </div>
      <div className="room-content">
        <h4>{title}</h4>
        <p>{description}</p>
        <div className="room-features">
          <span><Bed /> {beds}</span>
          <span><Bath /> {baths}</span>
        </div>
        <button className="btn read-more-btn">Read More <ArrowUpRight size={20} /></button> 
      </div>
    </div>
  );
};

const RoomsSection = () => {
  const rooms = [
    {
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Deluxe Rooms",
      price: "$800 / Night",
      description: "Experience ultimate comfort in our spacious deluxe rooms with premium amenities and stunning views.",
      beds: "1 King Bed",
      baths: "1 Bath",
      delay: 0
    },
    {
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80",
      title: "Junior Rooms",
      price: "$600 / Night",
      description: "Perfect blend of comfort and style in our junior rooms with modern furnishings and elegant design.",
      beds: "1 Queen Bed",
      baths: "1 Bath",
      delay: 200
    },
    {
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Family Rooms",
      price: "$1000 / Night",
      description: "Spacious family accommodations with multiple beds and extra amenities for a comfortable family stay.",
      beds: "2 Beds",
      baths: "2 Baths",
      delay: 400
    },
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Single Rooms",
      price: "$400 / Night",
      description: "Cozy single rooms perfect for solo travelers with all essential amenities and comfortable bedding.",
      beds: "1 Single Bed",
      baths: "1 Bath",
      delay: 600
    }
  ];

  return (
    <section id="rooms" className="rooms-section">
      <div className="container text-center">
      <div className="services-badge">Room Types</div>
        <h2 className="section-title animate-fade-in-up">The Best Luxury Rooms And Suites</h2>
        <div className="row g-4">
          {rooms.map((room, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <RoomCard {...room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
