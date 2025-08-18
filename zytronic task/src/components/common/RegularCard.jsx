import React from 'react';

const RegularCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="service-item-regular">
      <div className="service-icon-regular">
        <Icon size={70} />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};

export default RegularCard;
