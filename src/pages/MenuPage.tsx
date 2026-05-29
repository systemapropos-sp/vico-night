import { useState, useRef, useEffect } from "react";
import { ShoppingCart, Flame, Star, Minus, Plus, X, QrCode, ChefHat, LogIn } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { menuItems, categories } from "@/data/menuData";
import { useNavigate } from "react-router";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

function MenuCard({ item, onAdd }: { item: (typeof menuItems)[0]; onAdd: () => void }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {item.isPopular && (
            <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
              <Star className="w-3 h-3" fill="currentColor" /> Popular
            </span>
          )}
          {item.spiceLevel > 0 && (
            <span className="inline-flex items-center gap-1 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
              <Flame className="w-3 h-3" fill="currentColor" />
              {item.spiceLevel === 1 ? "Mild" : item.spiceLevel === 2 ? "Hot" : "Extra Hot"}
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-[15px] text-gray-900 leading-tight">{item.name}</h3>
          <span className="font-bold text-lg text-orange-500 whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-gray-500 leading-relaxed line-clamp-2">
          {item.description}
        </p>
        <button
          onClick={onAdd}
          className="mt-3 w-full bg-gray-900 hover:bg-orange-500 text-white font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add to Order
        </button>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const { addItem, items: cartItems, totalItems, totalPrice, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [showCart, setShowCart] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setShowCart(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredItems = activeCategory
    ? menuItems.filter((i) => i.categoryId === activeCategory)
    : menuItems;

  const groupedByCategory = categories
    .filter((cat) => filteredItems.some((item) => item.categoryId === cat.id))
    .map((cat) => ({
      ...cat,
      items: filteredItems.filter((item) => item.categoryId === cat.id),
    }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative h-[35vh] min-h-[240px] overflow-hidden">
        <img
          src="/hero-foodtruck.jpg"
          alt="Vico Night Food Truck"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center mb-3 shadow-lg">
            <ChefHat className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-5xl font-black text-white tracking-tight drop-shadow-lg">
            VICO NIGHT
          </h1>
          <p className="mt-2 text-lg text-white/80 font-medium">
            Late Night Eats Done Right
          </p>
          <span className="mt-3 inline-flex items-center bg-orange-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
            Open Now - Pickup & Dine-In
          </span>
        </div>
      </section>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveCategory(null)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeCategory === null
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeCategory === cat.id
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate("/track")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Track Order"
            >
              <QrCode className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => navigate("/login")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Admin Login"
            >
              <LogIn className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="relative p-2 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Content */}
      <main className="max-w-5xl mx-auto px-4 py-6 pb-32">
        {groupedByCategory.map((cat) => (
          <section key={cat.id} className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="text-2xl font-extrabold text-gray-900">{cat.name}</h2>
              <span className="bg-orange-100 text-orange-600 text-xs font-bold px-2.5 py-1 rounded-full">
                {cat.items.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.items.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  onAdd={() =>
                    addItem({
                      productId: item.id,
                      productName: item.name,
                      unitPrice: item.price,
                      imageUrl: item.imageUrl,
                    })
                  }
                />
              ))}
            </div>
          </section>
        ))}

        {/* QR Section */}
        <section className="mt-12 bg-white rounded-2xl p-8 text-center shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">Scan to Order</h3>
          <p className="mt-2 text-gray-500">
            Point your camera at the QR code to access our full menu
          </p>
          <div className="mt-6 inline-block p-4 bg-orange-50 rounded-2xl">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.href.split('#')[0])}`}
              alt="Menu QR Code"
              className="w-40 h-40"
            />
          </div>
          <p className="mt-3 text-sm text-gray-400">{window.location.origin}</p>
        </section>
      </main>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowCart(false)} />
          <div
            ref={cartRef}
            className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col animate-in slide-in-from-right"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold text-gray-900">Your Order</h2>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Your cart is empty</p>
                  <p className="text-sm text-gray-400 mt-1">Add some delicious items!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.productId} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-gray-900 truncate">{item.productName}</h4>
                        <p className="text-orange-500 font-bold text-sm mt-0.5">
                          {formatPrice(item.unitPrice)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:bg-gray-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="ml-auto text-red-400 hover:text-red-600 text-xs font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t p-4 space-y-3">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-orange-500">{formatPrice(totalPrice)}</span>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    navigate("/checkout");
                  }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
