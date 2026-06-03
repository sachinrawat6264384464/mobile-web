"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  brand: string;
  colors: { name: string; hex: string; image?: string }[];
  specs: {
    screen: string;
    processor: string;
    camera: string;
    battery: string;
    storage: string;
  };
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}

interface AppContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string;
  setActiveFilter: (category: string) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  
  // Compare State
  compareIds: string[];
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (isOpen: boolean) => void;
  
  // Toast State
  toasts: Toast[];
  showToast: (message: string, type?: "success" | "info" | "error") => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // New States
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("mh-theme") as "light" | "dark";
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    const savedCart = localStorage.getItem("mh-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error parsing cart", e);
      }
    }

    const savedWishlist = localStorage.getItem("mh-wishlist");
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Error parsing wishlist", e);
      }
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("mh-theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    showToast(`Switched to ${newTheme} mode`, "info");
  };

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1, color?: string) => {
    const selectedColor = color || (product.colors.length > 0 ? product.colors[0].name : undefined);
    
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      let newCart;
      if (existingItemIndex > -1) {
        newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
      } else {
        newCart = [...prevCart, { product, quantity, selectedColor }];
      }
      localStorage.setItem("mh-cart", JSON.stringify(newCart));
      return newCart;
    });
    
    showToast(`Added ${product.name} (${selectedColor || "Default"}) to cart!`, "success");
    setIsCartOpen(true); // Open cart sidebar when item is added
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const itemToRemove = prevCart.find((item) => item.product.id === productId);
      const newCart = prevCart.filter((item) => item.product.id !== productId);
      localStorage.setItem("mh-cart", JSON.stringify(newCart));
      if (itemToRemove) {
        showToast(`Removed ${itemToRemove.product.name} from cart`, "info");
      }
      return newCart;
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) => {
      const newCart = prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      localStorage.setItem("mh-cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("mh-cart");
    showToast("Cart cleared", "info");
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.includes(productId);
      let newWishlist;
      if (exists) {
        newWishlist = prevWishlist.filter((id) => id !== productId);
        showToast("Removed from wishlist", "info");
      } else {
        newWishlist = [...prevWishlist, productId];
        showToast("Added to wishlist!", "success");
      }
      localStorage.setItem("mh-wishlist", JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  // Compare Functions
  const addToCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast("Already in comparison", "info");
        return prev;
      }
      if (prev.length >= 3) {
        showToast("You can compare up to 3 devices max", "error");
        return prev;
      }
      const updated = [...prev, productId];
      showToast("Added to comparison list", "success");
      setIsCompareOpen(true);
      return updated;
    });
  };

  const removeFromCompare = (productId: string) => {
    setCompareIds((prev) => {
      const updated = prev.filter((id) => id !== productId);
      showToast("Removed from comparison", "info");
      if (updated.length === 0) {
        setIsCompareOpen(false);
      }
      return updated;
    });
  };

  const clearCompare = () => {
    setCompareIds([]);
    setIsCompareOpen(false);
    showToast("Comparison cleared", "info");
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        searchQuery,
        setSearchQuery,
        activeFilter,
        setActiveFilter,
        wishlist,
        toggleWishlist,
        
        // Compare values
        compareIds,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen,
        
        // Toast values
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
