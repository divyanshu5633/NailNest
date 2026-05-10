import React, { useState } from 'react';
import Header from './components/Header';
import ServiceGroup from './components/ServiceGroup';
import AddOns from './components/AddOns';
import DatePicker from './components/DatePicker';
import Gallery from './components/Gallery';
import WhatsAppButton from './components/WhatsAppButton';
import { mainServicesData, addOnsData } from './data';

function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');

  const handleSelectService = (service) => {
    setSelectedService(service);
  };

  const handleToggleAddOn = (addOn) => {
    setSelectedAddOns(prev => {
      const isSelected = prev.some(a => a.id === addOn.id);
      if (isSelected) {
        return prev.filter(a => a.id !== addOn.id);
      } else {
        return [...prev, addOn];
      }
    });
  };

  return (
    <div className="app-container">
      <Header />
      
      <Gallery />

      <section className="section animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h2 className="section-title">Services</h2>
        {mainServicesData.map((group, index) => (
          <ServiceGroup
            key={index}
            category={group.category}
            items={group.items}
            selectedService={selectedService}
            onSelectService={handleSelectService}
          />
        ))}
      </section>

      <AddOns 
        items={addOnsData} 
        selectedAddOns={selectedAddOns}
        onToggleAddOn={handleToggleAddOn}
      />

      <DatePicker 
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />

      <WhatsAppButton 
        selectedService={selectedService}
        selectedAddOns={selectedAddOns}
        selectedDate={selectedDate}
      />
    </div>
  );
}

export default App;
