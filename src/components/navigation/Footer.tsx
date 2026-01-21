import Image from "next/image";
import React from "react";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";

const Footer = () => {
  return (
    <footer className="bg-card mt-12 border-gray-300 border-t">
      <div className="mx-auto px-4 py-12 container">
        <div className="gap-8 grid grid-cols-1 md:grid-cols-3 mb-8">
          <div>
            <h3 className="mb-4 font-bold text-primary text-sm uppercase">
              About Us
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              We are <span className="font-semibold">Zero4 Projects</span>, a
              solutions-driven company providing{" "}
              <span className="font-semibold">
                construction services, project management, and technical
                solutions
              </span>{" "}
              to both businesses and individuals. Our work spans a wide range of
              projects, delivered with a strong focus on quality, reliability,
              and efficiency. We are committed to timely delivery, transparent
              processes, and maintaining high standards across all engagements,
              ensuring our clients receive dependable results they can trust.
            </p>
          </div>

          {/* Footer Menu Section */}
          <div>
            <h3 className="mb-4 font-bold text-primary text-sm uppercase">
              Footer Menu
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>
                <a
                  href="/search"
                  className="hover:text-primary transition-colors"
                >
                  Search
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/returns"
                  className="hover:text-primary transition-colors"
                >
                  Returns
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="hover:text-primary transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/refunds"
                  className="hover:text-primary transition-colors"
                >
                  Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service"
                  className="hover:text-primary transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-primary text-sm uppercase">
              Contact
            </h3>
            <div className="space-y-2 text-gray-700 text-sm">
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:sales@zero4projects.com"
                  className="text-blue-600 hover:underline"
                >
                  sales@zero4projects.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Tel.</span> 01626 817899
                (Mon-Fri 9am to 5pm)
              </p>
            </div>
          </div>
        </div>

        {/* Social Media & Payment Methods */}
        <div className="pt-8 border-gray-300 border-t">
          <div className="flex md:flex-row flex-col justify-between items-center gap-6">
            {/* Copyright */}
            <div className="flex flex-col space-y-2 text-gray-600 text-xs">
              <Image
                src={"/logo/logo.svg"}
                alt="image"
                width={0}
                height={0}
                sizes="100vw"
                className="w-20 h-fit"
              />
              <span>
                &copy; {new Date().getFullYear()} Zero4 Projects. All rights
                reserved.
              </span>
            </div>

            {/* Social Media */}
            <div className="flex flex-col items-center gap-4">
              <span className="font-semibold text-gray-600 text-sm">
                Follow Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center bg-gray-300 hover:bg-gray-400 rounded-full w-10 h-10 transition-colors"
                  aria-label="Facebook"
                >
                  <FaFacebook size={20} className="text-gray-600" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center bg-gray-300 hover:bg-gray-400 rounded-full w-10 h-10 transition-colors"
                  aria-label="Instagram"
                >
                  <BsInstagram size={20} className="text-gray-600" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center bg-gray-300 hover:bg-gray-400 rounded-full w-10 h-10 transition-colors"
                  aria-label="YouTube"
                >
                  <BsYoutube size={20} className="text-gray-600" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center bg-gray-300 hover:bg-gray-400 rounded-full w-10 h-10 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LiaLinkedin size={20} className="text-gray-600" />
                </a>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="flex flex-col items-center gap-3">
              <span className="font-semibold text-gray-600 text-sm">
                We Accept
              </span>
              <div className="flex flex-wrap justify-center items-center gap-2">
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg"
                    alt="American Express"
                    className="h-6"
                  />
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/b/b5/ApplePay_logo.svg"
                    alt="Apple Pay"
                    className="h-6"
                  />
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg"
                    alt="Visa"
                    className="h-6"
                  />
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                    alt="Mastercard"
                    className="h-6"
                  />
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg"
                    alt="Google Pay"
                    className="h-6"
                  />
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <span className="px-2 font-bold text-primary text-sm">
                    Shop Pay
                  </span>
                </div>
                <div className="bg-white px-2 py-1 border border-gray-300 rounded">
                  <span className="px-2 font-bold text-blue-500 text-sm">
                    Union Pay
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Company Info */}
        <div className="space-y-1 mt-8 pt-6 border-gray-300 border-t text-gray-600 text-xs text-center">
          <p>
            We Supply Group Ltd. 1 Brunel Road, Brunel Industrial Estate, Newton
            Abbot, TQ12 4PB | Company Reg. 14536376 | VAT No. 430856791 | E&OE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
