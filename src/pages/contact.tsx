import { useState } from "react";
import { CgLock } from "react-icons/cg";
import { BsMailbox } from "react-icons/bs";
import { BiMapPin, BiPhone, BiCheckCircle, BiSend } from "react-icons/bi";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.subject ||
      !formData.message
    ) {
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&h=400&fit=crop"
          alt="Contact us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex justify-center items-center bg-black/10 backdrop-blur-md">
          <div className="px-4 text-white text-center">
            <h1 className="mb-4 font-bold text-5xl">Get In Touch</h1>
            <p className="text-xl">
              We're here to help with your hardware needs
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 py-16 max-w-7xl">
        <div className="gap-12 grid md:grid-cols-2">
          {/* Contact Information */}
          <div>
            <h2 className="mb-8 font-bold text-gray-900 text-3xl">
              Contact Information
            </h2>

            <div className="space-y-6 mb-12">
              <div className="flex items-start space-x-4">
                <div className="flex justify-center items-center bg-orange-500 rounded-full w-12 h-12 shrink-0">
                  <BiMapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-gray-900 text-lg">
                    Address
                  </h3>
                  <p className="text-gray-700">
                    123 Industrial Park Road
                    <br />
                    Bulawayo, Zimbabwe
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex justify-center items-center bg-orange-500 rounded-full w-12 h-12 shrink-0">
                  <BiPhone className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-gray-900 text-lg">
                    Phone
                  </h3>
                  <p className="text-gray-700">+263 123 456 789</p>
                  <p className="text-gray-700">+263 987 654 321</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex justify-center items-center bg-orange-500 rounded-full w-12 h-12 shrink-0">
                  <BsMailbox className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-gray-900 text-lg">
                    Email
                  </h3>
                  <p className="text-gray-700">info@zero4projects.com</p>
                  <p className="text-gray-700">sales@zero4projects.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex justify-center items-center bg-orange-500 rounded-full w-12 h-12 shrink-0">
                  <CgLock className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-gray-900 text-lg">
                    Business Hours
                  </h3>
                  <p className="text-gray-700">
                    Monday - Friday: 8:00 AM - 6:00 PM
                  </p>
                  <p className="text-gray-700">Saturday: 8:00 AM - 4:00 PM</p>
                  <p className="text-gray-700">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="shadow-lg rounded-lg h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop"
                alt="Map location"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="mb-8 font-bold text-gray-900 text-3xl">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="bg-green-50 p-8 border border-green-200 rounded-lg text-center">
                <BiCheckCircle
                  className="mx-auto mb-4 text-green-500"
                  size={48}
                />
                <h3 className="mb-2 font-bold text-gray-900 text-xl">
                  Thank You!
                </h3>
                <p className="text-gray-700">
                  Your message has been sent successfully. We'll get back to you
                  soon.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2 font-medium text-gray-700 text-sm"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 focus:border-transparent rounded-lg outline-none focus:ring-2 focus:ring-orange-500 w-full"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 font-medium text-gray-700 text-sm"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 focus:border-transparent rounded-lg outline-none focus:ring-2 focus:ring-orange-500 w-full"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block mb-2 font-medium text-gray-700 text-sm"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 focus:border-transparent rounded-lg outline-none focus:ring-2 focus:ring-orange-500 w-full"
                    placeholder="+263 123 456 789"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block mb-2 font-medium text-gray-700 text-sm"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 focus:border-transparent rounded-lg outline-none focus:ring-2 focus:ring-orange-500 w-full"
                    placeholder="Product inquiry"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 font-medium text-gray-700 text-sm"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 focus:border-transparent rounded-lg focus:ring-2 focus:ring-orange-500 w-full resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="flex justify-center items-center space-x-2 bg-orange-500 hover:bg-orange-600 px-6 py-4 rounded-lg w-full font-bold text-white transition-colors duration-200"
                >
                  <BiSend size={20} />
                  <span>Send Message</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
