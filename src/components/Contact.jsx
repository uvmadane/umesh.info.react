import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Auto close success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Have an opening, a project idea, or just want to connect? Drop a message!</p>
        </div>

        <div className="grid-cols-2 contact-layout">
          {/* Contact Info Sidebar */}
          <div className="contact-info-panel">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="text-secondary mb-8">
              Feel free to reach out via email, phone, or LinkedIn. I am based in Pune, India, and open to hybrid, remote, or physical setups.
            </p>

            <div className="contact-channels">
              <a href="mailto:uvmadane03@gmail.com" className="channel-card glass-card">
                <div className="channel-icon text-purple">
                  <Mail size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Email Me</span>
                  <span className="channel-value">uvmadane03@gmail.com</span>
                </div>
              </a>

              <a href="tel:+917559274573" className="channel-card glass-card">
                <div className="channel-icon text-cyan">
                  <Phone size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Call / WhatsApp</span>
                  <span className="channel-value">+91-7559274573</span>
                </div>
              </a>

              <div className="channel-card glass-card">
                <div className="channel-icon text-pink">
                  <MapPin size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Location</span>
                  <span className="channel-value">Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="contact-form-panel glass-card">
            {submitStatus === 'success' ? (
              <div className="submit-success-state flex-center flex-col text-center">
                <CheckCircle2 size={64} className="text-emerald animate-bounce" />
                <h3 className="text-2xl font-bold mt-4">Message Sent!</h3>
                <p className="text-secondary mt-2 max-w-sm">
                  Thank you for reaching out, Umesh. I will review your inquiry and respond to your email as soon as possible.
                </p>
                <button
                  className="btn btn-secondary mt-6"
                  onClick={() => setSubmitStatus(null)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'error-border' : ''}`}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <span className="form-error-msg">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'error-border' : ''}`}
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="form-error-msg">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className={`form-input ${errors.message ? 'error-border' : ''}`}
                    placeholder="Hi Umesh, I'd love to chat about an opportunity..."
                    disabled={isSubmitting}
                  ></textarea>
                  {errors.message && (
                    <span className="form-error-msg">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full flex-center btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="submit-spinner"></div>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
