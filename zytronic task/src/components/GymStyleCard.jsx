import React from 'react';

const GymStyleCard = ({ icon: Icon, title, description, backgroundImage }) => {
  return (
    <div className="service-item service-item-gym">
      <div className="service-item-background">
        <img 
          src={backgroundImage}
          alt={title}
          className="gym-background-image"
        />
        <div className="service-item-overlay"></div>
      </div>
      <div className="service-item-content">
        <div className="service-icon-top-left">
          <Icon size={70} />
        </div>
        <div className="service-text-content">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default GymStyleCard;
