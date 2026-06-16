import { useState } from "react";
import {
  Heart,
  Truck,
  Package,
  ShoppingCart,
  Plus,
  Minus,
  X,
  Search,
  Menu,
  ChevronDown,
  FileText,
  Pill,
  FlaskConical,
  StickyNote,
  ClipboardList,
  BarChart3,
  Image,
  Activity,
  AlertTriangle,
  PenLine,
  Syringe,
  Stethoscope,
  Shield,
  Lock,
  Check,
  Star,
  ChevronRight,
  Bell,
} from "lucide-react";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface GoalProduct {
  id: string;
  goalTitle: string;
  recommendedBy: string;
  recommendedDate: string;
  productName: string;
  brand: string;
  price: number;
  estDelivery: string;
  badges: string[];
  iconBg: string;
  icon: React.ReactNode;
}

const sidebarChartItems = [
  { label: "Chart Summary", icon: <FileText size={16} />, active: true },
  { label: "Medications", icon: <Pill size={16} />, active: false },
  { label: "Lab Results", icon: <FlaskConical size={16} />, active: false },
  { label: "Notes", icon: <StickyNote size={16} />, active: false },
  { label: "Orders", icon: <ClipboardList size={16} />, active: false },
  { label: "Flowsheets", icon: <BarChart3 size={16} />, active: false },
  { label: "Imaging", icon: <Image size={16} />, active: false },
];

const sidebarClinicalItems = [
  { label: "Vitals", icon: <Activity size={16} /> },
  { label: "Allergies", icon: <AlertTriangle size={16} /> },
  { label: "Problem List", icon: <PenLine size={16} /> },
  { label: "Immunizations", icon: <Syringe size={16} /> },
  { label: "Procedures", icon: <Stethoscope size={16} /> },
  { label: "Consults", icon: <Shield size={16} /> },
];

const goalProducts: GoalProduct[] = [
  {
    id: "prod-1",
    goalTitle: "Monitor blood glucose levels daily",
    recommendedBy: "Dr. Sarah Chen",
    recommendedDate: "04/10/2026",
    productName: "Blood Glucose Monitor",
    brand: "Accu-Chek",
    price: 154.0,
    estDelivery: "Apr 28, 2026",
    badges: ["Endorsed by Care Team", "FSA/HSA Eligible"],
    iconBg: "bg-rose-100",
    icon: <Heart size={28} className="text-rose-500" />,
  },
  {
    id: "prod-2",
    goalTitle: "Track weight and body composition weekly",
    recommendedBy: "Dr. Sarah Chen",
    recommendedDate: "04/10/2026",
    productName: "Body Smart Digital Scale",
    brand: "Withings",
    price: 97.0,
    estDelivery: "Apr 29, 2026",
    badges: ["Endorsed by Care Team"],
    iconBg: "bg-blue-100",
    icon: <Activity size={28} className="text-blue-500" />,
  },
  {
    id: "prod-3",
    goalTitle: "Supplement Vitamin D per lab results",
    recommendedBy: "Dr. Sarah Chen",
    recommendedDate: "04/12/2026",
    productName: "Vitamin D",
    brand: "Thorne",
    price: 10.0,
    estDelivery: "Apr 27, 2026",
    badges: ["Endorsed by Care Team", "FSA/HSA Eligible"],
    iconBg: "bg-amber-100",
    icon: <Pill size={28} className="text-amber-500" />,
  },
];

export default function PatientView() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(
    new Set()
  );
  const [orderItems, setOrderItems] = useState<OrderItem[]>([
    { id: "ord-1", name: "Blood Glucose Monitor", price: 154.0, quantity: 1 },
    { id: "ord-2", name: "Body Smart Digital Scale", price: 97.0, quantity: 1 },
    { id: "ord-3", name: "Vitamin D (Thorne)", price: 10.0, quantity: 1 },
    { id: "ord-4", name: "Compression Socks", price: 12.99, quantity: 1 },
    { id: "ord-5", name: "Saline Nasal Spray", price: 2.0, quantity: 1 },
  ]);
  const [orderSidebarOpen, setOrderSidebarOpen] = useState(false);

  const selectAll = selectedProducts.size === goalProducts.length;

  const toggleProduct = (id: string) => {
    setSelectedProducts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedProducts(new Set());
    } else {
      setSelectedProducts(new Set(goalProducts.map((p) => p.id)));
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#F1F1F1] flex flex-col">
      {/* ==================== TOP HEADER BAR ==================== */}
      <header className="bg-[#0F172A] h-14 flex items-center justify-between px-4 lg:px-6 shrink-0 z-50 relative">
        {/* Left: Logo + mobile menu */}
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-1.5">
            {/* Box+cross icon */}
            <div className="relative w-7 h-7 flex items-center justify-center">
              <Package size={20} className="text-teal-400" />
              <Plus
                size={10}
                className="text-white absolute top-0.5 right-0"
              />
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-white">ez</span>
              <span className="text-teal-400">care</span>
            </span>
          </div>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 max-w-lg mx-6">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
            />
            <input
              type="text"
              placeholder="Search for health products"
              className="w-full bg-slate-800 text-sm text-white placeholder-[#999999] rounded-lg pl-9 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
            />
          </div>
        </div>

        {/* Right: Patient info + notifications + order toggle (mobile) */}
        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-white transition-colors relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-teal-400 rounded-full" />
          </button>

          <button
            className="lg:hidden text-slate-400 hover:text-white relative"
            onClick={() => setOrderSidebarOpen(!orderSidebarOpen)}
            aria-label="Toggle order summary"
          >
            <ShoppingCart size={18} />
            <span className="absolute -top-1.5 -right-2 text-[10px] bg-teal-500 text-white rounded-full w-4 h-4 flex items-center justify-center font-semibold">
              {orderItems.length}
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-2 border-l border-slate-700 pl-3">
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-xs font-semibold">
              MT
            </div>
            <div className="text-right">
              <p className="text-white text-sm font-medium leading-tight">
                Melissa T.
              </p>
              <p className="text-[#999999] text-[11px] leading-tight">
                DOB: 03/15/1988 &middot; MRN: 48201937
              </p>
            </div>
            <ChevronDown size={14} className="text-slate-500" />
          </div>
        </div>
      </header>

      {/* ==================== BODY LAYOUT ==================== */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ==================== LEFT SIDEBAR ==================== */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 top-14 z-40 w-60 bg-white border-r border-[#CCCCCC]
            transform transition-transform duration-200 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
            flex flex-col overflow-y-auto shrink-0
          `}
        >
          {/* Patient info */}
          <div className="p-4 border-b border-[#CCCCCC]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-semibold">
                MT
              </div>
              <div>
                <p className="text-[#0F172A] font-semibold text-sm">
                  Melissa Thompson
                </p>
                <p className="text-[#999999] text-xs">Room 4W-218</p>
              </div>
            </div>
            <div className="space-y-1 text-xs text-[#999999]">
              <div className="flex justify-between">
                <span>Admitted</span>
                <span className="text-[#0F172A] font-medium">04/04/2026</span>
              </div>
              <div className="flex justify-between">
                <span>LOS</span>
                <span className="text-[#0F172A] font-medium">2 days</span>
              </div>
            </div>
          </div>

          {/* CHART section */}
          <div className="px-3 pt-4 pb-2">
            <p className="text-[10px] font-bold text-[#999999] uppercase tracking-wider px-2 mb-1">
              Chart
            </p>
            <nav className="space-y-0.5">
              {sidebarChartItems.map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-md text-sm transition-colors ${
                    item.active
                      ? "bg-teal-50 text-[#0D9488] font-semibold border-l-[3px] border-[#0D9488]"
                      : "text-[#0F172A] hover:bg-[#F1F1F1]"
                  }`}
                >
                  <span
                    className={
                      item.active ? "text-[#0D9488]" : "text-[#999999]"
                    }
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* CLINICAL section */}
          <div className="px-3 pt-3 pb-4">
            <p className="text-[10px] font-bold text-[#999999] uppercase tracking-wider px-2 mb-1">
              Clinical
            </p>
            <nav className="space-y-0.5">
              {sidebarClinicalItems.map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-2.5 px-2 py-2 rounded-md text-sm text-[#0F172A] hover:bg-[#F1F1F1] transition-colors"
                >
                  <span className="text-[#999999]">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Powered by */}
          <div className="mt-auto p-4 border-t border-[#CCCCCC]">
            <p className="text-[10px] text-[#999999] text-center">
              Powered by{" "}
              <span className="font-semibold text-[#0D9488]">ezcare</span>{" "}
              &middot; v2.4.1
            </p>
          </div>
        </aside>

        {/* ==================== MAIN CONTENT ==================== */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Page header */}
          <div className="mb-5">
            <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A]">
              Health Products Recommended for You
            </h1>
            <p className="text-sm text-[#999999] mt-1">
              You have{" "}
              <span className="font-semibold text-[#0D9488]">4 goals</span> to
              address per recent visits in the past 90 days.
            </p>
          </div>

          {/* Actions bar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  selectAll
                    ? "bg-[#0D9488] border-[#0D9488]"
                    : "border-[#CCCCCC] bg-white"
                }`}
                onClick={toggleSelectAll}
              >
                {selectAll && <Check size={14} className="text-white" />}
              </div>
              <span
                className="text-sm text-[#0F172A] font-medium"
                onClick={toggleSelectAll}
              >
                Select all
              </span>
            </label>

            <button className="bg-[#0D9488] hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
              <ShoppingCart size={15} />
              Add all to order
            </button>
          </div>

          {/* Goal cards */}
          <div className="space-y-4">
            {goalProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm border border-[#CCCCCC]/60 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Goal header */}
                <div className="bg-[#0F172A] px-4 py-3 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-teal-400" />
                    <span className="text-white text-sm font-medium">
                      {product.goalTitle}
                    </span>
                  </div>
                  <span className="text-slate-400 text-xs">
                    Recommended by{" "}
                    <span className="text-teal-400">
                      {product.recommendedBy}
                    </span>{" "}
                    &middot; {product.recommendedDate}
                  </span>
                </div>

                {/* Product body */}
                <div className="p-4 flex items-start gap-4">
                  {/* Checkbox */}
                  <div
                    className={`w-5 h-5 mt-1 rounded border-2 flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
                      selectedProducts.has(product.id)
                        ? "bg-[#0D9488] border-[#0D9488]"
                        : "border-[#CCCCCC] bg-white"
                    }`}
                    onClick={() => toggleProduct(product.id)}
                  >
                    {selectedProducts.has(product.id) && (
                      <Check size={14} className="text-white" />
                    )}
                  </div>

                  {/* Product image placeholder */}
                  <div
                    className={`w-20 h-20 lg:w-24 lg:h-24 rounded-xl ${product.iconBg} flex items-center justify-center shrink-0`}
                  >
                    {product.icon}
                  </div>

                  {/* Product details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="text-[#0F172A] font-semibold text-base">
                          {product.productName}
                        </h3>
                        <p className="text-[#999999] text-sm">
                          by {product.brand}
                        </p>
                      </div>
                      <p className="text-[#0F172A] text-lg font-bold">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 mt-2 text-xs text-[#999999]">
                      <Truck size={13} />
                      <span>
                        Est. delivery:{" "}
                        <span className="font-medium text-[#0F172A]">
                          {product.estDelivery}
                        </span>
                      </span>
                    </div>

                    {/* Badges */}
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      {product.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full ${
                            badge === "FSA/HSA Eligible"
                              ? "bg-teal-50 text-[#0D9488]"
                              : "bg-emerald-50 text-[#059669]"
                          }`}
                        >
                          {badge === "FSA/HSA Eligible" ? (
                            <Shield size={11} />
                          ) : (
                            <Check size={11} />
                          )}
                          {badge}
                        </span>
                      ))}
                    </div>

                    {/* View details link */}
                    <button className="mt-3 text-sm text-[#0D9488] hover:text-teal-700 font-medium inline-flex items-center gap-1 transition-colors">
                      View details
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* ==================== RIGHT SIDEBAR - ORDER SUMMARY ==================== */}
        {/* Mobile overlay for order sidebar */}
        {orderSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setOrderSidebarOpen(false)}
          />
        )}

        <aside
          className={`
            fixed lg:static inset-y-0 right-0 top-14 z-40 w-80 bg-white border-l border-[#CCCCCC]
            transform transition-transform duration-200 ease-in-out
            ${orderSidebarOpen ? "translate-x-0" : "translate-x-full"} lg:translate-x-0
            flex flex-col overflow-y-auto shrink-0
          `}
        >
          {/* Order header */}
          <div className="p-4 border-b border-[#CCCCCC]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart size={18} className="text-[#0D9488]" />
                <h2 className="font-semibold text-[#0F172A] text-sm">
                  In your order{" "}
                  <span className="text-[#999999] font-normal">
                    ({orderItems.length} items)
                  </span>
                </h2>
              </div>
              <button
                className="lg:hidden text-[#999999] hover:text-[#0F172A]"
                onClick={() => setOrderSidebarOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Order items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {orderItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 pb-3 border-b border-[#F1F1F1] last:border-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0F172A] truncate">
                    {item.name}
                  </p>
                  <p className="text-sm text-[#999999]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-6 h-6 rounded-md border border-[#CCCCCC] flex items-center justify-center hover:bg-[#F1F1F1] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={12} className="text-[#999999]" />
                  </button>
                  <span className="text-sm font-medium text-[#0F172A] w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-6 h-6 rounded-md border border-[#CCCCCC] flex items-center justify-center hover:bg-[#F1F1F1] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={12} className="text-[#999999]" />
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-6 h-6 rounded-md flex items-center justify-center text-[#999999] hover:text-rose-500 hover:bg-rose-50 transition-colors ml-1"
                    aria-label="Remove item"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>
            ))}

            {orderItems.length === 0 && (
              <div className="text-center py-8">
                <ShoppingCart size={32} className="text-[#CCCCCC] mx-auto mb-2" />
                <p className="text-sm text-[#999999]">Your order is empty</p>
              </div>
            )}
          </div>

          {/* Order summary footer */}
          {orderItems.length > 0 && (
            <div className="border-t border-[#CCCCCC] p-4 space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#999999]">
                  <span>Subtotal</span>
                  <span className="text-[#0F172A] font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#999999]">
                  <span>Shipping</span>
                  <span className="text-[#059669] font-medium">FREE</span>
                </div>
                <div className="border-t border-[#F1F1F1] pt-2 flex justify-between font-semibold text-[#0F172A]">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-[#0D9488] hover:bg-teal-700 text-white text-sm font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                <Lock size={14} />
                Proceed to Secure Checkout
              </button>

              <p className="text-[10px] text-center text-[#999999]">
                256-bit SSL encrypted &middot; HIPAA compliant
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
