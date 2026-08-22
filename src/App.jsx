import React, { useState, useEffect, useRef, useCallback, useId } from 'react';
import {
  Search, User, ShoppingCart, Menu as MenuIcon, X, Plus, Minus, MapPin, Clock,
  Car, UtensilsCrossed, Star, Flame, Camera, Users, MessageSquare, Play,
  ArrowRight, Check, Trash2, Apple, PlayCircle, Navigation,
} from 'lucide-react';

/* =========================================================================
   DATA
   ========================================================================= */

const CATEGORIES = ['Burgers', 'Chicken', 'Sides', 'Beverages', 'Desserts', 'Breakfast'];

const CATEGORY_ILLO = {
  Burgers: 'burger',
  Chicken: 'chicken',
  Sides: 'fries',
  Beverages: 'drink',
  Desserts: 'dessert',
  Breakfast: 'breakfast',
};
const getIllo = (category) => CATEGORY_ILLO[category] || 'burger';

const MENU_ITEMS = [
  // Burgers
  { id: 'b1', category: 'Burgers', name: 'The Double Stack', description: 'Two beef patties, melted cheese, crisp lettuce, pickles and our signature sauce.', price: 6.49, calories: 540, ingredients: ['Beef patty x2', 'American cheese', 'Lettuce', 'Pickles', 'Onion', 'Signature sauce', 'Sesame bun'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: 'Best Seller' },
  { id: 'b2', category: 'Burgers', name: 'Classic Cheeseburger', description: 'A juicy beef patty with melted cheese, ketchup, mustard, onion and pickle.', price: 3.29, calories: 300, ingredients: ['Beef patty', 'Cheese', 'Ketchup', 'Mustard', 'Onion', 'Pickle', 'Bun'], allergens: ['Gluten', 'Dairy'], tag: null },
  { id: 'b3', category: 'Burgers', name: 'Spicy Ember Burger', description: 'A fiery beef patty topped with jalapeños, pepper-jack and chipotle mayo.', price: 5.99, calories: 480, ingredients: ['Beef patty', 'Pepper-jack cheese', 'Jalapeños', 'Chipotle mayo', 'Bun'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: 'New' },
  { id: 'b4', category: 'Burgers', name: 'Bacon Deluxe Stack', description: 'Double patty, crispy bacon, cheddar and smoky BBQ sauce.', price: 6.79, calories: 590, ingredients: ['Beef patty x2', 'Bacon', 'Cheddar', 'BBQ sauce', 'Bun'], allergens: ['Gluten', 'Dairy'], tag: null },
  // Chicken
  { id: 'c1', category: 'Chicken', name: 'Crispy Chicken Classic', description: 'A crispy, juicy chicken fillet with crunchy lettuce and creamy mayo.', price: 4.29, calories: 400, ingredients: ['Chicken fillet', 'Lettuce', 'Mayo', 'Bun'], allergens: ['Gluten', 'Egg'], tag: 'Best Seller' },
  { id: 'c2', category: 'Chicken', name: 'Golden Chicken Bites (6pc)', description: 'Bite-sized crispy chicken pieces, golden fried to order.', price: 4.99, calories: 280, ingredients: ['Chicken breast', 'Breading', 'Seasoning'], allergens: ['Gluten'], tag: null },
  { id: 'c3', category: 'Chicken', name: 'Spicy Crispy Sandwich', description: 'A crispy chicken fillet with spicy seasoning and cool ranch.', price: 5.29, calories: 450, ingredients: ['Chicken fillet', 'Spicy seasoning', 'Ranch sauce', 'Bun'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: 'New' },
  { id: 'c4', category: 'Chicken', name: 'Crispy Chicken Wrap', description: 'Crispy chicken, lettuce and sauce wrapped in a soft tortilla.', price: 4.79, calories: 390, ingredients: ['Chicken fillet', 'Lettuce', 'Sauce', 'Tortilla'], allergens: ['Gluten'], tag: null },
  // Sides
  { id: 's1', category: 'Sides', name: 'Golden Fries (Medium)', description: 'Crispy on the outside, fluffy inside, salted to perfection.', price: 2.79, calories: 320, ingredients: ['Potatoes', 'Sunflower oil', 'Salt'], allergens: [], tag: 'Best Seller' },
  { id: 's2', category: 'Sides', name: 'Crispy Onion Rings', description: 'Thick-cut onions in a crunchy golden batter.', price: 3.29, calories: 350, ingredients: ['Onion', 'Batter', 'Sunflower oil'], allergens: ['Gluten'], tag: null },
  { id: 's3', category: 'Sides', name: 'Fresh Garden Salad', description: 'Crisp greens, cherry tomatoes and cucumber with your choice of dressing.', price: 3.49, calories: 120, ingredients: ['Lettuce', 'Tomato', 'Cucumber', 'Dressing'], allergens: [], tag: null },
  { id: 's4', category: 'Sides', name: 'Mozzarella Bites (5pc)', description: 'Melty mozzarella in a crispy golden coating.', price: 3.99, calories: 300, ingredients: ['Mozzarella', 'Breading'], allergens: ['Gluten', 'Dairy'], tag: null },
  // Beverages
  { id: 'v1', category: 'Beverages', name: 'Fizzy Cola (Medium)', description: 'Ice-cold cola, crisp and refreshing.', price: 1.99, calories: 210, ingredients: ['Carbonated water', 'Cola syrup'], allergens: [], tag: null },
  { id: 'v2', category: 'Beverages', name: 'Fresh Lemonade', description: 'Real-squeezed lemons with a hint of sweetness.', price: 2.29, calories: 180, ingredients: ['Lemon juice', 'Water', 'Sugar'], allergens: [], tag: null },
  { id: 'v3', category: 'Beverages', name: 'Iced Coffee Swirl', description: 'Smooth cold-brew coffee swirled with cream.', price: 2.99, calories: 190, ingredients: ['Coffee', 'Milk', 'Ice'], allergens: ['Dairy'], tag: null },
  { id: 'v4', category: 'Beverages', name: 'Sparkling Berry Fizz', description: 'A bright, bubbly berry-flavored soda.', price: 2.49, calories: 170, ingredients: ['Carbonated water', 'Berry flavoring'], allergens: [], tag: 'New' },
  // Desserts
  { id: 'e1', category: 'Desserts', name: 'Cookie Swirl Cup', description: 'Creamy soft-serve swirled with crunchy cookie pieces.', price: 3.49, calories: 510, ingredients: ['Soft-serve', 'Cookie pieces'], allergens: ['Dairy', 'Gluten'], tag: 'Best Seller' },
  { id: 'e2', category: 'Desserts', name: 'Hot Apple Pie Pocket', description: 'Warm, flaky pastry filled with spiced apple.', price: 1.99, calories: 250, ingredients: ['Pastry', 'Apple filling', 'Cinnamon'], allergens: ['Gluten'], tag: null },
  { id: 'e3', category: 'Desserts', name: 'Choco Sundae', description: 'Velvety soft-serve topped with rich chocolate sauce.', price: 2.49, calories: 330, ingredients: ['Soft-serve', 'Chocolate sauce'], allergens: ['Dairy'], tag: null },
  { id: 'e4', category: 'Desserts', name: 'Triple Chip Cookie', description: 'A warm, chewy cookie loaded with three kinds of chocolate.', price: 1.49, calories: 220, ingredients: ['Flour', 'Butter', 'Chocolate chips'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: null },
  // Breakfast
  { id: 'f1', category: 'Breakfast', name: 'Golden Pancake Stack', description: 'Fluffy pancakes with syrup and a pat of butter.', price: 4.49, calories: 590, ingredients: ['Pancake batter', 'Syrup', 'Butter'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: null },
  { id: 'f2', category: 'Breakfast', name: 'Sunrise Breakfast Sandwich', description: 'Egg, cheese and sausage on a toasted muffin.', price: 3.99, calories: 450, ingredients: ['Egg', 'Cheese', 'Sausage', 'English muffin'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: 'Best Seller' },
  { id: 'f3', category: 'Breakfast', name: 'Crispy Hash Rounds', description: 'Golden, crispy potato hash rounds.', price: 2.29, calories: 250, ingredients: ['Potato', 'Sunflower oil', 'Salt'], allergens: [], tag: null },
  { id: 'f4', category: 'Breakfast', name: 'Breakfast Burrito Wrap', description: 'Scrambled egg, cheese and potato wrapped up warm.', price: 4.29, calories: 480, ingredients: ['Egg', 'Cheese', 'Potato', 'Tortilla'], allergens: ['Gluten', 'Dairy', 'Egg'], tag: null },
];

const FEATURED_IDS = ['b1', 'c1', 's1', 'v3', 'e1', 'f2'];
const FEATURED_ITEMS = FEATURED_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id));

const DEALS = [
  { id: 'd1', badge: 'Limited Time', title: 'Double Up Deal', description: "Buy one Double Stack, get a second one free. Sharing is optional." },
  { id: 'd2', badge: 'This Week Only', title: 'Free Fries With Any Meal', description: "Order any meal combo and we'll drop a free side of Golden Fries in your bag." },
  { id: 'd3', badge: 'Weekends Only', title: 'Dessert Weekend', description: 'Get a free Cookie Swirl Cup with any order over $10, Saturday and Sunday.' },
];

const LOCATIONS = [
  { id: 'l1', name: "Archie's – Connaught Place", address: 'Connaught Place, New Delhi', distance: '1.2 km', hours: '8:00 AM – 11:00 PM', dineIn: true, driveThru: false, mapX: 28, mapY: 32 },
  { id: 'l2', name: "Archie's – Cyber City", address: 'DLF Cyber City, Gurugram', distance: '14 km', hours: '9:00 AM – 12:00 AM', dineIn: true, driveThru: true, mapX: 68, mapY: 62 },
  { id: 'l3', name: "Archie's – Saket", address: 'Saket, New Delhi', distance: '8.5 km', hours: '10:00 AM – 11:00 PM', dineIn: true, driveThru: false, mapX: 46, mapY: 78 },
  { id: 'l4', name: "Archie's – Rajouri Garden", address: 'Rajouri Garden, New Delhi', distance: '11 km', hours: '8:00 AM – 11:30 PM', dineIn: true, driveThru: true, mapX: 18, mapY: 56 },
];

/* =========================================================================
   SMALL UTILITIES
   ========================================================================= */

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function StatCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1400;
          const startTime = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(value);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl md:text-5xl text-white">{count}{suffix}</div>
      <div className="mt-2 text-white/60 text-sm md:text-base">{label}</div>
    </div>
  );
}

/* =========================================================================
   ILLUSTRATIONS + LOGO
   ========================================================================= */

function FoodIllustration({ type, className = 'w-full h-full' }) {
  const rawId = useId().replace(/:/g, '');

  if (type === 'burger') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of a burger">
        <defs>
          <linearGradient id={`bun-${rawId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4B860" />
            <stop offset="100%" stopColor="#D97C2B" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="182" rx="70" ry="12" fill="#00000014" />
        <path d="M35 140 Q35 160 65 160 H135 Q165 160 165 140 V130 H35 Z" fill={`url(#bun-${rawId})`} />
        <rect x="32" y="116" width="136" height="20" rx="10" fill="#7A4324" />
        <path d="M28 106 L172 106 L160 123 Q100 131 40 123 Z" fill="#FBC02D" />
        <path d="M30 98 Q45 86 60 98 Q75 86 90 98 Q105 86 120 98 Q135 86 150 98 Q165 86 172 98 L168 111 L32 111 Z" fill="#7CB342" />
        <circle cx="55" cy="102" r="6" fill="#E53935" />
        <circle cx="145" cy="102" r="6" fill="#E53935" />
        <path d="M40 94 Q40 48 100 46 Q160 48 160 94 Z" fill={`url(#bun-${rawId})`} />
        <circle cx="80" cy="66" r="3" fill="#FFF3D6" />
        <circle cx="100" cy="58" r="3" fill="#FFF3D6" />
        <circle cx="120" cy="66" r="3" fill="#FFF3D6" />
        <circle cx="65" cy="78" r="3" fill="#FFF3D6" />
        <circle cx="135" cy="78" r="3" fill="#FFF3D6" />
      </svg>
    );
  }

  if (type === 'chicken') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of crispy chicken bites">
        <ellipse cx="100" cy="172" rx="75" ry="13" fill="#00000014" />
        <path d="M55 130 Q35 120 40 100 Q42 82 62 80 Q72 62 92 68 Q108 55 122 70 Q140 68 145 88 Q160 92 155 112 Q158 130 138 134 Q120 148 100 138 Q78 150 55 130 Z" fill="#F2B33D" />
        <circle cx="70" cy="100" r="3" fill="#D9932A" />
        <circle cx="95" cy="88" r="3" fill="#D9932A" />
        <circle cx="120" cy="98" r="3" fill="#D9932A" />
        <circle cx="110" cy="120" r="3" fill="#D9932A" />
        <path d="M118 150 Q106 145 110 132 Q114 120 128 122 Q138 112 150 120 Q162 122 160 136 Q166 148 152 152 Q144 162 130 156 Q122 160 118 150 Z" fill="#EFA429" />
        <circle cx="128" cy="136" r="2.5" fill="#C97B15" />
        <circle cx="145" cy="132" r="2.5" fill="#C97B15" />
      </svg>
    );
  }

  if (type === 'fries') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of fries">
        <ellipse cx="100" cy="180" rx="60" ry="11" fill="#00000014" />
        <path d="M60 92 L140 92 L128 174 Q100 181 72 174 Z" fill="#E0261C" />
        <path d="M60 92 L140 92 L136 106 L64 106 Z" fill="#FFFFFF" />
        <rect x="68" y="42" width="10" height="68" rx="4" fill="#F7D060" transform="rotate(-12 73 76)" />
        <rect x="80" y="30" width="10" height="80" rx="4" fill="#F5C542" transform="rotate(-5 85 70)" />
        <rect x="93" y="22" width="10" height="88" rx="4" fill="#F7D060" />
        <rect x="106" y="30" width="10" height="80" rx="4" fill="#F5C542" transform="rotate(5 111 70)" />
        <rect x="119" y="40" width="10" height="68" rx="4" fill="#F7D060" transform="rotate(11 124 74)" />
      </svg>
    );
  }

  if (type === 'drink') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of a drink cup">
        <ellipse cx="100" cy="184" rx="55" ry="9" fill="#00000014" />
        <path d="M55 62 L145 62 L130 176 Q100 184 70 176 Z" fill="#E0261C" />
        <path d="M64 76 L136 76 L126 164 Q100 171 74 164 Z" fill="#FFFFFF" opacity="0.14" />
        <rect x="50" y="50" width="100" height="16" rx="6" fill="#AD170E" />
        <rect x="92" y="12" width="10" height="46" rx="4" fill="#EEEEEE" transform="rotate(8 97 35)" />
        <ellipse cx="100" cy="58" rx="46" ry="9" fill="#F5F5F5" />
      </svg>
    );
  }

  if (type === 'dessert') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of a soft-serve dessert cup">
        <ellipse cx="100" cy="180" rx="50" ry="9" fill="#00000014" />
        <path d="M65 112 L135 112 L118 172 Q100 179 82 172 Z" fill="#F5F5F5" stroke="#E5DFCF" strokeWidth="2" />
        <path d="M60 110 Q100 96 140 110 Q135 87 120 84 Q118 64 100 62 Q82 64 80 84 Q65 87 60 110 Z" fill="#FFFDF6" stroke="#F0E9D8" strokeWidth="2" />
        <circle cx="100" cy="56" r="7" fill="#C62828" />
        <path d="M100 56 Q108 41 118 43" stroke="#5D4037" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'breakfast') {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Illustration of a pancake stack">
        <ellipse cx="100" cy="152" rx="70" ry="15" fill="#00000014" />
        <ellipse cx="100" cy="142" rx="62" ry="15" fill="#D99A44" />
        <ellipse cx="100" cy="124" rx="62" ry="15" fill="#E3A94F" />
        <ellipse cx="100" cy="106" rx="62" ry="15" fill="#EDB85B" />
        <rect x="88" y="84" width="26" height="16" rx="4" fill="#FDE68A" />
        <path d="M60 102 Q80 114 100 102 Q120 90 140 102" stroke="#B5651D" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55" />
      </svg>
    );
  }

  return null;
}

function ArchLogo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Archie's logo">
      <rect x="0" y="0" width="48" height="48" rx="14" fill="#E0261C" />
      <path d="M12 37 V21 C12 14 16 10 19 10 C21.7 10 22.8 13 22.8 18 V37" stroke="#FFC72C" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M25.2 37 V18 C25.2 13 26.3 10 29 10 C32 10 36 14 36 21 V37" stroke="#FFC72C" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function ArchFrame({ children }) {
  const rawId = useId().replace(/:/g, '');
  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 200 220" className="w-full h-full block" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`archGrad-${rawId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFC72C" />
            <stop offset="100%" stopColor="#E0261C" />
          </linearGradient>
        </defs>
        <path d="M20,220 L20,110 A80,80 0 0 1 180,110 L180,220 Z" fill={`url(#archGrad-${rawId})`} />
      </svg>
      <div className="absolute inset-0 flex items-end justify-center pb-6 pt-12">{children}</div>
    </div>
  );
}

/* =========================================================================
   GLOBAL STYLES
   ========================================================================= */

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Manrope:wght@400;500;600;700;800&display=swap');

      :root {
        --red: #E0261C;
        --red-dark: #AD170E;
        --gold: #FFC72C;
        --gold-deep: #F0A500;
        --cream: #FFF9EE;
        --ink: #1E1712;
      }

      .font-display { font-family: 'Lilita One', ui-sans-serif, system-ui, sans-serif; letter-spacing: 0.01em; }
      .font-body { font-family: 'Manrope', ui-sans-serif, system-ui, sans-serif; }

      .bg-ink { background-color: var(--ink); }
      .bg-cream { background-color: var(--cream); }
      .bg-gold { background-color: var(--gold); }
      .text-gold { color: var(--gold); }
      .text-ink { color: var(--ink); }
      .text-accent { color: var(--red); }
      .bg-accent { background-color: var(--red); }
      .border-accent { border-color: var(--red); }
      .ring-accent:focus { box-shadow: 0 0 0 2px var(--red); }

      .btn-primary { background-color: var(--red); color: #fff; transition: background-color .25s ease, transform .25s ease, box-shadow .25s ease; }
      .btn-primary:hover { background-color: var(--red-dark); }
      .btn-dark { background-color: var(--ink); color: #fff; transition: background-color .25s ease; }
      .btn-dark:hover { background-color: #000; }
      .chip-accent { background-color: var(--red); color: #fff; }
      .chip-gold { background-color: var(--gold); color: var(--ink); }

      button:focus-visible, a:focus-visible, input:focus-visible {
        outline: 2px solid var(--red);
        outline-offset: 2px;
        border-radius: 4px;
      }

      @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-16px); } }
      .animate-float { animation: float 6s ease-in-out infinite; }
      .animate-float-slow { animation: float 9s ease-in-out infinite; }

      @keyframes scaleIn { 0% { transform: scale(0.85); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
      .animate-scale-in { animation: scaleIn 0.9s cubic-bezier(0.16,1,0.3,1) both; }

      @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .animate-fade-in { animation: fadeIn 0.4s ease-out both; }

      @keyframes modalIn { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      .animate-modal-in { animation: modalIn 0.35s cubic-bezier(0.16,1,0.3,1) both; }

      @keyframes toastIn { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      .animate-toast-in { animation: toastIn 0.3s ease-out both; }

      @keyframes slideUpFade { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      .animate-slide-up-fade { animation: slideUpFade 0.3s ease-out both; }

      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

      @media (prefers-reduced-motion: reduce) {
        .animate-float, .animate-float-slow, .animate-scale-in, .animate-fade-in,
        .animate-modal-in, .animate-toast-in, .animate-slide-up-fade { animation: none !important; }
        * { transition-duration: 0.01ms !important; }
      }
    `}</style>
  );
}

/* =========================================================================
   NAVBAR
   ========================================================================= */

function Navbar({ scrolled, cartCount, cartBump, onCartClick, onNavClick, mobileOpen, setMobileOpen }) {
  const links = [
    { label: 'Home', id: 'home' },
    { label: 'Menu', id: 'menu' },
    { label: 'Deals', id: 'deals' },
    { label: 'About', id: 'about' },
    { label: 'Locations', id: 'locations' },
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 font-body ${scrolled ? 'py-2 bg-white/90 shadow-md backdrop-blur-lg' : 'py-4 bg-white/70 backdrop-blur-md'}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <button onClick={() => onNavClick('home')} className="flex items-center gap-2 shrink-0">
          <ArchLogo className="w-9 h-9" />
          <span className="font-display text-xl text-ink">ARCHIE&rsquo;S</span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavClick(l.id)}
              className="text-sm font-semibold text-neutral-700 hover:text-accent transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button aria-label="Search menu" className="hidden sm:flex p-2 rounded-full hover:bg-neutral-100 transition-colors">
            <Search className="w-5 h-5 text-neutral-700" />
          </button>
          <button aria-label="Account" className="hidden sm:flex p-2 rounded-full hover:bg-neutral-100 transition-colors">
            <User className="w-5 h-5 text-neutral-700" />
          </button>
          <button aria-label="Open cart" onClick={onCartClick} className="relative p-2 rounded-full hover:bg-neutral-100 transition-colors">
            <ShoppingCart className={`w-5 h-5 text-neutral-700 transition-transform duration-300 ${cartBump ? 'scale-125' : 'scale-100'}`} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onNavClick('menu')}
            className="hidden md:inline-flex btn-primary items-center gap-1 font-bold px-5 py-2.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            Order Now
          </button>
          <button aria-label="Toggle navigation menu" onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-full hover:bg-neutral-100">
            {mobileOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pb-4 pt-2 flex flex-col gap-1 bg-white/95 backdrop-blur-lg">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => { onNavClick(l.id); setMobileOpen(false); }}
              className="text-left py-3 px-2 font-semibold text-neutral-800 border-b border-neutral-100"
            >
              {l.label}
            </button>
          ))}
          <button onClick={() => { onNavClick('menu'); setMobileOpen(false); }} className="btn-primary mt-3 font-bold py-3 rounded-full">
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO
   ========================================================================= */

function Hero({ onOrderClick, onExploreClick }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-cream scroll-mt-24">
      <div className="absolute top-24 left-8 w-24 h-24 rounded-full blur-xl animate-float" style={{ backgroundColor: 'rgba(255,199,44,0.4)' }} />
      <div className="absolute bottom-28 left-1/3 w-32 h-32 rounded-full blur-2xl animate-float-slow" style={{ backgroundColor: 'rgba(224,38,28,0.22)' }} />
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center w-full relative">
        <Reveal>
          <span className="chip-accent inline-flex items-center gap-2 text-xs font-bold px-4 py-1.5 rounded-full mb-6 shadow-md">
            <Flame className="w-3.5 h-3.5" /> LIMITED TIME
          </span>
          <h1 className="font-display text-6xl md:text-8xl leading-none text-ink">
            GOOD FOOD.<br /><span className="text-accent">GOOD MOOD.</span>
          </h1>
          <p className="mt-6 font-body text-lg text-neutral-600 max-w-md">Your favorites, freshly prepared and ready when you are.</p>
          <div className="mt-8 flex flex-wrap gap-4 font-body">
            <button onClick={onOrderClick} className="btn-primary font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Order Now
            </button>
            <button onClick={onExploreClick} className="bg-white hover:bg-neutral-50 border-2 border-neutral-200 text-ink font-bold px-8 py-4 rounded-full transition-all hover:-translate-y-1">
              Explore Menu
            </button>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative flex justify-center animate-scale-in">
          <div className="w-full max-w-sm" style={{ aspectRatio: '10 / 11' }}>
            <ArchFrame>
              <FoodIllustration type="burger" className="w-2/3 h-2/3" />
            </ArchFrame>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   PRODUCT CARDS
   ========================================================================= */

function TagBadge({ tag }) {
  if (!tag) return null;
  return (
    <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full z-10 ${tag === 'New' ? 'btn-dark' : 'chip-accent'}`}>
      {tag}
    </span>
  );
}

function ProductCard({ item, onAdd, onOpen }) {
  return (
    <div
      onClick={() => onOpen(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen(item); }}
      className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 border border-neutral-100 flex flex-col h-full font-body"
    >
      <div className="relative rounded-2xl flex items-center justify-center overflow-hidden mb-4" style={{ aspectRatio: '1 / 1', background: 'linear-gradient(135deg, #FFF3D6, #FFE8E0)' }}>
        <TagBadge tag={item.tag} />
        <FoodIllustration type={getIllo(item.category)} className="w-2/3 h-2/3 transition-transform duration-500 group-hover:scale-110" />
      </div>
      <h3 className="font-extrabold text-ink leading-snug">{item.name}</h3>
      <p className="text-sm text-neutral-500 mt-1 line-clamp-2 flex-1">{item.description}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="font-extrabold text-ink">${item.price.toFixed(2)}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(item); }}
          aria-label={`Add ${item.name} to cart`}
          className="btn-primary w-10 h-10 rounded-full flex items-center justify-center transition-all hover:rotate-90 active:scale-90 shadow-md"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function MenuProductCard({ item, onAdd, onOpen }) {
  return (
    <div
      onClick={() => onOpen(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen(item); }}
      className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-neutral-100 flex flex-col h-full font-body"
    >
      <div className="relative rounded-2xl flex items-center justify-center mb-4 overflow-hidden" style={{ aspectRatio: '4 / 3', background: 'linear-gradient(135deg, #FFF3D6, #FFE8E0)' }}>
        <TagBadge tag={item.tag} />
        <FoodIllustration type={getIllo(item.category)} className="w-1/2 h-1/2 transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-extrabold text-ink text-sm md:text-base leading-snug">{item.name}</h3>
        <span className="font-extrabold text-ink whitespace-nowrap text-sm md:text-base">${item.price.toFixed(2)}</span>
      </div>
      <p className="text-xs md:text-sm text-neutral-500 mt-1 line-clamp-2 flex-1">{item.description}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-neutral-400 font-medium">{item.calories} cal</span>
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(item); }}
          aria-label={`Add ${item.name} to cart`}
          className="btn-dark flex items-center gap-1 text-xs font-bold px-4 py-2 rounded-full transition-all active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   FEATURED SECTION
   ========================================================================= */

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="text-center max-w-xl mx-auto mb-12 font-body">
      <span className="text-accent font-bold text-sm tracking-widest uppercase">{eyebrow}</span>
      <h2 className="font-display text-4xl md:text-5xl text-ink mt-3">{title}</h2>
      {subtitle && <p className="text-neutral-500 mt-4">{subtitle}</p>}
    </Reveal>
  );
}

function FeaturedSection({ items, onAdd, onOpen }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading eyebrow="Crowd Pleasers" title="Fan Favorites" subtitle="The picks everyone comes back for." />
        <div className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-5 overflow-x-auto md:overflow-visible no-scrollbar pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 70} className="min-w-56 md:min-w-0">
              <ProductCard item={item} onAdd={onAdd} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MENU SECTION
   ========================================================================= */

function MenuSection({ items, activeCategory, setActiveCategory, searchQuery, setSearchQuery, onAdd, onOpen }) {
  const filtered = items.filter((item) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    }
    return item.category === activeCategory;
  });

  return (
    <section id="menu" className="py-24 bg-neutral-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading eyebrow="Full Menu" title="Explore The Menu" />

        <div className="max-w-md mx-auto mb-8 relative font-body">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search menu items..."
            aria-label="Search menu items"
            className="w-full pl-12 pr-4 py-3.5 rounded-full border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
          />
        </div>

        {!searchQuery && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-10 justify-start md:justify-center font-body">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shrink-0 ${activeCategory === cat ? 'btn-primary shadow-md' : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div key={searchQuery ? 'search' : activeCategory} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 animate-fade-in">
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-neutral-400 py-12 font-body">No items found. Try another search.</p>
          )}
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * 50, 250)}>
              <MenuProductCard item={item} onAdd={onAdd} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DEALS SECTION
   ========================================================================= */

function DealsSection({ deals, onCta }) {
  return (
    <section id="deals" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading eyebrow="Save More" title="Deals Made for You" />
        <div className="grid md:grid-cols-3 gap-6 font-body">
          {deals.map((deal, i) => (
            <Reveal key={deal.id} delay={i * 100}>
              <div className={`relative rounded-3xl overflow-hidden p-8 h-full flex flex-col justify-between min-h-72 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 ${i === 1 ? 'bg-ink' : ''}`} style={i === 1 ? {} : { background: 'linear-gradient(135deg, var(--red), var(--red-dark))' }}>
                <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
                <div className="relative">
                  <span className="chip-gold inline-block text-xs font-bold px-3 py-1 rounded-full mb-4">{deal.badge}</span>
                  <h3 className="font-display text-2xl text-white">{deal.title}</h3>
                  <p className="mt-3 text-white/80 text-sm">{deal.description}</p>
                </div>
                <button onClick={onCta} className="relative mt-6 self-start bg-white text-ink font-bold px-5 py-2.5 rounded-full text-sm hover:bg-gold transition-colors flex items-center gap-1.5">
                  Order Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ABOUT SECTION
   ========================================================================= */

function AboutSection() {
  const points = [
    'Quality ingredients, sourced with care',
    'Fast, friendly service every visit',
    'Family-friendly meals for every craving',
    'Proud to be part of your community',
  ];
  return (
    <section id="about" className="scroll-mt-24">
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-14 items-center font-body">
          <Reveal className="relative order-2 md:order-1">
            <div className="rounded-3xl flex items-center justify-center p-12" style={{ background: 'linear-gradient(135deg, #FFE8E0, #FFF3D6)' }}>
              <FoodIllustration type="burger" className="w-2/3 h-2/3" />
            </div>
            <div className="absolute -bottom-6 -right-4 md:-right-6 bg-white rounded-2xl shadow-xl p-4 md:p-5 flex items-center gap-3">
              <Star className="w-8 h-8 text-gold" style={{ fill: 'var(--gold)' }} />
              <div>
                <p className="font-extrabold text-ink leading-none">4.8/5</p>
                <p className="text-xs text-neutral-500 mt-1">Customer rating*</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="order-1 md:order-2">
            <span className="text-accent font-bold text-sm tracking-widest uppercase">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl text-ink mt-3 leading-tight">Serving smiles since day one.</h2>
            <p className="mt-5 text-neutral-600 leading-relaxed">
              We&rsquo;re obsessed with quality ingredients, fast service, and food the whole family can enjoy together.
              From our kitchen to your table in minutes &mdash; that&rsquo;s the promise, every single time.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-neutral-700">
                  <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" /> {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
      <div className="bg-ink py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-3 gap-8">
          <StatCounter value={100} suffix="+" label="Menu Items" />
          <StatCounter value={1} suffix="M+" label="Happy Customers" />
          <StatCounter value={24} suffix="/7" label="Cravings Handled" />
        </div>
        <p className="text-center text-white/30 text-xs mt-8 font-body">Demo statistics for illustrative purposes only.</p>
      </div>
    </section>
  );
}

/* =========================================================================
   APP PROMO SECTION
   ========================================================================= */

function AppPromoSection() {
  const previewItems = FEATURED_ITEMS.slice(0, 4);
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--red-dark), var(--red))' }}>
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center relative font-body">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">Your favorites.<br />One tap away.</h2>
          <p className="mt-5 text-white/80 max-w-md">Order ahead, track your food, and unlock app-only deals with the Archie&rsquo;s app.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="flex items-center gap-3 btn-dark px-5 py-3 rounded-2xl">
              <Apple className="w-7 h-7" />
              <span className="text-left leading-tight">
                <span className="block text-xs text-white/70">Download on the</span>
                <span className="block text-base font-bold -mt-0.5">App Store</span>
              </span>
            </button>
            <button className="flex items-center gap-3 btn-dark px-5 py-3 rounded-2xl">
              <PlayCircle className="w-7 h-7" />
              <span className="text-left leading-tight">
                <span className="block text-xs text-white/70">Get it on</span>
                <span className="block text-base font-bold -mt-0.5">Google Play</span>
              </span>
            </button>
          </div>
        </Reveal>
        <Reveal delay={150} className="flex justify-center">
          <div className="w-64 bg-neutral-900 rounded-3xl p-3 shadow-2xl" style={{ aspectRatio: '9 / 19' }}>
            <div className="w-full h-full bg-white rounded-3xl overflow-hidden flex flex-col">
              <div className="bg-accent p-4 flex items-center gap-2 shrink-0">
                <ArchLogo className="w-6 h-6" />
                <span className="text-white font-display text-sm">ARCHIE&rsquo;S</span>
              </div>
              <div className="flex-1 p-3 space-y-2 overflow-hidden">
                {previewItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 bg-neutral-50 rounded-xl p-2">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #FFF3D6, #FFE8E0)' }}>
                      <FoodIllustration type={getIllo(item.category)} className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-ink truncate">{item.name}</p>
                      <p className="text-xs text-neutral-400">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   LOCATIONS SECTION
   ========================================================================= */

function MapPanel({ locations, activeId, onSelect }) {
  return (
    <div className="relative w-full h-72 md:h-full rounded-3xl overflow-hidden bg-amber-50 border border-amber-100">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <rect width="400" height="300" fill="#FDF3E2" />
        <path d="M0,60 C100,90 150,40 400,80" stroke="#F0DCB4" strokeWidth="10" fill="none" />
        <path d="M0,180 C120,150 260,220 400,190" stroke="#F0DCB4" strokeWidth="14" fill="none" />
        <path d="M60,0 C90,120 40,200 80,300" stroke="#F0DCB4" strokeWidth="10" fill="none" />
        <path d="M320,0 C280,100 340,200 300,300" stroke="#F0DCB4" strokeWidth="8" fill="none" />
      </svg>
      {locations.map((loc) => (
        <button
          key={loc.id}
          onClick={() => onSelect(loc.id)}
          className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center group"
          style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%` }}
          aria-label={`Show ${loc.name}`}
        >
          <div className={`flex items-center justify-center w-9 h-9 rounded-full shadow-lg border-2 border-white transition-transform group-hover:scale-110 ${activeId === loc.id ? 'bg-accent scale-110' : 'bg-ink'}`}>
            <MapPin className="w-4 h-4 text-white" />
          </div>
        </button>
      ))}
    </div>
  );
}

function LocationsSection({ locations }) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(locations[0] ? locations[0].id : null);
  const filtered = locations.filter(
    (l) => l.name.toLowerCase().includes(query.toLowerCase()) || l.address.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <section id="locations" className="py-24 bg-neutral-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading eyebrow="Visit Us" title="Find an Archie's" />
        <div className="max-w-xl mx-auto flex gap-3 mb-10 font-body">
          <div className="relative flex-1">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by area or name..."
              aria-label="Search locations"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <button className="shrink-0 flex items-center gap-2 btn-dark px-5 rounded-full font-semibold text-sm">
            <Navigation className="w-4 h-4" /> <span className="hidden sm:inline">Near Me</span>
          </button>
        </div>
        <div className="grid md:grid-cols-5 gap-6 font-body">
          <div className="md:col-span-2">
            <MapPanel locations={locations} activeId={activeId} onSelect={setActiveId} />
          </div>
          <div className="md:col-span-3 grid sm:grid-cols-2 gap-4">
            {filtered.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveId(loc.id)}
                className={`text-left bg-white rounded-2xl p-5 border-2 transition-all hover:shadow-lg ${activeId === loc.id ? 'border-accent shadow-lg' : 'border-transparent shadow-sm'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-extrabold text-ink text-sm">{loc.name}</h3>
                  <span className="text-xs font-semibold text-neutral-400 whitespace-nowrap">{loc.distance}</span>
                </div>
                <p className="text-sm text-neutral-500 mt-1">{loc.address}</p>
                <p className="text-xs text-neutral-400 mt-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {loc.hours}
                </p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {loc.dineIn && (
                    <span className="text-xs font-bold bg-green-50 text-green-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <UtensilsCrossed className="w-3 h-3" /> Dine-in
                    </span>
                  )}
                  {loc.driveThru && (
                    <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Car className="w-3 h-3" /> Drive-thru
                    </span>
                  )}
                </div>
                <span className="btn-primary mt-4 w-full font-bold py-2.5 rounded-full text-sm inline-flex items-center justify-center">Order From Here</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  const cols = [
    { title: 'Menu', links: ['Burgers', 'Chicken', 'Sides', 'Desserts', 'Beverages'] },
    { title: 'Company', links: ['About', 'Careers', 'Contact', 'Sustainability'] },
    { title: 'Support', links: ['Help', 'FAQs', 'Terms', 'Privacy'] },
  ];
  const socials = [
    { Icon: Camera, label: 'Instagram' },
    { Icon: Users, label: 'Facebook' },
    { Icon: MessageSquare, label: 'Twitter / X' },
    { Icon: Play, label: 'YouTube' },
  ];
  return (
    <footer className="bg-neutral-950 text-neutral-400 pt-20 pb-10 font-body">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <ArchLogo className="w-9 h-9" />
              <span className="font-display text-xl text-white">ARCHIE&rsquo;S</span>
            </div>
            <p className="text-sm max-w-xs">Good food, good mood &mdash; a concept ordering experience exploring what modern fast food could feel like.</p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="w-9 h-9 rounded-full bg-white/5 hover:bg-accent flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; 2026 Archie&rsquo;s Concept. All rights reserved.</p>
          <p className="text-center md:text-right text-neutral-500">Concept website &mdash; not affiliated with or operated by McDonald&rsquo;s Corporation.</p>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   PRODUCT MODAL
   ========================================================================= */

function ProductModal({ item, onClose, onAdd }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 flex items-end sm:items-center justify-center p-0 sm:p-4 font-body" style={{ zIndex: 100 }}>
      <div onClick={onClose} className="absolute inset-0 bg-black/50 animate-fade-in" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl overflow-y-auto animate-modal-in shadow-2xl"
        style={{ maxHeight: '92vh' }}
      >
        <button onClick={onClose} aria-label="Close product details" className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-neutral-100">
          <X className="w-5 h-5" />
        </button>
        <div className="aspect-video flex items-center justify-center rounded-t-3xl" style={{ background: 'linear-gradient(135deg, #FFF3D6, #FFE8E0)' }}>
          <FoodIllustration type={getIllo(item.category)} className="w-1/2 h-1/2" />
        </div>
        <div className="p-6 md:p-8">
          {item.tag && <span className="chip-accent inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3">{item.tag}</span>}
          <h2 className="font-display text-2xl md:text-3xl text-ink">{item.name}</h2>
          <p className="text-neutral-500 mt-2">{item.description}</p>
          <div className="flex items-center gap-6 mt-4 text-sm text-neutral-500">
            <span>{item.calories} calories</span>
            <span className="font-extrabold text-ink text-lg">${item.price.toFixed(2)}</span>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-ink text-sm mb-2">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ing) => (
                <span key={ing} className="text-xs bg-neutral-100 text-neutral-600 px-3 py-1.5 rounded-full">{ing}</span>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="font-bold text-ink text-sm mb-2">Allergens</h3>
            {item.allergens.length === 0 ? (
              <p className="text-xs text-neutral-400">No listed allergens.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {item.allergens.map((a) => (
                  <span key={a} className="text-xs bg-red-50 text-accent px-3 py-1.5 rounded-full font-medium">{a}</span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-8 gap-4 flex-wrap">
            <div className="flex items-center gap-3 bg-neutral-100 rounded-full px-2 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-neutral-50">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center font-bold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-neutral-50">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => { onAdd(item, qty); onClose(); }}
              className="flex-1 btn-primary font-bold py-3.5 rounded-full transition-all hover:-translate-y-0.5 shadow-md min-w-48"
            >
              Add to Cart &middot; ${(item.price * qty).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CART PANEL
   ========================================================================= */

function CartPanel({ open, onClose, cart, updateQty, removeFromCart, subtotal, onCheckout, orderPlaced, onBrowse }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    if (open) document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 font-body ${open ? '' : 'pointer-events-none'}`} style={{ zIndex: 110 }} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-neutral-100 shrink-0">
          <h2 className="font-display text-xl text-ink flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" /> Your Cart
          </h2>
          <button onClick={onClose} aria-label="Close cart" className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
            <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center">
              <Check className="w-8 h-8 text-ink" />
            </div>
            <h3 className="font-display text-2xl text-ink">Order placed!</h3>
            <p className="text-neutral-500 text-sm">This is a concept demo, so nothing was actually charged or sent to a kitchen.</p>
            <button onClick={onClose} className="btn-primary mt-4 font-bold px-6 py-3 rounded-full">Continue Browsing</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 gap-3 py-20">
                  <ShoppingCart className="w-12 h-12 text-neutral-200" />
                  <p>Your cart&rsquo;s empty. Let&rsquo;s fix that.</p>
                  <button onClick={onBrowse} className="text-accent font-bold text-sm mt-1">Browse the menu &rarr;</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center animate-fade-in">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #FFF3D6, #FFE8E0)' }}>
                      <FoodIllustration type={getIllo(item.category)} className="w-10 h-10" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-ink truncate">{item.name}</p>
                      <p className="text-xs text-neutral-400">${item.price.toFixed(2)} each</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button onClick={() => updateQty(item.id, -1)} aria-label={`Decrease ${item.name} quantity`} className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center hover:bg-neutral-200">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} aria-label={`Increase ${item.name} quantity`} className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center hover:bg-neutral-200">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-bold text-sm text-ink">${(item.price * item.qty).toFixed(2)}</span>
                      <button onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from cart`} className="text-neutral-300 hover:text-accent transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-neutral-100 space-y-3 shrink-0">
                <div className="flex justify-between text-sm text-neutral-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm text-neutral-500"><span>Estimated tax</span><span>${(subtotal * 0.08).toFixed(2)}</span></div>
                <div className="flex justify-between font-extrabold text-ink text-lg pt-2 border-t border-neutral-100"><span>Total</span><span>${(subtotal * 1.08).toFixed(2)}</span></div>
                <button onClick={onCheckout} className="btn-primary w-full font-bold py-4 rounded-full mt-2 transition-all hover:-translate-y-0.5 shadow-md">
                  Checkout
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   TOASTS + MOBILE CART BAR
   ========================================================================= */

function ToastStack({ toasts }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex flex-col gap-2 items-center px-4 w-full sm:w-auto font-body" style={{ zIndex: 200 }}>
      {toasts.map((t) => (
        <div key={t.id} className="bg-neutral-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-xl flex items-center gap-2 animate-toast-in max-w-full">
          <Check className="w-4 h-4 text-green-400 shrink-0" /> <span className="truncate">{t.message}</span>
        </div>
      ))}
    </div>
  );
}

function MobileCartBar({ count, subtotal, onOpen }) {
  if (count === 0) return null;
  return (
    <button
      onClick={onOpen}
      className="md:hidden fixed bottom-4 left-4 right-4 z-40 btn-primary rounded-2xl shadow-2xl px-5 py-4 flex items-center justify-between animate-slide-up-fade font-body"
    >
      <span className="flex items-center gap-2 font-bold text-sm"><ShoppingCart className="w-4 h-4" /> {count} item{count > 1 ? 's' : ''}</span>
      <span className="font-bold text-sm">${subtotal.toFixed(2)} &middot; View Cart</span>
    </button>
  );
}

/* =========================================================================
   APP
   ========================================================================= */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Burgers');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!cartBump) return;
    const t = setTimeout(() => setCartBump(false), 500);
    return () => clearTimeout(t);
  }, [cartBump]);

  const addToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const addToCart = useCallback((item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + qty } : p));
      return [...prev, { id: item.id, name: item.name, price: item.price, category: item.category, qty }];
    });
    setCartBump(true);
    addToast(`Added ${item.name} to cart`);
  }, [addToast]);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.flatMap((p) => {
      if (p.id !== id) return [p];
      const nextQty = p.qty + delta;
      return nextQty <= 0 ? [] : [{ ...p, qty: nextQty }];
    }));
  }, []);

  const removeFromCart = useCallback((id) => setCart((prev) => prev.filter((p) => p.id !== id)), []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const closeCart = useCallback(() => {
    setCartOpen(false);
    setTimeout(() => setOrderPlaced(false), 300);
  }, []);

  const handleCheckout = useCallback(() => {
    setCart([]);
    setOrderPlaced(true);
    addToast('Order placed! This concept demo is not connected to real payments.');
  }, [addToast]);

  const handleBrowse = useCallback(() => {
    closeCart();
    scrollToSection('menu');
  }, [closeCart, scrollToSection]);

  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const cartCount = cart.reduce((s, p) => s + p.qty, 0);

  return (
    <div className="bg-white text-ink antialiased overflow-x-hidden font-body">
      <GlobalStyles />
      <Navbar
        scrolled={scrolled}
        cartCount={cartCount}
        cartBump={cartBump}
        onCartClick={() => setCartOpen(true)}
        onNavClick={scrollToSection}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main>
        <Hero onOrderClick={() => scrollToSection('menu')} onExploreClick={() => scrollToSection('menu')} />
        <FeaturedSection items={FEATURED_ITEMS} onAdd={addToCart} onOpen={setSelectedProduct} />
        <MenuSection
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onAdd={addToCart}
          onOpen={setSelectedProduct}
        />
        <DealsSection deals={DEALS} onCta={() => scrollToSection('menu')} />
        <AboutSection />
        <AppPromoSection />
        <LocationsSection locations={LOCATIONS} />
      </main>
      <Footer />

      <CartPanel
        open={cartOpen}
        onClose={closeCart}
        cart={cart}
        updateQty={updateQty}
        removeFromCart={removeFromCart}
        subtotal={subtotal}
        onCheckout={handleCheckout}
        orderPlaced={orderPlaced}
        onBrowse={handleBrowse}
      />
      {selectedProduct && <ProductModal item={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />}
      <ToastStack toasts={toasts} />
      <MobileCartBar count={cartCount} subtotal={subtotal} onOpen={() => setCartOpen(true)} />
    </div>
  );
}
