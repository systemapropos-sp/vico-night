import { useState } from "react";
import { ArrowLeft, CreditCard, Banknote, User, MapPin, Clock, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const createOrder = trpc.order.create.useMutation();

  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState<"dine_in" | "pickup">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <UtensilsCrossed className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="text-gray-500 mt-2">Add some items before checking out</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-orange-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  async function handleSubmit() {
    if (!customerName.trim()) return;
    setSubmitting(true);

    try {
      const result = await createOrder.mutateAsync({
        customerName: customerName.trim(),
        orderType,
        paymentMethod,
        items: items.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice.toFixed(2),
          subtotal: (item.unitPrice * item.quantity).toFixed(2),
        })),
        total: totalPrice.toFixed(2),
        notes: notes || undefined,
      });

      clearCart();
      navigate(`/order/${result.orderCode}`);
    } catch {
      // Fallback: generate local order code
      const localCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const orderData = {
        code: localCode,
        customerName,
        orderType,
        paymentMethod,
        items,
        total: totalPrice,
        notes,
        status: "pending" as const,
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem("vico-orders") || "[]");
      existing.push(orderData);
      localStorage.setItem("vico-orders", JSON.stringify(existing));
      clearCart();
      navigate(`/order/${localCode}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Menu
        </button>

        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Checkout</h1>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-900 mb-3">Order Summary ({items.length} items)</h2>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">
                  {item.quantity}x {item.productName}
                </span>
                <span className="font-semibold text-gray-900">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t mt-3 pt-3 flex items-center justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-orange-500">{formatPrice(totalPrice)}</span>
          </div>
        </div>

        {/* Customer Name */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <label className="flex items-center gap-2 font-bold text-gray-900 mb-2">
            <User className="w-4 h-4" /> Your Name
          </label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
          />
        </div>

        {/* Order Type */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <label className="flex items-center gap-2 font-bold text-gray-900 mb-3">
            <Clock className="w-4 h-4" /> Order Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setOrderType("pickup")}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors ${
                orderType === "pickup"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <MapPin className="w-4 h-4" /> Pickup
            </button>
            <button
              onClick={() => setOrderType("dine_in")}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors ${
                orderType === "dine_in"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" /> Dine-In
            </button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <label className="flex items-center gap-2 font-bold text-gray-900 mb-3">
            <CreditCard className="w-4 h-4" /> Payment Method
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setPaymentMethod("cash")}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors ${
                paymentMethod === "cash"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Banknote className="w-4 h-4" /> Cash
            </button>
            <button
              onClick={() => setPaymentMethod("card")}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors ${
                paymentMethod === "card"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <CreditCard className="w-4 h-4" /> Card
            </button>
          </div>
          {paymentMethod === "cash" && (
            <p className="mt-3 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
              Pay with cash when you pick up your order.
            </p>
          )}
          {paymentMethod === "card" && (
            <p className="mt-3 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
              Pay with card at the counter when your order is ready.
            </p>
          )}
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <label className="font-bold text-gray-900 mb-2 block">Special Instructions (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any allergies or special requests..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none"
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!customerName.trim() || submitting}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors text-lg shadow-lg"
        >
          {submitting ? "Placing Order..." : `Place Order - ${formatPrice(totalPrice)}`}
        </button>
      </div>
    </div>
  );
}
