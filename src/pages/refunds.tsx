import { FiRefreshCw } from "react-icons/fi";

function RefundPolicyPage() {
  return (
    <div className="mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center space-x-3 mb-8">
        <FiRefreshCw className="text-orange-500" size={40} />
        <h1 className="font-bold text-gray-900 text-4xl">Refund Policy</h1>
      </div>

      <div className="max-w-none prose">
        <p className="mb-6 text-gray-700 text-lg">
          At Zero4, we stand behind the quality of our products. This Refund
          Policy outlines the circumstances under which refunds are issued.
        </p>

        <div className="bg-orange-50 mb-8 p-6 border-orange-500 border-l-4">
          <h3 className="mb-2 font-bold text-gray-900 text-xl">
            Full Refund Guarantee
          </h3>
          <p className="text-gray-700">
            We offer a full refund for eligible returns within 30 days of
            purchase.
          </p>
        </div>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Refund Eligibility
        </h2>
        <p className="mb-4 text-gray-700">
          You are eligible for a full refund if:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>The item is returned within 30 days of delivery</li>
          <li>The product is in its original, unused condition</li>
          <li>All original packaging and accessories are included</li>
          <li>You have proof of purchase (receipt or order confirmation)</li>
          <li>The item is not on our non-refundable list</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Partial Refunds
        </h2>
        <p className="mb-4 text-gray-700">
          In certain situations, only partial refunds may be granted:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>
            Items with obvious signs of use or damage not caused by our error
          </li>
          <li>
            Returns made after 30 days but within 60 days of delivery (50%
            refund)
          </li>
          <li>
            Items returned without original packaging (20% restocking fee)
          </li>
          <li>
            Bulk orders with partial usage (refund for unused portion only)
          </li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Non-Refundable Items
        </h2>
        <p className="mb-4 text-gray-700">
          The following items are not eligible for refunds:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Custom-made or special order products</li>
          <li>Opened packages of consumables (screws, nails, adhesives)</li>
          <li>Items marked as "final sale" or "clearance"</li>
          <li>Gift cards and promotional items</li>
          <li>Products damaged due to misuse or improper installation</li>
          <li>Items purchased more than 60 days ago</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Defective or Damaged Products
        </h2>
        <p className="mb-6 text-gray-700">
          If you receive a defective or damaged product, we will provide a full
          refund or replacement at no additional cost. Please contact us within
          7 days of delivery with photos of the damage. We may request that you
          return the defective item for inspection.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Processing Time
        </h2>
        <p className="mb-4 text-gray-700">
          Refunds are processed according to the following timeline:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Inspection: 2-3 business days after we receive your return</li>
          <li>Approval notification: Within 24 hours of inspection</li>
          <li>Refund processing: 3-5 business days after approval</li>
          <li>
            Bank/card credit: 5-10 business days (depending on your financial
            institution)
          </li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Refund Methods
        </h2>
        <p className="mb-6 text-gray-700">
          Refunds will be issued to the original payment method used for the
          purchase. If the original payment method is unavailable, we may issue
          store credit or arrange an alternative refund method with your
          approval.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Shipping Costs
        </h2>
        <p className="mb-6 text-gray-700">
          Original shipping costs are non-refundable unless the return is due to
          our error or a defective product. Return shipping costs are the
          customer's responsibility unless otherwise specified.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          How to Request a Refund
        </h2>
        <ol className="space-y-3 mb-6 pl-6 text-gray-700 list-decimal">
          <li>Contact our customer service at refunds@zero4.co.zw</li>
          <li>Provide your order number and reason for refund request</li>
          <li>Receive return authorization and instructions</li>
          <li>Ship the item back to us (if required)</li>
          <li>Receive confirmation once your refund is processed</li>
        </ol>

        <div className="bg-gray-100 mt-8 p-6 rounded-lg">
          <h3 className="mb-3 font-bold text-gray-900 text-xl">
            Questions About Refunds?
          </h3>
          <p className="text-gray-700">
            If you have any questions about our refund policy or need assistance
            with a return, please contact us at refunds@zero4.co.zw or call +263
            123 456 789.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RefundPolicyPage;
