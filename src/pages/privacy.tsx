import { BiLock } from "react-icons/bi";

function PrivacyPolicyPage() {
  return (
    <div className="mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center space-x-3 mb-8">
        <BiLock className="text-orange-500" size={40} />
        <h1 className="font-bold text-gray-900 text-4xl">Privacy Policy</h1>
      </div>

      <p className="mb-8 text-gray-600 text-sm">
        Last updated: January 20, 2026
      </p>

      <div className="max-w-none prose">
        <p className="mb-6 text-gray-700 text-lg">
          At Zero4, we are committed to protecting your privacy and ensuring the
          security of your personal information. This Privacy Policy explains
          how we collect, use, and safeguard your data.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Information We Collect
        </h2>
        <p className="mb-4 text-gray-700">
          We collect information that you provide directly to us, including:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Name, email address, phone number, and shipping address</li>
          <li>
            Payment information (processed securely through our payment
            providers)
          </li>
          <li>Order history and preferences</li>
          <li>Communications with our customer service team</li>
          <li>Account information if you create an account with us</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Automatically Collected Information
        </h2>
        <p className="mb-4 text-gray-700">
          When you visit our website, we automatically collect certain
          information, including:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>IP address and browser type</li>
          <li>Device information and operating system</li>
          <li>Pages visited and time spent on our site</li>
          <li>Referring website and search terms used</li>
          <li>Cookies and similar tracking technologies</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          How We Use Your Information
        </h2>
        <p className="mb-4 text-gray-700">
          We use the information we collect to:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Process and fulfill your orders</li>
          <li>Communicate with you about your orders and account</li>
          <li>Provide customer support and respond to inquiries</li>
          <li>
            Send promotional emails and special offers (with your consent)
          </li>
          <li>Improve our website, products, and services</li>
          <li>Detect and prevent fraud and security issues</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Information Sharing
        </h2>
        <p className="mb-6 text-gray-700">
          We do not sell, trade, or rent your personal information to third
          parties. We may share your information with trusted service providers
          who assist us in operating our website, processing payments, and
          delivering orders, provided they agree to keep this information
          confidential.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Cookies and Tracking Technologies
        </h2>
        <p className="mb-6 text-gray-700">
          We use cookies to enhance your browsing experience, analyze site
          traffic, and personalize content. You can control cookie preferences
          through your browser settings, though disabling cookies may affect
          website functionality.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Data Security
        </h2>
        <p className="mb-6 text-gray-700">
          We implement industry-standard security measures to protect your
          personal information from unauthorized access, alteration, disclosure,
          or destruction. However, no method of transmission over the internet
          is 100% secure, and we cannot guarantee absolute security.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Your Rights
        </h2>
        <p className="mb-4 text-gray-700">You have the right to:</p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Access and update your personal information</li>
          <li>Request deletion of your data</li>
          <li>Opt-out of marketing communications</li>
          <li>Object to certain data processing activities</li>
          <li>Request a copy of your data</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Children's Privacy
        </h2>
        <p className="mb-6 text-gray-700">
          Our website is not intended for children under 18 years of age. We do
          not knowingly collect personal information from children. If you
          believe we have collected information from a child, please contact us
          immediately.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Changes to Privacy Policy
        </h2>
        <p className="mb-6 text-gray-700">
          We may update this Privacy Policy from time to time. We will notify
          you of any changes by posting the new policy on this page with an
          updated date.
        </p>

        <div className="bg-gray-100 mt-8 p-6 rounded-lg">
          <h3 className="mb-3 font-bold text-gray-900 text-xl">Contact Us</h3>
          <p className="text-gray-700">
            If you have questions about this Privacy Policy, please contact us
            at privacy@zero4.co.zw or call +263 123 456 789.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicyPage;
