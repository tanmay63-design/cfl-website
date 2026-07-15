import Header from '../components/Header/Header.jsx'
import ContactInfoSection from '../components/ContactInfoSection/ContactInfoSection.jsx'
import FooterSection from '../components/FooterSection/FooterSection.jsx'
import './ContactUs.css'

/**
 * Contact Us page — heading block followed by the contact info
 * (address + map, call/mail, form, hiring). Everything stacks in normal
 * document flow inside the page background (#F8F5EF); the footer follows
 * naturally.
 */
function ContactUs() {
  return (
    <div className="page">
      <Header />
      <main className="contactPage">
        <div className="contactPage__inner container">
          <header className="contactPage__title-block">
            <h1 className="contactPage__title">Contact Us</h1>
            <p className="contactPage__subtitle">
              Connect with our team to explore research collaborations,
              projects, partnerships, and academic opportunities.
            </p>
          </header>

          <ContactInfoSection />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}

export default ContactUs
