import React from 'react';
import { Check } from 'lucide-react';

const AddOns = ({ items, selectedAddOns, onToggleAddOn }) => {
  return (
    <section className="section animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h2 className="section-title">Add-On Enhancements</h2>
      {items.map((item) => {
        const isSelected = selectedAddOns.some(a => a.id === item.id);
        return (
          <div
            key={item.id}
            className={`service-item ${isSelected ? 'selected' : ''}`}
            onClick={() => onToggleAddOn(item)}
          >
            <div className="service-info">
              <div className="checkbox">
                {isSelected && <Check strokeWidth={3} />}
              </div>
              <span className="service-name">{item.name}</span>
            </div>
            <span className="service-price">+${item.price}</span>
          </div>
        );
      })}
    </section>
  );
};

export default AddOns;
