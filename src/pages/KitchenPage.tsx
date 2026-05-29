import { useState, useEffect } from "react";
import { ChefHat, CheckCircle, Package, AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router";

interface KitchenOrder {
  code: string;
  customerName: string;
  orderType: string;
  status: string;
  total: number;
  items: Array<{ productName: string; quantity: number }>;
  createdAt: string;
  notes?: string;
}

const statusConfig = {
  pending: { color: "bg-amber-100 text-amber-700", label: "New Order", icon: AlertCircle },
  preparing: { color: "bg-blue-100 text-blue-700", label: "Preparing", icon: ChefHat },
  ready: { color: "bg-green-100 text-green-700", label: "Ready", icon: Package },
  completed: { color: "bg-gray-100 text-gray-500", label: "Done", icon: CheckCircle },
  cancelled: { color: "bg-red-100 text-red-500", label: "Cancelled", icon: AlertCircle },
};

export default function KitchenPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<KitchenOrder[]>([]);
  const [filter, setFilter] = useState<string>("all");

  function loadOrders() {
    const stored = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    setOrders(stored.sort((a: KitchenOrder, b: KitchenOrder) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ));
  }

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  function updateStatus(code: string, newStatus: string) {
    const stored = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    const updated = stored.map((o: KitchenOrder) =>
      o.code === code ? { ...o, status: newStatus } : o
    );
    localStorage.setItem("vico-orders", JSON.stringify(updated));
    loadOrders();
  }

  const filteredOrders =
    filter === "all"
      ? orders.filter((o) => o.status !== "completed" && o.status !== "cancelled")
      : orders.filter((o) => o.status === filter);

  const activeOrders = orders.filter(
    (o) => o.status !== "completed" && o.status !== "cancelled"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gray-900 text-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="p-2 hover:bg-gray-800 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-orange-500" />
              <h1 className="text-xl font-bold">Kitchen Display</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <span className="text-sm text-gray-400">Active Orders</span>
              <span className="ml-2 text-xl font-bold text-orange-500">{activeOrders}</span>
            </div>
            <button
              onClick={loadOrders}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex gap-2 overflow-x-auto">
          {["all", "pending", "preparing", "ready", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-colors ${
                filter === f
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {f === "all" ? "All Active" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-400 font-semibold">No orders to display</p>
            <p className="text-gray-400 mt-1">New orders will appear here automatically</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOrders.map((order) => {
              const config = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.pending;
              const StatusIcon = config.icon;
              return (
                <div
                  key={order.code}
                  className={`bg-white rounded-2xl shadow-sm overflow-hidden border-2 ${
                    order.status === "pending"
                      ? "border-amber-400"
                      : order.status === "ready"
                      ? "border-green-400"
                      : "border-transparent"
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-gray-900">{order.code}</span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${config.color}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {config.label}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {order.orderType === "dine_in" ? "Dine-In" : "Pickup"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 font-medium">{order.customerName}</p>
                    {order.notes && (
                      <p className="text-xs text-amber-600 mt-1 bg-amber-50 p-2 rounded-lg">
                        Note: {order.notes}
                      </p>
                    )}
                  </div>

                  {/* Items */}
                  <div className="p-4">
                    <div className="space-y-2">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <span className="bg-gray-100 text-gray-700 font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs">
                            {item.quantity}
                          </span>
                          <span className="text-gray-800">{item.productName}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 border-t border-gray-100 bg-gray-50">
                    <div className="grid grid-cols-2 gap-2">
                      {order.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(order.code, "preparing")}
                            className="col-span-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                          >
                            <ChefHat className="w-4 h-4" /> Start Preparing
                          </button>
                        </>
                      )}
                      {order.status === "preparing" && (
                        <>
                          <button
                            onClick={() => updateStatus(order.code, "pending")}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl transition-colors text-sm"
                          >
                            Back
                          </button>
                          <button
                            onClick={() => updateStatus(order.code, "ready")}
                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                          >
                            <Package className="w-4 h-4" /> Ready
                          </button>
                        </>
                      )}
                      {order.status === "ready" && (
                        <>
                          <button
                            onClick={() => updateStatus(order.code, "preparing")}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl transition-colors text-sm"
                          >
                            Back
                          </button>
                          <button
                            onClick={() => updateStatus(order.code, "completed")}
                            className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4" /> Complete
                          </button>
                        </>
                      )}
                      {order.status === "completed" && (
                        <button
                          disabled
                          className="col-span-2 bg-gray-200 text-gray-400 font-bold py-2.5 rounded-xl cursor-default"
                        >
                          Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
