import React, { useEffect, useState } from 'react';
import { Check, ArrowLeft } from 'lucide-react';
import config from '../config/conferenceConfig.json';

export default function RegisterPage({ queryParams, onNavigate }) {
  const paramCommittee = queryParams.get('committee') || '';
  const paramCountry = queryParams.get('country') || '';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    institution: '',
    experience: 'First-time delegate',
    committee: paramCommittee || 'DISEC',
    country: paramCountry || '',
    backupCountry: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (paramCommittee || paramCountry) {
      setForm((prev) => ({
        ...prev,
        committee: paramCommittee || prev.committee,
        country: paramCountry || prev.country
      }));
    }
  }, [paramCommittee, paramCountry]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="plate-label">
            Delegate Intake &middot;{' '}
            <span className="plate-label__num">No. 01</span>
          </span>
          <h1 className="page-header__title">Register</h1>
          <p className="page-header__subtitle">
            Submit your committee and country preferences directly. Final allocations, invoice
            details, and confirmed dates are sent manually by the Secretariat—no automated
            waitlists or instant payment walls.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {submitted ? (
            <div className="confirmation-sheet">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--status-available-ink)', marginBottom: '0.75rem' }}>
                <Check size={18} />
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Interest recorded locally (demo preview)
                </span>
              </div>
              <h2 className="section-title" style={{ marginBottom: '0.65rem' }}>
                Thank you, {form.fullName || 'delegate'}.
              </h2>
              <p className="section-intro" style={{ marginBottom: '1.5rem' }}>
                This preview site does not send email or store personal data on a server. In a live
                deployment, the Secretariat would review your request for{' '}
                <strong>{form.committee}</strong>
                {form.country ? (
                  <>
                    {' '}
                    ({form.country})
                  </>
                ) : null}{' '}
                and reply to <strong>{form.email || 'your email address'}</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      fullName: '',
                      email: '',
                      institution: '',
                      experience: 'First-time delegate',
                      committee: 'DISEC',
                      country: '',
                      backupCountry: '',
                      notes: ''
                    });
                  }}
                >
                  Submit another preference
                </button>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => onNavigate('/prep-hub?tab=matrix')}
                >
                  <ArrowLeft size={14} />
                  Return to Matrix
                </button>
              </div>
            </div>
          ) : (
            <div className="register-layout">
              <form className="form-sheet" onSubmit={handleSubmit} id="registration-form">
                {(paramCommittee || paramCountry) && (
                  <div className="prefill-banner" id="register-prefill-banner">
                    <span>
                      Carried over from Country Matrix:{' '}
                      <strong>
                        {paramCommittee || form.committee}
                        {paramCountry ? ` — ${paramCountry}` : ''}
                      </strong>
                    </span>
                    <button
                      type="button"
                      className="text-link"
                      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                      onClick={() => onNavigate('/prep-hub?tab=matrix')}
                    >
                      Change seat
                    </button>
                  </div>
                )}

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="reg-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      className="form-input"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="e.g., Clara Meyer"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="reg-email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      className="form-input"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="name@institution.edu"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="reg-institution" className="form-label">
                      School / University
                    </label>
                    <input
                      id="reg-institution"
                      type="text"
                      className="form-input"
                      value={form.institution}
                      onChange={handleChange('institution')}
                      placeholder="Optional"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="reg-experience" className="form-label">
                      Prior MUN Experience
                    </label>
                    <select
                      id="reg-experience"
                      className="form-select"
                      value={form.experience}
                      onChange={handleChange('experience')}
                    >
                      <option value="First-time delegate">First-time delegate</option>
                      <option value="1–2 conferences">1–2 conferences</option>
                      <option value="3+ conferences">3+ conferences</option>
                      <option value="Press / Editorial background">Press / Editorial background</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="reg-committee" className="form-label">
                      First-Choice Committee *
                    </label>
                    <select
                      id="reg-committee"
                      required
                      className="form-select"
                      value={form.committee}
                      onChange={handleChange('committee')}
                    >
                      {config.committees.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.shortName} — {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="reg-country" className="form-label">
                      Preferred Country / Portfolio
                    </label>
                    <input
                      id="reg-country"
                      type="text"
                      className="form-input"
                      value={form.country}
                      onChange={handleChange('country')}
                      placeholder="Check the Country Matrix for open seats"
                    />
                    <span className="form-hint">
                      Not sure what is open?{' '}
                      <a
                        href="/prep-hub?tab=matrix"
                        style={{ color: 'var(--burgundy)', textDecoration: 'underline' }}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/prep-hub?tab=matrix');
                        }}
                      >
                        Browse the matrix
                      </a>
                      .
                    </span>
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="reg-backup" className="form-label">
                      Second-Choice Country / Portfolio
                    </label>
                    <input
                      id="reg-backup"
                      type="text"
                      className="form-input"
                      value={form.backupCountry}
                      onChange={handleChange('backupCountry')}
                      placeholder="Optional fallback portfolio"
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="reg-notes" className="form-label">
                      Notes for the Secretariat
                    </label>
                    <textarea
                      id="reg-notes"
                      rows={4}
                      className="form-textarea"
                      value={form.notes}
                      onChange={handleChange('notes')}
                      placeholder="Accessibility needs, scheduling questions, or why this portfolio interests you."
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--rule)' }}>
                  <span className="form-hint">
                    Dates &amp; venue: {config.site.dates}
                  </span>
                  <button type="submit" className="btn btn--primary" id="register-submit-btn">
                    Submit Registration Request
                  </button>
                </div>
              </form>

              <aside className="aside-note">
                <h2 className="aside-note__title">Provisional Schedule</h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  Final session timings and room allocations will be posted here once confirmed by
                  the Secretariat.
                </p>
                <ul className="schedule-list">
                  {config.schedule.map((slot) => (
                    <li key={slot.day}>
                      <span className="schedule-list__day">{slot.day}</span>
                      <span className="schedule-list__date">{slot.date}</span>
                      <span className="schedule-list__item">{slot.item}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ paddingTop: '0.65rem', borderTop: '1px solid var(--rule)', fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Questions? Write to{' '}
                  <a
                    href={`mailto:${config.site.secretariatEmail}`}
                    style={{ color: 'var(--burgundy)', textDecoration: 'underline' }}
                  >
                    {config.site.secretariatEmail}
                  </a>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
