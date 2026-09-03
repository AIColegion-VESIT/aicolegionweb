// src/components/RegistrationForm.jsx
// Full registration form with validation, loading state, and confetti success

import { useState, useRef, useCallback } from 'react';
import { CheckCircle, Loader } from 'lucide-react';
import { validateRegistrationForm, hasErrors } from '../utils/validation';
import { events } from '../data/events';
import MagneticButton from './MagneticButton';

const BRANCHES = [
  'AI & Data Science',
  'Computer Engineering',
  'Information Technology',
  'EXTC',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electronics Engineering',
  'Other',
];

const YEARS = [
  { value: 'FE', label: 'FE — First Year' },
  { value: 'SE', label: 'SE — Second Year' },
  { value: 'TE', label: 'TE — Third Year' },
  { value: 'BE', label: 'BE — Final Year' },
];

const initialFormData = {
  fullName: '',
  email: '',
  collegeName: 'VESIT',
  yearOfStudy: '',
  branch: '',
  phone: '',
  eventSelection: '',
  teamName: '',
  teamMembers: '',
  requirements: '',
};

// Lightweight canvas confetti
const launchConfetti = () => {
  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;z-index:9999;pointer-events:none;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#00D4FF', '#FF6B35', '#22C55E', '#A78BFA', '#F59E0B', '#FFFFFF'];
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    vx: (Math.random() - 0.5) * 6,
    vy: Math.random() * 4 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 4,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 8,
    opacity: 1,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  let frame;
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08; // gravity
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.008;
      if (p.opacity > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });
    if (alive) {
      frame = requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  };
  animate();
  setTimeout(() => {
    cancelAnimationFrame(frame);
    canvas.remove();
  }, 5000);
};

const FormField = ({ label, required, error, children }) => (
  <div className="form-group">
    <label className="form-label">
      {label}
      {required && <span className="required">*</span>}
    </label>
    {children}
    {error && <span className="form-error" role="alert">{error}</span>}
  </div>
);

const RegistrationForm = ({ preselectedEvent = '' }) => {
  const [formData, setFormData] = useState({
    ...initialFormData,
    eventSelection: preselectedEvent,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef(null);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change if field was touched
    if (touched[name]) {
      const newErrors = validateRegistrationForm({ ...formData, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] || '' }));
    }
  }, [formData, touched]);

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const newErrors = validateRegistrationForm(formData);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] || '' }));
    },
    [formData]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      // Mark all as touched
      const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
      setTouched(allTouched);

      const validationErrors = validateRegistrationForm(formData);
      setErrors(validationErrors);
      if (hasErrors(validationErrors)) return;

      setIsSubmitting(true);

      // Simulate API call (replace with real endpoint)
      await new Promise((resolve) => setTimeout(resolve, 1800));

      setIsSubmitting(false);
      setIsSuccess(true);
      launchConfetti();

      // Scroll to top of form
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [formData]
  );

  const inputClass = (field) =>
    `form-input${errors[field] && touched[field] ? ' error' : ''}`;
  const selectClass = (field) =>
    `form-select${errors[field] && touched[field] ? ' error' : ''}`;

  if (isSuccess) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '64px 32px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          gap: '20px',
          animation: 'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <style>{`@keyframes scaleIn { from { opacity:0; transform:scale(0.9); } to { opacity:1; transform:scale(1); } }`}</style>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CheckCircle size={36} color="#22C55E" />
        </div>
        <div>
          <h2
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              marginBottom: '12px',
            }}
          >
            Registration Successful!
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: 1.6 }}>
            You&apos;re registered! Check your email for confirmation details. We&apos;ll see you at the event.
          </p>
        </div>
        <button
          onClick={() => {
            setIsSuccess(false);
            setFormData(initialFormData);
            setTouched({});
            setErrors({});
          }}
          className="btn btn-secondary"
          style={{ marginTop: '8px' }}
        >
          Register for Another Event
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Event registration form"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      {/* Row: Full Name + Email */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
        }}
      >
        <FormField label="Full Name" required error={touched.fullName && errors.fullName}>
          <input
            id="fullName"
            type="text"
            name="fullName"
            className={inputClass('fullName')}
            placeholder="Aryan Mehta"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            aria-required="true"
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
        </FormField>

        <FormField label="Email Address" required error={touched.email && errors.email}>
          <input
            id="email"
            type="email"
            name="email"
            className={inputClass('email')}
            placeholder="aryan@vesit.ves.ac.in"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            aria-required="true"
          />
        </FormField>
      </div>

      {/* Row: College + Phone */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
        }}
      >
        <FormField label="College / Institution" required error={touched.collegeName && errors.collegeName}>
          <input
            id="collegeName"
            type="text"
            name="collegeName"
            className={inputClass('collegeName')}
            placeholder="VESIT"
            value={formData.collegeName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        <FormField label="Phone Number" required error={touched.phone && errors.phone}>
          <input
            id="phone"
            type="tel"
            name="phone"
            className={inputClass('phone')}
            placeholder="9876543210"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="tel"
            maxLength={13}
            aria-required="true"
          />
        </FormField>
      </div>

      {/* Row: Year + Branch */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
        }}
      >
        <FormField label="Year of Study" required error={touched.yearOfStudy && errors.yearOfStudy}>
          <select
            id="yearOfStudy"
            name="yearOfStudy"
            className={selectClass('yearOfStudy')}
            value={formData.yearOfStudy}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
          >
            <option value="">Select year...</option>
            {YEARS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Branch" required error={touched.branch && errors.branch}>
          <select
            id="branch"
            name="branch"
            className={selectClass('branch')}
            value={formData.branch}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
          >
            <option value="">Select branch...</option>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </FormField>
      </div>

      {/* Event Selection */}
      <FormField label="Event" required error={touched.eventSelection && errors.eventSelection}>
        <select
          id="eventSelection"
          name="eventSelection"
          className={selectClass('eventSelection')}
          value={formData.eventSelection}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required="true"
        >
          <option value="">Select an event...</option>
          {events.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name} — {e.displayDate}
            </option>
          ))}
        </select>
      </FormField>

      {/* Team Fields */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
        }}
      >
        <FormField label="Team Name (optional)" error={touched.teamName && errors.teamName}>
          <input
            id="teamName"
            type="text"
            name="teamName"
            className={inputClass('teamName')}
            placeholder="Team Nexus"
            value={formData.teamName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        <FormField label="Number of Team Members (optional)" error={touched.teamMembers && errors.teamMembers}>
          <input
            id="teamMembers"
            type="number"
            name="teamMembers"
            className={inputClass('teamMembers')}
            placeholder="e.g. 3"
            min={1}
            max={10}
            value={formData.teamMembers}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>
      </div>

      {/* Special Requirements */}
      <FormField label="Dietary Restrictions / Special Requirements (optional)">
        <textarea
          id="requirements"
          name="requirements"
          className="form-textarea"
          placeholder="Any dietary needs, accessibility requirements, or notes for the organizers..."
          value={formData.requirements}
          onChange={handleChange}
          rows={3}
        />
      </FormField>

      {/* Submit Button */}
      <div style={{ marginTop: '8px' }}>
        <MagneticButton
          as="button"
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{
            width: '100%',
            fontSize: '1rem',
            padding: '15px 32px',
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
          }}
        >
          {isSubmitting ? (
            <>
              <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
              Submitting...
            </>
          ) : (
            'Complete Registration'
          )}
        </MagneticButton>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
          Fields marked with <span style={{ color: 'var(--error)' }}>*</span> are required
        </p>
      </div>
    </form>
  );
};

export default RegistrationForm;
