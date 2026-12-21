
export default function Contact() {
  return (
    <main className="contact-page">

      {/* Contact Hero */}
      <section className="contact-hero">
        <p className="welcome">GET IN TOUCH</p>

        <h1>
          We would Love to <span>Hear From You!</span>
        </h1>

        <p className="description">
          Have a question or want to know more about our
          delicious meals? Contact Ceesays Bites.
          We are always happy to hear from you!
        </p>
      </section>

      {/* Contact Information */}
      <section className="contact-content">

        <div className="contact-info">
          <h2>Contact Information</h2>

          <div className="contact-item">
            <h3>Address</h3>
            <p>Farato, West Coast</p>
          </div>

          <div className="contact-item">
            <h3>Phone Number</h3>
            <p>+220 833892862</p>
          </div>

          <div className="contact-item">
            <h3>Email Address</h3>
            <p>info@ceesaysbites.com</p>
          </div>

          <div className="contact-item">
            <h3>Opening Hours</h3>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 9:00 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
            />

            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
            />


            
          <div className="contact-item">
           <h3>WhatsApp</h3>

           <a
            href="https://wa.me/2203892862"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            >
           Chat With Us on WhatsApp
           </a>
          </div>


            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              rows={5}
              placeholder="Write your message here..."
            />

            <button type="button">
              Send Message
            </button>
          </form>
        </div>

      </section>

    </main>
  );
}
