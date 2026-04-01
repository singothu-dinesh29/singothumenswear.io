import { useState, useEffect, FormEvent } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Search, 
  User, 
  ChevronRight, 
  Star, 
  Mail, 
  Instagram, 
  Twitter, 
  Facebook,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  isNew?: boolean;
}

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: "Premium Cotton Shirt", price: 49.99, originalPrice: 69.99, category: "Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Slim Fit Chinos", price: 59.99, category: "Jeans", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=600", isNew: true },
  { id: 3, name: "Classic White T-Shirt", price: 24.99, originalPrice: 34.99, category: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Leather Chelsea Boots", price: 129.99, category: "Accessories", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=600" },
  { id: 5, name: "Minimalist Watch", price: 89.99, originalPrice: 119.99, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600" },
  { id: 6, name: "Denim Jacket", price: 79.99, category: "Jeans", image: "https://images.unsplash.com/photo-1576871333021-69fd496573e7?auto=format&fit=crop&q=80&w=600", isNew: true },
];

const CATEGORIES = [
  { name: "Shirts", image: "https://images.unsplash.com/photo-1620012253295-c05c26feafad?auto=format&fit=crop&q=80&w=600" },
  { name: "T-Shirts", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600" },
  { name: "Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=600" },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "James Wilson", role: "Fashion Blogger", content: "The quality of the fabrics is exceptional. Finally a brand that balances style and comfort perfectly.", avatar: "https://i.pravatar.cc/150?u=james" },
  { id: 2, name: "David Chen", role: "Creative Director", content: "Minimalist design at its best. Their shirts are my go-to for every business meeting.", avatar: "https://i.pravatar.cc/150?u=david" },
  { id: 3, name: "Marcus Thorne", role: "Entrepreneur", content: "Fast shipping and great customer service. The fit is exactly as described in the size guide.", avatar: "https://i.pravatar.cc/150?u=marcus" },
];

// --- Components ---

const ProductDetail = ({ 
  product, 
  onClose, 
  onAddToCart 
}: { 
  product: Product; 
  onClose: () => void;
  onAddToCart: (p: Product, size: string, qty: number) => void;
}) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);

  const thumbnails = [
    product.image,
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=600",
  ];

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, quantity);
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-black hover:text-white transition-all shadow-md"
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-12">
          {/* Left Column: Images */}
          <div className="p-4 lg:p-12 lg:pr-0">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 mb-4 shadow-inner">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {thumbnails.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-black scale-95' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="p-8 lg:p-12 lg:pl-0 flex flex-col">
            <div className="mb-8">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">{product.category}</p>
              <h2 className="text-4xl font-bold tracking-tighter mb-4">{product.name}</h2>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-black">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                )}
                <div className="flex items-center gap-1 text-yellow-400 ml-auto">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold text-black">4.8</span>
                  <span className="text-xs text-gray-400 font-medium">(124 Reviews)</span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Crafted from premium sustainable cotton, this piece combines timeless style with modern comfort. 
                Perfect for layering or wearing on its own, it features a tailored fit and reinforced stitching 
                for long-lasting durability.
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold uppercase tracking-widest">Select Size</span>
                <button className="text-xs font-bold border-b border-black pb-0.5">Size Guide</button>
              </div>
              <div className="flex gap-3">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 flex items-center justify-center rounded-xl font-bold transition-all border-2 ${selectedSize === size ? 'bg-black text-white border-black shadow-lg scale-105' : 'bg-white text-black border-gray-100 hover:border-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                >
                  +
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl active:scale-95"
              >
                Add to Bag
              </button>
            </div>

            {/* Reviews Section Preview */}
            <div className="border-t border-gray-100 pt-8">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Recent Reviews</h3>
              <div className="space-y-6">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-10 h-10 rounded-full grayscale" alt="User" referrerPolicy="no-referrer" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold">User {i}</span>
                        <div className="flex text-yellow-400 scale-75 origin-left">
                          {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Excellent quality and fast shipping. The fit is perfect and the material feels very high-end.
                      </p>
                    </div>
                  </div>
                ))}
                <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                  View All 124 Reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemove, 
  onUpdateQty,
  onCheckout
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[];
  onRemove: (id: number, size: string) => void;
  onUpdateQty: (id: number, size: string, delta: number) => void;
  onCheckout: () => void;
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[120] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold tracking-tighter uppercase">Your Bag ({items.length})</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-gray-200 mb-4" />
                  <p className="text-gray-500 font-medium">Your bag is empty</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 text-sm font-bold border-b-2 border-black pb-1 uppercase tracking-widest"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 group">
                    <div className="w-24 aspect-[3/4] bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-sm font-bold text-gray-900 leading-tight pr-4">{item.name}</h3>
                          <button 
                            onClick={() => onRemove(item.id, item.selectedSize)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Size: {item.selectedSize}</p>
                        <p className="text-sm font-bold">${item.price}</p>
                      </div>
                      <div className="flex items-center bg-gray-50 rounded-lg w-fit p-0.5 border border-gray-100">
                        <button 
                          onClick={() => onUpdateQty(item.id, item.selectedSize, -1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors text-xs"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, item.selectedSize, 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Subtotal</span>
                  <span className="text-lg font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-6">Shipping and taxes calculated at checkout</p>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl active:scale-95"
                >
                  Checkout Now
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Checkout = ({ 
  items, 
  onBack, 
  onSuccess 
}: { 
  items: CartItem[]; 
  onBack: () => void;
  onSuccess: () => void;
}) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-8 hover:opacity-70 transition-opacity"
        >
          <ArrowRight size={16} className="rotate-180" /> Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Forms */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping Details */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold tracking-tighter uppercase mb-8">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">First Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Last Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Address</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">City</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Postal Code</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold tracking-tighter uppercase mb-8">Payment Method</h2>
                <div className="space-y-4">
                  {[
                    { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                    { id: 'upi', label: 'UPI / Digital Wallet', icon: '📱' },
                    { id: 'cod', label: 'Cash on Delivery', icon: '💵' }
                  ].map((method) => (
                    <label 
                      key={method.id}
                      className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-black bg-gray-50' : 'border-gray-50 hover:border-gray-200'}`}
                    >
                      <div className="flex items-center gap-4">
                        <input 
                          type="radio" 
                          name="payment" 
                          className="hidden" 
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id)}
                        />
                        <span className="text-2xl">{method.icon}</span>
                        <span className="font-bold text-sm">{method.label}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-black' : 'border-gray-200'}`}>
                        {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                      </div>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-8 space-y-6 pt-8 border-t border-gray-100"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Card Number</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Expiry Date</label>
                        <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">CVV</label>
                        <input required type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-100 focus:border-black focus:outline-none transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full bg-black text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : `Place Order • $${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
              <h2 className="text-xl font-bold tracking-tighter uppercase mb-8">Order Summary</h2>
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xs font-bold text-gray-900 leading-tight mb-1">{item.name}</h3>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Size: {item.selectedSize} • Qty: {item.quantity}</p>
                      <p className="text-xs font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-bold">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg pt-4 border-t border-gray-100">
                  <span className="font-bold tracking-tighter uppercase">Total</span>
                  <span className="font-bold text-2xl">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onCartClick, cartCount }: { onCartClick: () => void; cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="#" className={`text-2xl font-bold tracking-tighter ${!isScrolled && 'text-white'} transition-colors duration-300`}>
            MODERN<span className="font-light">MAN</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {['Home', 'Shop', 'Categories', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`group relative text-[11px] font-bold uppercase tracking-[0.25em] transition-colors ${!isScrolled ? 'text-white' : 'text-black'}`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${!isScrolled ? 'bg-white' : 'bg-black'}`} />
            </a>
          ))}
        </div>

        {/* Icons */}
        <div className={`flex items-center space-x-6 ${!isScrolled ? 'text-white' : 'text-black'}`}>
          <button className="hover:scale-110 transition-transform duration-200"><Search size={18} strokeWidth={2.5} /></button>
          <button className="hidden sm:block hover:scale-110 transition-transform duration-200"><User size={18} strokeWidth={2.5} /></button>
          <button className="relative hover:scale-110 transition-transform duration-200">
            <ShoppingBag size={18} strokeWidth={2.5} />
            <span className={`absolute -top-2 -right-2 text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border ${!isScrolled ? 'bg-white text-black border-transparent' : 'bg-black text-white border-white'}`}>2</span>
          </button>
          <button 
            className="md:hidden hover:scale-110 transition-transform duration-200"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col space-y-8 mt-12">
              {['Home', 'Shop', 'Categories', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-3xl font-bold tracking-tighter uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start text-white">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm uppercase tracking-[0.3em] font-medium mb-4"
        >
          New Collection 2026
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8"
        >
          ESSENTIALS <br /> FOR HIM
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Shop by Category</h2>
          <div className="w-12 h-1 bg-black mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.name}
              whileHover={{ scale: 1.02 }}
              className="relative h-[400px] group overflow-hidden cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">{cat.name}</h3>
                <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-sm font-bold border-b-2 border-white pb-1">
                  Explore
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, onClick }: { product: Product; onClick: () => void }) => {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : null;

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {discount && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              New
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-white p-2.5 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors">
            <ShoppingBag size={18} />
          </button>
          <button className="bg-white p-2.5 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors">
            <Search size={18} />
          </button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <button className="w-full bg-black text-white py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors shadow-xl">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">{product.category}</p>
            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-black transition-colors">{product.name}</h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-black">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = ({ onProductClick }: { onProductClick: (p: Product) => void }) => {
  return (
    <section id="shop" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Featured Products</h2>
            <p className="text-gray-500 text-sm">Our most popular items this week</p>
          </div>
          <a href="#" className="text-sm font-bold border-b-2 border-black pb-1 flex items-center gap-2 hover:opacity-70 transition-opacity">
            View All <ArrowRight size={16} />
          </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {PRODUCTS.map(product => (
            <div key={product.id}>
              <ProductCard product={product} onClick={() => onProductClick(product)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OfferBanner = () => {
  return (
    <section className="relative h-[400px] w-full overflow-hidden bg-black">
      <img 
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1920" 
        alt="Offer Banner" 
        className="w-full h-full object-cover opacity-50"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">SEASONAL SALE</h2>
        <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl">Get up to <span className="font-bold">50% OFF</span> on all winter essentials. Limited time only.</p>
        <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-transparent hover:text-white border-2 border-white transition-all duration-300">
          Claim Offer
        </button>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">What They Say</h2>
          <div className="w-12 h-1 bg-black mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="flex flex-col items-center text-center">
              <div className="mb-6">
                <img src={t.avatar} alt={t.name} className="w-20 h-20 rounded-full grayscale hover:grayscale-0 transition-all duration-300" referrerPolicy="no-referrer" />
              </div>
              <div className="flex mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{t.content}"</p>
              <h4 className="font-bold text-lg">{t.name}</h4>
              <p className="text-xs text-gray-400 uppercase tracking-widest">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <Mail className="mx-auto mb-6 text-gray-400" size={40} />
        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-4">Join the Club</h2>
        <p className="text-gray-500 mb-8">Subscribe to receive updates, access to exclusive deals, and more.</p>
        <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 bg-white border border-gray-200 focus:outline-none focus:border-black transition-colors"
            required
          />
          <button className="bg-black text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About Section */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-tighter mb-6 block">
              MODERN<span className="font-light">MAN</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Redefining men's fashion with a focus on minimalism, quality, and timeless style. We believe in clothes that last longer than a season.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-lg hover:bg-white/10"><Instagram size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-lg hover:bg-white/10"><Twitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-lg hover:bg-white/10"><Facebook size={18} /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-gray-500">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Store Locator</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Careers</a></li>
            </ul>
          </div>
          
          {/* Customer Service */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-gray-500">Customer Service</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" /> Terms & Conditions</a></li>
            </ul>
          </div>
          
          {/* Contact Details */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-gray-500">Contact Details</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Mail size={16} /></div>
                <div>
                  <p className="text-white font-bold mb-1">Email Support</p>
                  <p>support@modernman.com</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Search size={16} /></div>
                <div>
                  <p className="text-white font-bold mb-1">Visit Us</p>
                  <p>123 Fashion Street, New York, NY 10001</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-[0.2em] gap-4">
          <p>© 2026 MODERN MAN. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <span className="hover:text-white transition-colors cursor-default">Visa</span>
            <span className="hover:text-white transition-colors cursor-default">Mastercard</span>
            <span className="hover:text-white transition-colors cursor-default">Amex</span>
            <span className="hover:text-white transition-colors cursor-default">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size) 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number, size: string) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateCartQty = (id: number, size: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    window.scrollTo(0, 0);
  };

  const handleOrderSuccess = () => {
    setOrderSuccess(true);
    setCartItems([]);
    setTimeout(() => {
      setOrderSuccess(false);
      setIsCheckoutOpen(false);
    }, 5000);
  };

  if (isCheckoutOpen) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cartItems.length} />
        
        <AnimatePresence mode="wait">
          {orderSuccess ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="min-h-screen flex flex-col items-center justify-center text-center px-4"
            >
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
                <Star size={48} fill="currentColor" />
              </div>
              <h1 className="text-4xl font-bold tracking-tighter uppercase mb-4">Order Placed!</h1>
              <p className="text-gray-500 mb-8 max-w-md">Thank you for your purchase. Your order #MM-2026-001 has been confirmed and will be shipped shortly.</p>
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="bg-black text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </motion.div>
          ) : (
            <motion.div key="checkout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Checkout 
                items={cartItems} 
                onBack={() => setIsCheckoutOpen(false)} 
                onSuccess={handleOrderSuccess}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems}
          onRemove={removeFromCart}
          onUpdateQty={updateCartQty}
          onCheckout={handleCheckout}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cartItems.length} />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts onProductClick={setSelectedProduct} />
        <OfferBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />

      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={addToCart}
          />
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQty={updateCartQty}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
