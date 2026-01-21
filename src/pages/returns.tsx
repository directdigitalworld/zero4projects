import { BiPackage } from "react-icons/bi";

function ReturnsPage() {
  return (
    <div className="mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center space-x-3 mb-8">
        <BiPackage className="text-orange-500" size={40} />
        <h1 className="font-bold text-gray-900 text-4xl">Returns Policy</h1>
      </div>

      <div className="max-w-none prose">
        <p className="mb-6 text-gray-700 text-lg">
          At Zero4, we want you to be completely satisfied with your purchase.
          If you're not happy with your order, we're here to help.
        </p>

        <div className="bg-orange-50 mb-8 p-6 border-orange-500 border-l-4">
          <h3 className="mb-2 font-bold text-gray-900 text-xl">
            30-Day Return Policy
          </h3>
          <p className="text-gray-700">
            You have 30 days from the date of delivery to return most items for
            a full refund or exchange.
          </p>
        </div>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Return Eligibility
        </h2>
        <p className="mb-4 text-gray-700">
          To be eligible for a return, your item must be:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Unused and in the same condition that you received it</li>
          <li>In the original packaging with all tags and labels attached</li>
          <li>Accompanied by the receipt or proof of purchase</li>
          <li>Returned within 30 days of delivery</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Non-Returnable Items
        </h2>
        <p className="mb-4 text-gray-700">
          Certain items cannot be returned, including:
        </p>
        <ul className="space-y-2 mb-6 pl-6 text-gray-700 list-disc">
          <li>Custom-cut or made-to-order products</li>
          <li>
            Opened packages of screws, fasteners, or other small hardware items
          </li>
          <li>Products that have been used or installed</li>
          <li>Hazardous materials or chemicals</li>
          <li>Items marked as "final sale" or "clearance"</li>
        </ul>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          How to Return an Item
        </h2>
        <ol className="space-y-3 mb-6 pl-6 text-gray-700 list-decimal">
          <li>
            Contact our customer service team at returns@zero4.co.zw or call
            +263 123 456 789
          </li>
          <li>Provide your order number and reason for return</li>
          <li>Receive a Return Authorization Number (RAN)</li>
          <li>Package the item securely in its original packaging</li>
          <li>Include your RAN and receipt in the package</li>
          <li>
            Ship the item to our returns center (address will be provided)
          </li>
        </ol>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Return Shipping Costs
        </h2>
        <p className="mb-6 text-gray-700">
          Return shipping costs are the responsibility of the customer unless
          the item is defective or we made an error in your order. We recommend
          using a trackable shipping service and purchasing shipping insurance
          for items over $75.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Refund Processing
        </h2>
        <p className="mb-4 text-gray-700">
          Once we receive your return, we will inspect the item and notify you
          of the approval or rejection of your refund. If approved, your refund
          will be processed and applied to your original method of payment
          within 7-10 business days.
        </p>

        <h2 className="mt-8 mb-4 font-bold text-gray-900 text-2xl">
          Exchanges
        </h2>
        <p className="mb-6 text-gray-700">
          If you need to exchange an item for the same product, contact us at
          returns@zero4.co.zw. We'll send you a replacement as soon as we
          receive your returned item.
        </p>

        <div className="bg-gray-100 mt-8 p-6 rounded-lg">
          <h3 className="mb-3 font-bold text-gray-900 text-xl">Need Help?</h3>
          <p className="text-gray-700">
            If you have any questions about our returns policy, please contact
            our customer service team at info@zero4.co.zw or call +263 123 456
            789.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReturnsPage;
