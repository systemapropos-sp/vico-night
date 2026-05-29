import { useState } from "react";
import { Search, ArrowLeft, ChefHat, Package, CheckCircle, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";

interface OrderData {
  code: string;
  customerName: string;
  orderType: string;
  status: string;
  total: number;
  items: Array<{ productName: string; quantity: number; unitPrice: number }>;
  paymentMethod: string;
  createdAt: string;
}

const statusSteps = [
  { key: "pending", label: "Order Received", icon: CheckCircle },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "ready", label: "Ready for Pickup", icon: Package },
  { key: "completed", label: "Completed", icon: CheckCircle },
];

export default function TrackOrderPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [notFound, setNotFound] = useState(false);

  function handleSearch() {
    if (!code.trim()) return;
    const orders = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    const found = orders.find((o: OrderData) => o.code === code.trim().toUpperCase());
    if (found) {
      setOrder(found);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  }

  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
  }

  const currentStep = statusSteps.findIndex((s) => s.key === (order?.status || "pending"));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Menu
        </button>

        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Track Your Order</h1>
        <p className="text-gray-500 mb-6">Enter your 6-digit order code to check the status</p>

        <div className="flex gap-2 mb-8">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="e.g. A3B7C9"
            maxLength={6}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none text-lg font-bold tracking-widest uppercase"
          />
          <button
            onClick={handleSearch}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-xl font-bold transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {notFound && (
          <div className="bg-red-50 rounded-2xl p-6 text-center">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-2" />
            <p className="font-bold text-red-600">Order not found</p>
            <p className="text-sm text-red-400 mt-1">
              Please check your code and try again
            </p>
          </div>
        )}

        {order && (
          <div className="space-y-6">
            {/* Order Header */}
            <div className="bg-gray-900 rounded-2xl p-6 text-center">
              <p className="text-gray-400 text-sm uppercase tracking-wider font-semibold mb-2">
                Order {order.code}
              </p>
              <p className="text-white font-medium">{order.customerName}</p>
              <p className="text-gray-500 text-sm mt-1">
                {order.orderType === "dine_in" ? "Dine-In" : "Pickup"} &middot; {formatPrice(order.total)}
              </p>
            </div>

            {/* Status Tracker */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-5">Order Status</h3>
              <div className="space-y-0">
                {statusSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx <= currentStep;
                  const isCurrent = idx === currentStep;
                  return (
                    <div key={step.key} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            isActive ? "bg-orange-500" : "bg-gray-200"
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400"}`} />
                        </div>
                        {idx < statusSteps.length - 1 && (
                          <div
                            className={`w-0.5 h-10 ${
                              idx < currentStep ? "bg-orange-500" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                      <div className="pt-2">
                        <p
                          className={`font-bold ${isActive ? "text-gray-900" : "text-gray-400"} ${
                            isCurrent ? "text-orange-500" : ""
                          }`}
                        >
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-sm text-orange-500 mt-0.5 animate-pulse">
                            In progress...
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3">Order Details</h3>
              <div className="space-y-2">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">
                      {item.quantity}x {item.productName}
                    </span>
                    <span className="font-medium">{formatPrice(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t mt-3 pt-3 flex items-center justify-between font-bold">
                <span>Total</span>
                <span className="text-orange-500">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
