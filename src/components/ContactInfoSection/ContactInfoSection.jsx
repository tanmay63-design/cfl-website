import { useState } from 'react'
import addressIcon from '../../assets/Address icon.webp'
import callIcon from '../../assets/Call Icon.webp'
import mailIcon from '../../assets/mail icon.webp'
import formIcon from '../../assets/Form icon.webp'
import hiringIcon from '../../assets/hiring icon.webp'
import office from '../../assets/office.webp'
import Reveal from '../Reveal/Reveal.jsx'
import './ContactInfoSection.css'

/* Material "arrow_outward" (↗). Points top-right; rotates to → on hover. */
function ArrowOutward({ className }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

function ContactInfoSection() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')

    const data = new FormData(event.target)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '5f8b6262-910b-4ff6-9f3b-5b751d6193e2',
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          subject: `Enquiry from ${data.get('name')} — City Future Lab`,
        }),
      })

      if (res.ok) {
        setStatus('success')
        event.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact">
      {/* ---- Address + Map ---- */}
      <div className="contact__addressBlock">
        <div className="contact__addressRow">
          <div className="contact__addressCol">
            <img className="contact__icon" src={addressIcon} alt="" />
            <h2 className="contact__title">Address</h2>
            <p className="contact__body">
              City Future Lab (CFL), Department of Architecture and Regional
              Planning,
              <br />
              Indian Institute of Technology, Kharagpur,
              <br />
              West Bengal, India - 721302
            </p>
          </div>

          <Reveal
            as="div"
            className="contact__officeImg"
            style={{ backgroundImage: `url(${office})` }}
            role="img"
            aria-label="City Future Lab office"
          />
        </div>

        <div className="contact__map">
          <iframe
            title="City Future Lab location map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.9440521432775!2d87.30821147529305!3d22.317955579673875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d4404a3f36ee9%3A0x7379c16ec8e3a384!2sDepartment%20of%20Architecture%20and%20Regional%20Planning!5e0!3m2!1sen!2sin!4v1782984253047!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>

      {/* ---- Call + Mail ---- */}
      <div className="contact__contactRow">
        <div className="contact__card contact__card--call">
          <img className="contact__icon" src={callIcon} alt="" />
          <h2 className="contact__title">Call</h2>
          <p className="contact__body">
            +91-3222-283202
            <br />
            +91-9433944708
          </p>
        </div>

        <div className="contact__card contact__card--mail">
          <img className="contact__icon" src={mailIcon} alt="" />
          <h2 className="contact__title">Mail</h2>
          <p className="contact__body">
            ar.research2019debapratim@gmail.com
            <br />
            debapratim@arp.iitkgp.ac.in
          </p>
        </div>
      </div>

      {/* ---- Form (design-only) ---- */}
      <div className="contact__formBlock">
        <div className="contact__intro">
          <img className="contact__icon" src={formIcon} alt="" />
          <h2 className="contact__title">Enquiry</h2>
          <p className="contact__body">
            Fill the form below for any type of inquiry and we will get back to
            you as early as possible!
          </p>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__fields">
            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-name">
                Name<span className="contact__req">*</span>
              </label>
              <input
                className="contact__input"
                id="cf-name"
                name="name"
                type="text"
                required
                placeholder="Type your full name here"
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-email">
                Email<span className="contact__req">*</span>
              </label>
              <input
                className="contact__input"
                id="cf-email"
                name="email"
                type="email"
                required
                placeholder="Type your email address here"
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-message">
                Your Message<span className="contact__req">*</span>
              </label>
              <textarea
                className="contact__textarea"
                id="cf-message"
                name="message"
                required
                placeholder="Enter your message here"
              />
            </div>
          </div>

          <button
            type="submit"
            className="contact__sendBtn"
            disabled={status === 'sending'}
          >
            <span>{status === 'sending' ? 'Sending…' : 'Send'}</span>
            {status !== 'sending' && <ArrowOutward className="contact__sendArrow" />}
          </button>

          {status === 'success' && (
            <p className="contact__feedback contact__feedback--success">
              Message sent! We'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="contact__feedback contact__feedback--error">
              Something went wrong. Please try again or email us directly.
            </p>
          )}
        </form>
      </div>

      {/* ---- Hiring ---- */}
      <div className="contact__hiringBlock">
        <div className="contact__hiringContent">
          <img className="contact__icon" src={hiringIcon} alt="" />
          <h2 className="contact__title">We Are Hiring!</h2>
          <p className="contact__body">
            At City Future Lab, we believe that great ideas come from people who
            care deeply about urban mobility, technology, and impact. If you're
            passionate about building smarter cities, solving real-world
            problems, and enjoy working in a dynamic, purpose-driven
            environment; we'd love to meet you.
          </p>
          <p className="contact__body">
            Please send your resume at :{' '}
            <a
              className="contact__resumeEmail"
              href="mailto:apply.cityfuturelab@gmail.com"
            >
              apply.cityfuturelab@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ContactInfoSection
