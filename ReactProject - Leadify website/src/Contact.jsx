import React from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  function sendEmail(e) {
    e.preventDefault();

    const templateParams = {
      from_name: e.target.name.value,
      reply_to: e.target.email.value,
      message: e.target.message.value,
    };

    emailjs
      .send(
        " service_wfp5kwk",     // ✅ Replace with your EmailJS service ID
        "template_opinebu",    // ✅ Replace with your EmailJS template ID
        templateParams,
        "C8YYjbGWNyLUJAJG4"      // ✅ Replace with your EmailJS Public Key
      )
      .then(
        (response) => {
          alert("Message sent successfully!");
          console.log("SUCCESS!", response.status, response.text);
        },
        (error) => {
          alert("Failed to send message.");
          console.log("FAILED...", error);
        }
      );

    e.target.reset();
  }

  return (
    <form
      onSubmit={sendEmail}
      className="max-w-md mx-auto p-6 bg-white rounded shadow space-y-4"
    >
      <h2 className="text-xl font-semibold text-center">Contact Me</h2>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full p-2 border border-gray-300 rounded"
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="w-full p-2 border border-gray-300 rounded"
      />
      <textarea
        name="message"
        placeholder="Your Message"
        required
        className="w-full p-2 border border-gray-300 rounded"
        rows={5}
      ></textarea>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        Send Message
      </button>
    </form>
  );
}
