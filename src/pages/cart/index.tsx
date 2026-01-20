import cn from "@/utils/cn";
import Image from "next/image";
import { useState } from "react";
import usePersistedStore from "@/stores/PersistedStore";
import {
  BiChevronDown,
  BiChevronUp,
  BiTrash,
  BiDownload,
} from "react-icons/bi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Cart() {
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cart = usePersistedStore((state) => state.cart);
  const [errors, setErrors] = useState<{ id: string; message: string }[]>([]);

  const placeOrder = async () => {
    if (cart.length === 0) return;

    setIsLoading(true);

    try {
      const phoneNumber = process.env.NEXT_PUBLIC_PHONE;
      const text = cartToWhatsAppMessage(cart);

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

      window.open(whatsappUrl, "_blank");
      usePersistedStore.setState((state) => {
        state.cart = [];
      });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadOrderAsPDF = async () => {
    if (cart.length === 0) return;

    setIsDownloading(true);

    try {
      const doc = new jsPDF();

      // Add company header
      doc.setFontSize(20);
      doc.setTextColor(234, 88, 12); // Orange color
      doc.text("Zero4 Projects", 14, 20);

      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text("Order Summary", 14, 28);

      // Add date
      const currentDate = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
      doc.text(`Date: ${currentDate}`, 14, 34);

      // Prepare table data
      const tableData = cart.map((item, index) => [
        index + 1,
        item.name,
        item.quantity?.toString() || "1",
        item.available ? "Available" : "Out of stock",
        item.description,
      ]);

      // Add table
      autoTable(doc, {
        head: [["#", "Product Name", "Quantity", "Status", "Description"]],
        body: tableData,
        startY: 40,
        styles: {
          fontSize: 9,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [234, 88, 12], // Orange color
          textColor: [255, 255, 255],
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        columnStyles: {
          0: { cellWidth: 10 },
          1: { cellWidth: 50 },
          2: { cellWidth: 20 },
          3: { cellWidth: 30 },
          4: { cellWidth: 70 },
        },
      });

      // Add summary
      const finalY = (doc as any).lastAutoTable.finalY || 40;
      doc.setFontSize(11);
      doc.setFont("serif", "bold");
      doc.text(
        `Total Items: ${cart.reduce((acc, item) => acc + (item.quantity ?? 1), 0)}`,
        14,
        finalY + 15,
      );

      // Add footer
      doc.setFontSize(8);
      doc.setFont("serif", "normal");
      doc.setTextColor(100, 100, 100);
      const pageHeight = doc.internal.pageSize.height;
      doc.text("Zero4 Projects, Harare, Zimbabwe", 14, pageHeight - 20);
      doc.text(
        "Company Reg. 14536376 | VAT No. 430856791 | Tel: 01626 817899",
        14,
        pageHeight - 15,
      );
      doc.text("Email: sales@zero4projects.com", 14, pageHeight - 10);

      // Generate filename with date
      const filename = `Zero4-Order-${new Date().getTime()}.pdf`;

      // Save the PDF
      doc.save(filename);
    } finally {
      setIsDownloading(false);
    }
  };

  function cartToWhatsAppMessage(cart: IProduct[]): string {
    let message =
      "I would like to make an order for the products below:\n\n*Product List*\n\n";

    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;

      if (item.quantity !== undefined) {
        message += `   Qty: ${item.quantity}\n`;
      }

      message += `   Status: ${item.available ? "Available" : "Out of stock"}\n`;
      message += `   Description: ${item.description}\n`;

      message += "\n";
    });

    return encodeURIComponent(message);
  }

  return (
    <div className="flex lg:flex-row flex-col lg:space-x-4 space-y-4 lg:space-y-0 mx-auto px-4 py-10 container">
      <div className="flex flex-col space-y-5 bg-white shadow-black/20 shadow-lg rounded-lg w-full lg:w-2/3">
        <div className="p-4 border-gray-300 border-b w-full">
          <h1 className="font-bold text-xl">Shopping Cart</h1>
        </div>
        <div className="flex flex-col space-y-6 p-4 w-full divide">
          {cart.map((item) => (
            <div
              key={item.id}
              className={cn(
                "flex flex-col space-y-4 p-4 rounded-xl w-full",
                errors.some((err) => err.id === item.id) && "bg-red-500/10",
              )}
            >
              <div className={"flex justify-between items-center w-full"}>
                <div className="flex flex-1 items-center space-x-4">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="bg-primary/10 rounded-xl w-full max-w-20 object-cover aspect-square"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{item.name}</span>
                    <span className="text-xs">{item.description}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-10">
                  <div className="flex border border-gray-300 rounded-lg overflow-hidden divider divider-gray-300">
                    <input
                      type="number"
                      value={
                        item.quantity?.toString().replace(/[^0-9]/g, "") ?? 1
                      }
                      onChange={(e) => {
                        usePersistedStore.setState((state) => {
                          state.cart.map((cartItem) => {
                            if (cartItem.id === item.id) {
                              cartItem.quantity = Number(e.target.value);
                            }
                          });
                        });
                      }}
                      className="p-2 px-4 outline-none w-16"
                    />
                    <div className="flex flex-col divide-gray-300 divide">
                      <BiChevronUp
                        className="hover:bg-primary/20 p-1 w-8 h-6 cursor-pointer"
                        onClick={() =>
                          usePersistedStore.setState((state) => {
                            state.cart.map((cart) => {
                              if (cart.id === item.id) {
                                if (cart.quantity) {
                                  cart.quantity += 1;
                                } else {
                                  cart.quantity = 1;
                                }
                              }
                            });
                          })
                        }
                      />
                      <BiChevronDown
                        onClick={() =>
                          usePersistedStore.setState((state) => {
                            state.cart.map((cart) => {
                              if (
                                cart.id === item.id &&
                                cart.quantity &&
                                cart.quantity > 1
                              ) {
                                cart.quantity -= 1;
                              }
                            });
                          })
                        }
                        className="hover:bg-primary/20 p-1 w-8 h-6 cursor-pointer"
                      />
                    </div>
                  </div>
                  <BiTrash
                    className="hover:bg-primary/20 p-1 rounded-full w-8 h-8 hover:text-red-500 duration-300 cursor-pointer"
                    onClick={() =>
                      usePersistedStore.setState((state) => {
                        state.cart = state.cart.filter(
                          (itx) => itx.id !== item.id,
                        );
                      })
                    }
                  />
                </div>
              </div>
              {errors.some((err) => err.id === item.id) && (
                <span className="text-red-500 text-sm capitalize">
                  {errors.find((err) => err.id === item.id)?.message}
                </span>
              )}
            </div>
          ))}
          {cart.length === 0 && (
            <div className="flex flex-col justify-center items-center space-y-4 px-4 py-10">
              <Image
                src="/svgs/cart.svg"
                alt="empty cart"
                width={0}
                height={0}
                sizes="100vw"
                className="rounded-xl w-full max-w-60 object-cover aspect-square"
              />
              <span className="font-bold text-xl">Your cart is empty</span>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col space-y-5 bg-card shadow-black/20 shadow-lg p-4 rounded-lg w-full lg:w-1/3 h-fit">
        <div className="flex justify-between items-center">
          <span className="text-gray-500">Items:</span>
          <span>
            {cart
              .reduce((acc, item) => acc + (item.quantity ?? 1), 0)
              .toFixed(0)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-500">Total (tax excl.):</span>
          <span></span>
        </div>
        <hr className="my-4 border-strokedark" />

        {/* Place Order Button */}
        <button
          className="flex justify-center items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 mt-4 rounded-lg w-full h-10 text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
          disabled={cart.length === 0 || isLoading}
          onClick={placeOrder}
        >
          {isLoading ? "Processing..." : "Place Order"}
        </button>

        {/* Download PDF Button */}
        <button
          className="flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg w-full h-10 text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
          disabled={cart.length === 0 || isDownloading}
          onClick={downloadOrderAsPDF}
        >
          <BiDownload className="w-5 h-5" />
          {isDownloading ? "Generating PDF..." : "Download Order"}
        </button>
      </div>
    </div>
  );
}

export default Cart;
