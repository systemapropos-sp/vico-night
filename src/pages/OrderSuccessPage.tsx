import { CheckCircle, Clock, ChefHat, Package, Home, Share2 } from "lucide-react";
import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";

interface OrderDetails {
  code: string;
  customerName: string;
  orderType: string;
  paymentMethod: string;
  total: number;
  status: string;
  items: Array<{ productName: string; quantity: number; unitPrice: number }>;
  createdAt: string;
}

export default function OrderSuccessPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    // Try to find in localStorage first (fallback)
    const orders = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    const found = orders.find((o: OrderDetails) => o.code === code);
    if (found) {
      setOrder(found);
    }
  }, [code]);

  if (!code) return null;

  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
  }

  const statusSteps = [
    { key: "pending", label: "Order Received", icon: CheckCircle },
    { key: "preparing", label: "Preparing", icon: ChefHat },
    { key: "ready", label: "Ready for Pickup", icon: Package },
    { key: "completed", label: "Completed", icon: CheckCircle },
  ];

  const currentStatus = order?.status || "pending";
  const currentStep = statusSteps.findIndex((s) => s.key === currentStatus);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="max-w-md mx-auto w-full px-4 py-8 flex-1">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">Order Placed!</h1>
          <p className="text-gray-500 mt-2">Show this code when picking up</p>
        </div>

        {/* Order Code */}
        <div className="bg-gray-900 rounded-2xl p-6 text-center mb-6 shadow-xl">
          <p className="text-gray-400 text-sm uppercase tracking-wider font-semibold mb-2">
            Your Order Code
          </p>
          <div className="text-5xl font-black text-white tracking-[0.3em]">
            {code}
          </div>
          <p className="text-gray-500 text-sm mt-3">
            {order?.customerName || "Guest"} &middot; {order?.orderType === "dine_in" ? "Dine-In" : "Pickup"}
          </p>
        </div>

        {/* Status Tracker */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Order Status</h3>
          <div className="space-y-0">
            {statusSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx <= currentStep;
              const isCurrent = idx === currentStep;
              return (
                <div key={step.key} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isActive ? "bg-orange-500" : "bg-gray-200"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-400"}`} />
                    </div>
                    {idx < statusSteps.length - 1 && (
                      <div
                        className={`w-0.5 h-8 ${
                          idx < currentStep ? "bg-orange-500" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pt-1">
                    <p
                      className={`font-semibold text-sm ${
                        isActive ? "text-gray-900" : "text-gray-400"
                      } ${isCurrent ? "text-orange-500" : ""}`}
                    >
                      {step.label}
                      {isCurrent && (
                        <span className="ml-2 text-xs font-normal text-orange-500 animate-pulse">
                          (Current)
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        {order && (
          <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Order Details</h3>
            <div className="space-y-2 text-sm">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-gray-700">
                    {item.quantity}x {item.productName}
                  </span>
                  <span className="font-medium">{formatPrice(item.unitPrice * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex items-center justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-orange-500">{formatPrice(order.total)}</span>
              </div>
              <div className="pt-2 flex items-center gap-2 text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Payment: {order.paymentMethod === "cash" ? "Cash" : "Card"}</span>
              </div>
            </div>
          </div>
        )}

        {/* QR Code */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6 text-center">
          <h3 className="font-bold text-gray-900 mb-3">Save Your Order</h3>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
              `${window.location.href.split('#')[0]}#/order/${code}`
            )}`}
            alt="Order QR"
            className="w-32 h-32 mx-auto"
          />
          <p className="text-xs text-gray-400 mt-2">Scan to check status anytime</p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "Vico Night Order",
                  text: `My Vico Night order code: ${code}`,
                  url: window.location.href,
                });
              }
            }}
            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-xl transition-colors"
          >
            <Share2 className="w-4 h-4" /> Share Order
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 rounded-xl transition-colors"
          >
            <Home className="w-4 h-4" /> Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
