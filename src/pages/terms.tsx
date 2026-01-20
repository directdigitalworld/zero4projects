import { FiFileText } from "react-icons/fi";

function TermsConditionsPage() {
  return (
    <div className="mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center space-x-3 mb-8">
        <FiFileText className="text-orange-500" size={40} />
        <h1 className="font-bold text-gray-900 text-4xl">Terms & Conditions</h1>
      </div>

      <p className="mb-8 text-gray-600 text-sm">
        Last updated: January 20, 2026
      </p>

      <div className="max-w-none prose">
        <p className="mb-6 text-gray-700 text-lg">
          Please read these terms and conditions carefully before using our
          website or purchasing products from Zero4.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          1. Agreement to Terms
        </h2>
        <p className="mb-6 text-gray-700">
          By accessing our website or making a purchase, you agree to be bound
          by these Terms & Conditions and all applicable laws and regulations.
          If you do not agree with any of these terms, you are prohibited from
          using this site.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          2. Use License
        </h2>
        <p className="mb-4 text-gray-700">
          Permission is granted to temporarily access the materials on Zero4's
          website for personal, non-commercial transitory viewing only. This is
          the grant of a license, not a transfer of title, and under this
          license you may not:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Modify or copy the materials</li>
          <li>
            Use the materials for any commercial purpose or public display
          </li>
          <li>
            Attempt to decompile or reverse engineer any software on the website
          </li>
          <li>
            Remove any copyright or proprietary notations from the materials
          </li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          3. Product Information
        </h2>
        <p className="mb-6 text-gray-700">
          We strive to provide accurate product descriptions and pricing.
          However, we do not warrant that product descriptions, pricing, or
          other content is accurate, complete, reliable, current, or error-free.
          We reserve the right to correct any errors, inaccuracies, or omissions
          and to change or update information at any time without prior notice.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          4. Pricing and Payment
        </h2>
        <p className="mb-6 text-gray-700">
          All prices are subject to change without notice. We reserve the right
          to refuse or cancel any order for any reason, including but not
          limited to product availability, errors in pricing or product
          information, or suspected fraud. Payment must be received in full
          before orders are processed.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          5. Order Acceptance
        </h2>
        <p className="mb-6 text-gray-700">
          We reserve the right to refuse or cancel any order at our discretion.
          This includes orders that appear fraudulent, violate our terms, or
          cannot be fulfilled due to stock availability.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          6. Shipping and Delivery
        </h2>
        <p className="mb-6 text-gray-700">
          Delivery times are estimates and not guaranteed. We are not
          responsible for delays caused by shipping carriers or circumstances
          beyond our control. Risk of loss and title for items pass to you upon
          delivery to the carrier.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          7. Product Use and Safety
        </h2>
        <p className="mb-6 text-gray-700">
          Customers are responsible for using products safely and in accordance
          with manufacturer instructions. Zero4 is not liable for injuries or
          damages resulting from improper use, installation, or application of
          products.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          8. Limitation of Liability
        </h2>
        <p className="mb-6 text-gray-700">
          Zero4 shall not be liable for any indirect, incidental, special,
          consequential, or punitive damages resulting from your use of our
          products or services. Our total liability shall not exceed the amount
          paid for the product in question.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          9. Governing Law
        </h2>
        <p className="mb-6 text-gray-700">
          These terms shall be governed by and construed in accordance with the
          laws of Zimbabwe, without regard to its conflict of law provisions.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          10. Changes to Terms
        </h2>
        <p className="mb-6 text-gray-700">
          We reserve the right to modify these terms at any time. Changes will
          be effective immediately upon posting to the website. Your continued
          use of the site following any changes constitutes acceptance of those
          changes.
        </p>
      </div>
    </div>
  );
}

export default TermsConditionsPage;
