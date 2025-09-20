import React, { useRef } from "react";
import "./Contact.css";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "pavi@1997",
        "template_oe5738a",
        form.current,
        "BAUP3PqAgE3BKSvyB"
      )
      .then(
        (result) => {
          Swal.fire({
            title: "Message Sent!",
            text: "Thank you for reaching out.",
            icon: "success",
          });
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
          });
        }
      );
    e.target.reset();
  };

  return (
    <section className="contactcontainer">
      <form className="contactForm" ref={form} onSubmit={sendEmail}>
        <h2>Contact Me</h2>

        <div className="input-field">
          <input type="text" name="name" placeholder="Your Name" required />
        </div>

        <div className="input-field">
          <input type="email" name="email" placeholder="Your Email" required />
        </div>

        <div className="input-message">
          <textarea
            name="message"
            rows={5}
            placeholder="Your Message"
            required
          ></textarea>
        </div>

        <div className="input-field">
          <button className="btn-submit" type="submit">
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
