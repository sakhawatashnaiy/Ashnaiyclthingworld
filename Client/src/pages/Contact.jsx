import { useState } from 'react'
import { motion } from 'framer-motion'
import MotionPage from '../components/MotionPage.jsx'
import { useSendContactMessageMutation } from '../app/api/apiSlice.js'

const Contact = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 },
  }

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const [sendContactMessage, { isLoading }] = useSendContactMessageMutation()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error')
      setError('Please fill in your name, email, and message.')
      return
    }

    setStatus('sending')

    try {
      await sendContactMessage({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      }).unwrap()

      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus('error')
      setError(err?.data?.message || 'Failed to send message. Please try again.')
    }
  }

  return (
    <MotionPage>
      <div className="space-y-14 py-10 sm:space-y-20 sm:py-14">
        <motion.section
          className="container-app"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="glass-strong mx-auto max-w-5xl p-8 text-center sm:p-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-3 text-sm text-white sm:text-base">
              We’d love to hear from you.
            </p>
          </div>
        </motion.section>

        <motion.section
          className="container-app"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="grid gap-4 md:grid-cols-2">
          <div className="glass p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Get in Touch</h2>
            <form className="mt-4 space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="text-xs text-white/70" htmlFor="name">
                  Name
                </label>
                <input
                  className="input mt-1"
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-white/70" htmlFor="email">
                  Email
                </label>
                <input
                  className="input mt-1"
                  id="email"
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-white/70" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="input mt-1 min-h-32"
                  id="message"
                  rows="5"
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              {error ? <p className="text-sm text-red-200">{error}</p> : null}
              {status === 'sent' ? (
                <p className="text-sm text-emerald-200">Message sent. We’ll get back to you soon.</p>
              ) : null}

              <button
                className={`btn-primary ${isLoading ? 'opacity-60' : ''}`}
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="glass p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Our Location</h2>
            <p className="mt-2 text-sm text-white">Gulshan iqbal block 4/A abul hassan asfahani road</p>

            <div className="mt-6">
              <h2 className="text-lg font-semibold">Contact Info</h2>
              <div className="mt-2 space-y-1 text-sm text-white">
                <p>Email: sakhawatashnaiy09@gmail.com</p>
                <p>Phone:+923440013542</p>
              </div>
            </div>
          </div>
          </div>
        </motion.section>
		</div>
	</MotionPage>
	)
};

export default Contact
