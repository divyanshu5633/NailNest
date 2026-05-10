import React from 'react';

const ServiceGroup = ({ category, items, selectedService, onSelectService }) => {
  return (
    <div className="mb-6">
      <h3 className="category-title">{category}</h3>
      {items.map((item) => (
        <div
          key={item.id}
          className={`service-item ${selectedService?.id === item.id ? 'selected' : ''}`}
          onClick={() => onSelectService(item)}
        >
          <div className="service-info">
            <div className="radio-check"></div>
            <span className="service-name">{item.name}</span>
          </div>
          <span className="service-price">${item.price}</span>
        </div>
      ))}
    </div>
  );
};

export default ServiceGroup;
