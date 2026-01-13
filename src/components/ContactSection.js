const ContactSection = ({ whatsappNumber, whatsappLink }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const email = data.get('email') || '';
    const subject = data.get('subject') || '';
    const message = data.get('message') || '';
    const composed = `Assalamualaikum, I want to register for Tafheem-E-Quran.%0a%0aName: ${name}%0aPhone: ${phone}%0aEmail: ${email}%0aSubject: ${subject}%0aMessage: ${message}`;
    const link = `https://wa.me/${whatsappNumber}?text=${composed}`;
    window.open(link, '_blank');
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-cards">
        <div className="contact-card">
          <div className="icon">📍</div>
          <h3>Address</h3>
          <p>Bahawalpur, Punjab, Pakistan</p>
        </div>
        <div className="contact-card">
          <div className="icon">📞</div>
          <h3>Call</h3>
          <p>+92 316 453 4306</p>
        </div>
        <div className="contact-card">
          <div className="icon">✉️</div>
          <h3>Email</h3>
          <p>tafheemequran306@gmail.com</p>
        </div>
      </div>

      <div className="contact-form">
        <h2>Send Us a Message</h2>
        <p className="subtitle">We will be in touch shortly.</p>
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <label>
              Name
              <input name="name" type="text" placeholder="Your Name" required />
            </label>
            <label>
              Phone Number
              <input name="phone" type="tel" placeholder="Phone Number" required />
            </label>
          </div>
          <div className="grid-2">
            <label>
              Email
              <input name="email" type="email" placeholder="Email" required />
            </label>
            <label>
              Subject
              <input name="subject" type="text" placeholder="Subject" required />
            </label>
          </div>
          <label>
            Additional Message
            <textarea name="message" rows="4" placeholder="Your Message" required />
          </label>
          <button type="submit" className="btn primary block">
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
