import { motion } from "framer-motion";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        createdAt: new Date()
      });

      alert("Message Sent Successfully ✅");

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          className="text-4xl font-bold mb-12 text-center text-cyan-400"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Contact Me
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <motion.input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full border border-slate-700 bg-slate-800 text-slate-100 p-3 rounded focus:ring-2 focus:ring-cyan-400 transition"
          />

          <motion.input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full border border-slate-700 bg-slate-800 text-slate-100 p-3 rounded focus:ring-2 focus:ring-cyan-400 transition"
          />

          <motion.textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="5"
            required
            className="w-full border border-slate-700 bg-slate-800 text-slate-100 p-3 rounded focus:ring-2 focus:ring-cyan-400 transition"
          />

          <motion.button
            type="submit"
            disabled={loading}
            className="bg-cyan-400 text-slate-900 px-6 py-3 rounded font-semibold hover:bg-cyan-500 transition shadow-lg hover:shadow-cyan-400/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>

        </motion.form>
      </div>
    </section>
  );
}
