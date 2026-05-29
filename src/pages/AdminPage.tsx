import { useState, useEffect } from "react";
import {
  LayoutDashboard, Package, ShoppingBag, Settings, LogOut,
  Pencil, Eye, EyeOff, Star, ArrowLeft,
  TrendingUp, DollarSign, ChefHat
} from "lucide-react";
import { useNavigate } from "react-router";
import { menuItems as staticMenuItems, categories } from "@/data/menuData";
import { useAuth } from "@/hooks/useAuth";

interface Order {
  code: string;
  customerName: string;
  orderType: string;
  paymentMethod: string;
  status: string;
  total: number;
  items: Array<{ productName: string; quantity: number; unitPrice: number }>;
  createdAt: string;
}

export default function AdminPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<"dashboard" | "products" | "orders" | "settings">("dashboard");
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState(staticMenuItems);
  const [editingProduct, setEditingProduct] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: "", description: "", price: 0, imageUrl: "" });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    setOrders(stored);
  }, []);

  function refreshOrders() {
    const stored = JSON.parse(localStorage.getItem("vico-orders") || "[]");
    setOrders(stored);
  }

  function toggleAvailability(id: number) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isAvailable: !p.isAvailable } : p))
    );
  }

  function startEdit(product: (typeof products)[0]) {
    setEditingProduct(product.id);
    setEditForm({
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
    });
  }

  function saveEdit(id: number) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, name: editForm.name, description: editForm.description, price: editForm.price, imageUrl: editForm.imageUrl }
          : p
      )
    );
    setEditingProduct(null);
  }

  // Stats
  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const totalOrders = orders.length;
  const todayOrders = orders.filter((o) => {
    const d = new Date(o.createdAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;
  const pendingOrders = orders.filter((o) => o.status === "pending" || o.status === "preparing").length;

  const navItems = [
    { key: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { key: "products" as const, label: "Products", icon: Package },
    { key: "orders" as const, label: "Orders", icon: ShoppingBag },
    { key: "settings" as const, label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-gray-900 text-white z-40 hidden lg:block">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Vico Night</h1>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => setTab(item.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                    tab === item.key
                      ? "bg-orange-500 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm font-bold">
              {user?.name?.[0] || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || "Admin"}</p>
              <p className="text-xs text-gray-500">{user?.email || "admin@vico.night"}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden bg-gray-900 text-white sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-orange-500" />
            <span className="font-bold">Vico Night Admin</span>
          </div>
          <div className="w-5" />
        </div>
        <div className="flex overflow-x-auto px-2 pb-2 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                  tab === item.key ? "bg-orange-500 text-white" : "text-gray-400"
                }`}
              >
                <Icon className="w-4 h-4" /> {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Dashboard</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: "bg-green-100 text-green-600" },
                { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag, color: "bg-blue-100 text-blue-600" },
                { label: "Today's Orders", value: todayOrders.toString(), icon: TrendingUp, color: "bg-orange-100 text-orange-600" },
                { label: "Pending", value: pendingOrders.toString(), icon: ChefHat, color: "bg-amber-100 text-amber-600" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate("/kitchen")}
                    className="w-full flex items-center gap-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors text-left"
                  >
                    <ChefHat className="w-6 h-6 text-orange-500" />
                    <div>
                      <p className="font-bold text-gray-900">Kitchen Display</p>
                      <p className="text-sm text-gray-500">View and manage active orders</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setTab("products")}
                    className="w-full flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors text-left"
                  >
                    <Package className="w-6 h-6 text-blue-500" />
                    <div>
                      <p className="font-bold text-gray-900">Manage Menu</p>
                      <p className="text-sm text-gray-500">Edit products, prices, and availability</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.code} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-bold text-sm">{order.code}</p>
                        <p className="text-xs text-gray-500">{order.customerName}</p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        order.status === "pending" ? "bg-amber-100 text-amber-700" :
                        order.status === "preparing" ? "bg-blue-100 text-blue-700" :
                        order.status === "ready" ? "bg-green-100 text-green-700" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                  {orders.length === 0 && (
                    <p className="text-gray-400 text-center py-6">No orders yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900">Products</h2>
              <span className="text-sm text-gray-500">{products.length} items</span>
            </div>

            <div className="space-y-4">
              {categories.map((cat) => {
                const catProducts = products.filter((p) => p.categoryId === cat.id);
                return (
                  <div key={cat.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50">
                      <h3 className="font-bold text-gray-900">{cat.name}</h3>
                    </div>
                    <div className="divide-y divide-gray-50">
                      {catProducts.map((product) => (
                        <div key={product.id} className="p-4 flex items-center gap-4">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            {editingProduct === product.id ? (
                              <div className="space-y-2">
                                <input
                                  value={editForm.name}
                                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
                                />
                                <input
                                  value={editForm.description}
                                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                  className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
                                />
                                <div className="flex gap-2">
                                  <input
                                    type="number"
                                    value={editForm.price}
                                    onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
                                    className="w-24 px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
                                    step="0.01"
                                  />
                                  <button
                                    onClick={() => saveEdit(product.id)}
                                    className="px-4 py-1.5 bg-green-500 text-white rounded-lg text-sm font-semibold"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => setEditingProduct(null)}
                                    className="px-4 py-1.5 bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-bold text-gray-900">{product.name}</h4>
                                  {product.isPopular && (
                                    <Star className="w-3.5 h-3.5 text-amber-500" fill="currentColor" />
                                  )}
                                </div>
                                <p className="text-sm text-gray-500 truncate">{product.description}</p>
                                <p className="text-orange-500 font-bold mt-1">
                                  ${product.price.toFixed(2)}
                                </p>
                              </>
                            )}
                          </div>
                          {editingProduct !== product.id && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => toggleAvailability(product.id)}
                                className={`p-2 rounded-lg transition-colors ${
                                  product.isAvailable
                                    ? "bg-green-100 text-green-600 hover:bg-green-200"
                                    : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                                }`}
                                title={product.isAvailable ? "Available" : "Hidden"}
                              >
                                {product.isAvailable ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                              </button>
                              <button
                                onClick={() => startEdit(product)}
                                className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900">Orders</h2>
              <button
                onClick={refreshOrders}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition-colors"
              >
                Refresh
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-4 py-3 font-semibold">Code</th>
                      <th className="px-4 py-3 font-semibold">Customer</th>
                      <th className="px-4 py-3 font-semibold">Type</th>
                      <th className="px-4 py-3 font-semibold">Total</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Items</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr key={order.code} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-bold text-gray-900">{order.code}</td>
                        <td className="px-4 py-3 text-sm">{order.customerName}</td>
                        <td className="px-4 py-3 text-sm capitalize">{order.orderType?.replace("_", "-")}</td>
                        <td className="px-4 py-3 font-semibold text-orange-500">${order.total?.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            order.status === "pending" ? "bg-amber-100 text-amber-700" :
                            order.status === "preparing" ? "bg-blue-100 text-blue-700" :
                            order.status === "ready" ? "bg-green-100 text-green-700" :
                            order.status === "completed" ? "bg-gray-100 text-gray-500" :
                            "bg-red-100 text-red-500"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {order.items?.length || 0} items
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.length === 0 && (
                  <div className="text-center py-12 text-gray-400">No orders found</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Settings</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm max-w-lg">
              <h3 className="font-bold text-gray-900 mb-4">Business Info</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Business Name</label>
                  <input
                    defaultValue="Vico Night"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Phone</label>
                  <input
                    defaultValue="(555) 123-4567"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-orange-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Address</label>
                  <textarea
                    defaultValue="123 Main Street, Downtown"
                    rows={2}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-orange-500 outline-none resize-none"
                  />
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
