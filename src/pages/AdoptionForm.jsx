import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPetById } from '../data/pets';
import { validateAdoptionForm } from '../utils/validation';
import SuccessModal from '../components/ui/SuccessModal';
import LazyImage from '../components/ui/LazyImage';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  reason: '',
};

export default function AdoptionForm() {
  const { petId } = useParams();
  const pet = petId ? getPetById(petId) : null;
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
    const validationErrors = validateAdoptionForm(form);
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
      <section className="gradient-hero py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="font-display text-4xl font-bold text-paw-brown dark:text-stone-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Adoption Application
          </motion.h1>
          <p className="text-stone-600 dark:text-stone-300 mt-2">
            Take the first step toward your new best friend
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="row g-5">
          {pet && (
            <div className="col-md-4">
              <div className="glass-card overflow-hidden sticky top-24">
                <LazyImage src={pet.image} alt={pet.name} className="h-48" />
                <div className="p-4">
                  <h3 className="font-display font-bold text-xl">{pet.name}</h3>
                  <p className="text-sm text-stone-500">{pet.breed}</p>
                  <p className="text-orange-500 font-bold mt-2">${pet.adoptionFee} fee</p>
                </div>
              </div>
            </div>
          )}

          <div className={pet ? 'col-md-8' : 'col-12'}>
            <motion.form
              onSubmit={handleSubmit}
              className="glass-card p-6 md:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              noValidate
            >
              {[
                { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
                { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 000-0000' },
              ].map((field) => (
                <div className="mb-4" key={field.name}>
                  <label htmlFor={field.name} className="form-label fw-semibold">
                    {field.label} *
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={`form-control form-control-lg rounded-xl ${
                      errors[field.name] ? 'is-invalid' : ''
                    }`}
                  />
                  {errors[field.name] && (
                    <div className="invalid-feedback d-block">{errors[field.name]}</div>
                  )}
                </div>
              ))}

              <div className="mb-4">
                <label htmlFor="address" className="form-label fw-semibold">
                  Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={2}
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Street, City, State, ZIP"
                  className={`form-control rounded-xl ${errors.address ? 'is-invalid' : ''}`}
                />
                {errors.address && (
                  <div className="invalid-feedback d-block">{errors.address}</div>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="reason" className="form-label fw-semibold">
                  Why do you want to adopt? *
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  rows={4}
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Tell us about your home, experience with pets, and why you want to adopt..."
                  className={`form-control rounded-xl ${errors.reason ? 'is-invalid' : ''}`}
                />
                {errors.reason && (
                  <div className="invalid-feedback d-block">{errors.reason}</div>
                )}
              </div>

              <button type="submit" className="btn-paw w-100 py-3">
                <i className="bi bi-send me-2" />
                Submit Application
              </button>

              <p className="text-center text-sm text-stone-500 mt-4">
                <Link to="/pets" className="text-orange-500 hover:underline">
                  ← Back to pets
                </Link>
              </p>
            </motion.form>
          </div>
        </div>
      </section>

      <SuccessModal
        show={showSuccess}
        title="Application Submitted!"
        message="Thank you for your interest in adoption. Our team will contact you within 48 hours."
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
}
