
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import SuccessAnimation from "../assets/contact.json";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  // FORM SUBMIT → EMAIL (MAILTO)
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const mailtoLink = `mailto:support@flipmart.com?subject=Support Request from ${name}&body=From: ${email}%0A%0A${message}`;
    window.location.href = mailtoLink;

    setSubmitted(true);
  };

  return (
    <div className="pt-24 bg-gray-50 text-gray-800">
      {/* ================= HERO ================= */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Customer <span className="text-red-500">S</span>
            <span className="text-blue-500">upport</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to assist you. How can we help you today?
          </p>

          {/* 🔹 PREMIUM LOTTIE ANIMATION */}
          <div className="flex justify-center mt-8">
            <div className="w-[500px] md:w-[500px]">
              <Lottie
                animationData={SuccessAnimation}
                loop
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= SUPPORT CATEGORIES ================= */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: "Order Issues",
            desc: "Track orders, delivery delays, cancellations.",
          },
          {
            title: "Returns & Refunds",
            desc: "Easy returns, refund status, replacement.",
          },
          { title: "Payments", desc: "UPI, cards, failed payments, invoices." },
          {
            title: "Account & Login",
            desc: "Password, profile, address, security.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 text-center shadow-sm border hover:shadow-md transition"
          >
            <h3 className="text-lg font-bold text-red-500 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* ================= EXECUTIVE + WHATSAPP ================= */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-gray-100 rounded-2xl p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold mb-4">
            Talk to our Customer Executive
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-6">
            Get instant support from our trained customer care executives. We’re
            here to resolve your issues quickly and transparently.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="tel:+919876543210"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-full shadow"
            >
              Call Executive
            </a>

            {/* 🔹 REAL WHATSAPP LIVE CHAT */}
            <a
              href="https://wa.me/919876543210?text=Hello%20Flipmart%20Support"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full shadow"
            >
              WhatsApp Live Chat
            </a>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Available:{" "}
            <span className="font-semibold">Mon–Sat, 9:00 AM – 9:00 PM</span>
          </p>
        </div>
      </div>

      {/* ================= CONTACT DETAILS ================= */}
      <div className="max-w-6xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm border text-center">
          <h3 className="text-xl font-bold text-red-500 mb-2">Email Support</h3>
          <p className="text-gray-600">support@flipmart.com</p>
          <p className="text-sm text-gray-500 mt-2">
            Get a reply within 24x7 hours
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border text-center">
          <h3 className="text-xl font-bold text-red-500 mb-2">Phone Support</h3>
          <p className="text-gray-600">+91 98765 43210</p>
          <p className="text-sm text-gray-500 mt-2">Mon–Sat, 9 AM – 9 PM</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border text-center">
          <h3 className="text-xl font-bold text-red-500 mb-2">
            Office Address
          </h3>
          <p className="text-gray-600">Flipmart HQ, Ropar, Punjab, India</p>
        </div>
      </div>

      {/* ================= MESSAGE FORM ================= */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white rounded-2xl p-10 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4">Send us a message</h2>
          <p className="text-gray-600 mb-6">
            Have a specific issue? Fill out the form and our support team will
            get back to you shortly.
          </p>

          {submitted ? (
            <p className="text-green-600 font-semibold">
              ✅ Your email app opened. Please send the message.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                required
                className="md:col-span-2 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              ></textarea>

              <button
                type="submit"
                className="md:col-span-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-full shadow"
              >
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ================= GOOGLE MAP ================= */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white rounded-2xl p-6 shadow-sm border">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Our Office Location
          </h2>

          <div className="w-full h-[350px] rounded-xl overflow-hidden">
            <iframe
              title="Flipmart Location"
              src="https://maps.google.com/maps?q=Ropar%20Punjab%20India&z=13&output=embed"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* ================= CUSTOMER PROMISE ================= */}
      <div className="bg-red-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-3">
            Customer First Promise
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            We treat every query seriously and aim to resolve your concern as
            quickly as possible. Your satisfaction is our top priority.
          </p>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="bg-gray-900 text-gray-300 text-center py-6">
        © {new Date().getFullYear()}{" "}
        <span className="text-red-500 font-bold">F</span>
        <span className="text-blue-500 font-bold">lipmart</span> — Built on
        Trust.
      </div>
    </div>
  );
};

export default Contact;
