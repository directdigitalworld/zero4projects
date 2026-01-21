import { BiShield } from "react-icons/bi";

function TermsOfServicePage() {
  return (
    <div className="mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center space-x-3 mb-8">
        <BiShield className="text-orange-500" size={40} />
        <h1 className="font-bold text-gray-900 text-4xl">Terms of Service</h1>
      </div>

      <p className="mb-8 text-gray-600 text-sm">
        Last updated: January 20, 2026
      </p>

      <div className="max-w-none prose">
        <p className="mb-6 text-gray-700 text-lg">
          Welcome to Zero4. These Terms of Service govern your use of our
          website and services. By accessing or using our services, you agree to
          these terms.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          1. Service Overview
        </h2>
        <p className="mb-6 text-gray-700">
          Zero4 provides an online platform for purchasing construction
          supplies, hardware, tools, and related products. We reserve the right
          to modify, suspend, or discontinue any part of our services at any
          time without prior notice.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          2. Account Registration
        </h2>
        <p className="mb-4 text-gray-700">
          To make purchases, you may need to create an account. You agree to:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Provide accurate, current, and complete information</li>
          <li>Maintain the security of your account credentials</li>
          <li>Notify us immediately of any unauthorized access</li>
          <li>Accept responsibility for all activities under your account</li>
          <li>Be at least 18 years old or have parental consent</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          3. Product Orders
        </h2>
        <p className="mb-6 text-gray-700">
          When you place an order, you make an offer to purchase products. We
          reserve the right to accept or reject any order at our discretion.
          Order confirmation does not constitute acceptance of your offer.
          Acceptance occurs when we ship the products to you.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          4. Pricing and Availability
        </h2>
        <p className="mb-6 text-gray-700">
          All prices are listed in USD and are subject to change without notice.
          We make every effort to ensure pricing accuracy, but errors may occur.
          If a pricing error is discovered, we will contact you and give you the
          option to continue at the correct price or cancel your order for a
          full refund.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          5. Payment Terms
        </h2>
        <p className="mb-4 text-gray-700">
          By providing payment information, you represent and warrant that:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>You are authorized to use the payment method provided</li>
          <li>The information you provide is accurate and complete</li>
          <li>
            You will pay all charges at the prices in effect when incurred
          </li>
          <li>
            You authorize us to charge your payment method for all purchases
          </li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          6. Shipping and Delivery
        </h2>
        <p className="mb-6 text-gray-700">
          Shipping times are estimates only. We are not liable for delays caused
          by carriers, customs, weather, or other events beyond our control.
          Title and risk of loss pass to you upon delivery to the shipping
          carrier.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          7. User Conduct
        </h2>
        <p className="mb-4 text-gray-700">You agree not to:</p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Use our services for any unlawful purpose</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Interfere with or disrupt our services</li>
          <li>Post or transmit harmful, offensive, or inappropriate content</li>
          <li>Impersonate any person or entity</li>
          <li>Collect information about other users without consent</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          8. Intellectual Property
        </h2>
        <p className="mb-6 text-gray-700">
          All content on our website, including text, graphics, logos, images,
          and software, is the property of Zero4 or its licensors and is
          protected by copyright and trademark laws. You may not use, reproduce,
          or distribute any content without our written permission.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          9. Product Warranties
        </h2>
        <p className="mb-6 text-gray-700">
          Products may be covered by manufacturer warranties. We make no
          additional warranties beyond those provided by manufacturers. All
          products are sold "as is" to the extent permitted by law.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          10. Limitation of Liability
        </h2>
        <p className="mb-6 text-gray-700">
          Zero4 shall not be liable for any indirect, incidental, special,
          consequential, or punitive damages, including lost profits, data loss,
          or business interruption. Our total liability shall not exceed the
          amount you paid for the product or service in question.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          11. Indemnification
        </h2>
        <p className="mb-6 text-gray-700">
          You agree to indemnify and hold Zero4 harmless from any claims,
          damages, losses, or expenses arising from your use of our services,
          violation of these terms, or infringement of any third-party rights.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          12. Dispute Resolution
        </h2>
        <p className="mb-6 text-gray-700">
          Any disputes arising from these terms or your use of our services
          shall be resolved through binding arbitration in Bulawayo, Zimbabwe,
          in accordance with Zimbabwe arbitration laws.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          13. Termination
        </h2>
        <p className="mb-6 text-gray-700">
          We reserve the right to terminate or suspend your account and access
          to our services at any time, without prior notice, for conduct that we
          believe violates these terms or is harmful to other users, us, or
          third parties.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          14. Modifications
        </h2>
        <p className="mb-6 text-gray-700">
          We may modify these Terms of Service at any time. Changes will be
          effective immediately upon posting. Your continued use of our services
          after changes are posted constitutes acceptance of the modified terms.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          15. Contact Information
        </h2>
        <p className="mb-6 text-gray-700">
          For questions about these Terms of Service, please contact us at
          legal@zero4.co.zw or call +263 123 456 789.
        </p>
      </div>
    </div>
  );
}

export default TermsOfServicePage;
