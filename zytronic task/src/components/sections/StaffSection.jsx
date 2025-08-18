import React from 'react';
import { Plus } from 'lucide-react';
import beach from '../../assets/svgs/beach.png';
import flight from '../../assets/svgs/flight.png';
import island from '../../assets/svgs/island.png';
import sea from '../../assets/svgs/sea.svg';
import sunset from '../../assets/svgs/sunset.svg';
import island2 from '../../assets/svgs/island2.svg';




const StaffCard = ({ image, name, role, delay }) => {
  return (
    <div className="staff-card animate-fade-in-up" data-delay={delay}>
      <div className="staff-image">
        <img src={image} alt={name} />
        <div className="staff-badge">
          <Plus />
        </div>
      </div>
      <div className="staff-info">
        <h4>{name}</h4>
        <p className='text-muted ms-4 ps-3'>{role}</p>
      </div>
    </div>
  );
};

const StaffSection = () => {
  const staff = [
    {
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      name: "Michael Dean",
      role: "Chef Master",
      delay: 0
    },
    {
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      name: "Arnold Taylor",
      role: "Room Client",
      delay: 200
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      name: "Michael Dean",
      role: "Paddick Chef",
      delay: 400
    },
    {
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      name: "Michael Dean",
      role: "Supervisor",
      delay: 600
    }
  ];

  return (
    <section className="staff-section">
      <div className="staff-section-main">
        <div className="container text-center">
          <div className="services-badge">Fixyland Staff</div>
          <h2 className="section-title animate-fade-in-up">Expert Staff Persons</h2>
          <div className="row g-4">
            {staff.map((member, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <StaffCard {...member} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="staff-section-bottom">
        <div className="container text-center">
          <div className="travel-icons">
            <div className="travel-icon">
              <img src={sunset} alt="Sunset" />
            </div>
            <div className="travel-icon">
              <img src={island2} alt="Island" />
            </div>
            <div className="travel-icon">
              <img src={beach} alt="Beach" />
            </div>
            <div className="travel-icon">
              <img src={flight} alt="Flight" />
            </div>
            <div className="travel-icon">
              <img src={island} alt="Island" />
            </div>
            <div className="travel-icon">
              <img src={sea} alt="Sea Hotel" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaffSection;
