import { useState } from 'react';
import { motion } from 'framer-motion';
import { validateContactForm } from '../utils/validation';
import SuccessModal from '../components/ui/SuccessModal';
import { SOCIAL_LINKS } from '../utils/constants';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setShowSuccess(true);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <div className="page-wrapper">
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold text-paw-brown dark:text-stone-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Contact Us
          </motion.h1>
          <p className="text-stone-600 dark:text-stone-300 mt-3">
            We&apos;d love to hear from you. Reach out anytime!
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="glass-card p-6 h-100">
              <h2 className="font-display text-2xl font-bold text-paw-brown dark:text-orange-100 mb-4">
                Get in Touch
              </h2>
              <div className="space-y-4">
                {[
                  { icon: 'bi-geo-alt', text: '123 Paw Street, San Francisco, CA 94102' },
                  { icon: 'bi-envelope', text: 'hello@pawfinder.org' },
                  { icon: 'bi-telephone', text: '+1 (800) PAW-FIND' },
                  { icon: 'bi-clock', text: 'Mon–Sat: 9AM – 6PM' },
                ].map((item) => (
                  <div key={item.icon} className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-stone-700 flex items-center justify-center text-orange-500">
                      <i className={`bi ${item.icon}`} />
                    </span>
                    <span className="text-stone-600 dark:text-stone-300">{item.text}</span>
                  </div>
                ))}
              </div>

              <h3 className="font-semibold mt-8 mb-3">Follow Us</h3>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full gradient-orange flex items-center justify-center text-white hover:scale-110 transition-transform"
                    aria-label={social.label}
                  >
                    <i className={`bi ${social.icon}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <motion.form
              onSubmit={handleSubmit}
              className="glass-card p-6 md:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              noValidate
            >
              <div className="row g-3">
                {[
                  { name: 'name', label: 'Name', type: 'text', col: 'col-md-6' },
                  { name: 'email', label: 'Email', type: 'email', col: 'col-md-6' },
                ].map((field) => (
                  <div className={field.col} key={field.name}>
                    <label htmlFor={field.name} className="form-label fw-semibold">
                      {field.label} *
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={handleChange}
                      className={`form-control rounded-xl ${errors[field.name] ? 'is-invalid' : ''}`}
                    />
                    {errors[field.name] && (
                      <div className="invalid-feedback d-block">{errors[field.name]}</div>
                    )}
                  </div>
                ))}
                <div className="col-12">
                  <label htmlFor="subject" className="form-label fw-semibold">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`form-control rounded-xl ${errors.subject ? 'is-invalid' : ''}`}
                  />
                  {errors.subject && (
                    <div className="invalid-feedback d-block">{errors.subject}</div>
                  )}
                </div>
                <div className="col-12">
                  <label htmlFor="message" className="form-label fw-semibold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`form-control rounded-xl ${errors.message ? 'is-invalid' : ''}`}
                  />
                  {errors.message && (
                    <div className="invalid-feedback d-block">{errors.message}</div>
                  )}
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-paw w-100 py-3">
                    Send Message
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        </div>

        {/* Google Maps embed */}
        <motion.div
          className="mt-10 glass-card overflow-hidden rounded-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <iframe
            title="PawFinder Shelter Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.097798758882!2d-122.41941548468145!3d37.774929279759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </section>

      <SuccessModal
        show={showSuccess}
        title="Message Sent!"
        message="We've received your message and will get back to you within 24 hours."
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
}
