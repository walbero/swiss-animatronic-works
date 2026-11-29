import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


function Contact() {
  const formRef = useRef(null);

  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();

    if (!formRef.current || isSending) {
      return;
    }

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_s7exwno",
        "template_5trf88d",
        formRef.current,
        {
          publicKey: "iVLQ17Iy4IziHWitq",
        }
      );

      setStatus("Thank you. Your message has been sent successfully.");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus(
        "The message could not be sent. Please try again or email walbero@gmx.ch."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="shop-page contact-page">
      <header className="shop-intro"><div><p className="shop-eyebrow">Swiss Animatronic Works · Contact</p><h1>Kontakt.<em>Hier beginnt deine Idee.</em></h1></div><p className="shop-intro-copy">Eine Figur, ein Museumsexponat oder eine interaktive Installation? Wir freuen uns auf deine Idee.</p></header>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Swiss Animatronic Works</h3>

          <p>
            Daniel Walser
            <br />
            Hinwil, Switzerland
            <br />
            <a href="mailto:walbero@gmx.ch">walbero@gmx.ch</a>
          </p>
        </div>

        <form
          ref={formRef}
          className="contact-form"
          onSubmit={sendEmail}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
          />

          <button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="contact-status" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default Contact;
