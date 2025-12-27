import { BsWhatsapp } from 'react-icons/bs';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const phoneNumber = '919810726463'; // +91 9810726463
  const message = encodeURIComponent(
    'Hello SAI Super Pack! I would like to inquire about your industrial packaging solutions.'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      title="Contact us on WhatsApp"
      aria-label="Contact us on WhatsApp"
    >
      <BsWhatsapp className="whatsapp-icon" />
    </a>
  );
};

export default WhatsAppButton;
