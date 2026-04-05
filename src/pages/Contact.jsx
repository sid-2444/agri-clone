import { useState } from "react"

function Contact() {

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="container">

      <div className="two-col">

        <div>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-text">
            Have questions about our products or need technical guidance?
            Our team is here to help you grow better.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="text" placeholder="Phone Number" required />
            <textarea placeholder="Your Message" required />

            <button type="submit">Send Message</button>
          </form>

          {submitted && <p style={{color:"green"}}>Thank you! We'll contact you shortly.</p>}
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399"
            alt="contact farming"
            className="section-image"
          />
        </div>

      </div>

    </div>
  )
}

export default Contact