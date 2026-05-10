import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({ selectedService, selectedAddOns, selectedDate }) => {
  const isReady = !!selectedService;

  const handleBook = () => {
    if (!isReady) return;

    const addOnsText = selectedAddOns.length > 0
      ? selectedAddOns.map(a => a.name).join(', ')
      : 'None';

    const dateText = selectedDate
      ? new Date(selectedDate).toLocaleDateString()
      : 'Not selected';

    const message = `Hi Honey 💅,\nI want to book:\n\nService: ${selectedService.name}\nAdd-ons: ${addOnsText}\nPreferred Date: ${dateText}\n\nPlease suggest available time slots.`;

    const encodedMessage = encodeURIComponent(message);
    const phone = "15147759801";
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;

    window.open(url, '_blank');
  };

  return (
    <div className="whatsapp-container animate-fade-in" style={{ animationDelay: '0.5s' }}>
      <button
        className={`whatsapp-button ${isReady ? 'ready' : ''}`}
        disabled={!isReady}
        onClick={handleBook}
      >
        <MessageCircle size={24} />
        {isReady ? 'Book via WhatsApp' : 'Select a service'}
      </button>
    </div>
  );
};

export default WhatsAppButton;
