import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_qee1o3j",       // 🔹 Service ID
        "template_woe7arv",      // 🔹 Template ID
        form.current,
        "tDdO3CpUz9u6IDTMi"      // 🔹 Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Message Sent Successfully!");
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          alert("❌ Failed to send message, please try again.");
        }
      );
  };

  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Contact</h2>
      <span className="section__subtitle">Get in touch</span>

      <div className="contact__container container grid">
        <div className="contact__content">
          <h3 className="contact__title">Talk to Me</h3>

          <div className="contact__info">
            <div className="contact__card">
              <i className="bx bx-mail-send contact__card-icon"></i>
              <h3 className="contact__card-title">Email</h3>
              <span className="contact__card-data">7409658725sayyed@gmail.com</span>
            </div>

            <div className="contact__card">
              <i className="bx bxs-phone contact__card-icon"></i>
              <h3 className="contact__card-title">Call</h3>
              <span className="contact__card-data">+91 7451099802</span>
            </div>
          </div>
        </div>

        <div className="contact__content">
          <h3 className="contact__title">Write me your message</h3>

          <form ref={form} onSubmit={sendEmail} className="contact__form">
            <div className="contact__form-div">
              <label className="contact__form-tag">Name</label>
              <input type="text" name="name" className="contact__form-input" placeholder="Your Name" required />
            </div>

            <div className="contact__form-div">
              <label className="contact__form-tag">Email</label>
              <input type="email" name="email" className="contact__form-input" placeholder="Your Email" required />
            </div>

            <div className="contact__form-div contact__form-area">
              <label className="contact__form-tag">Message</label>
              <textarea name="message" cols="30" rows="10" className="contact__form-input" placeholder="Your Message" required></textarea>
            </div>

            <button type="submit" className="button button--flex">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
