"use client";

import { CATALOG, MOCK_USER, WARDROBE_MOCK } from "@/lib/mock-data";
import { AuthUser, Product, UserPreferences, WardrobeItem } from "@/lib/types";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type AuthResult = {
  success: boolean;
  message?: string;
};

type StoredAccount = {
  name: string;
  email: string;
  password: string;
  avatar: string;
};

const USERS_STORAGE_KEY = "thryft.accounts";
const SESSION_STORAGE_KEY = "thryft.session";
const ONBOARDING_STORAGE_KEY = "thryft.onboardingComplete";
const PREFERENCES_STORAGE_KEY = "thryft.preferences";

type AppState = {
  search: string;
  likedIds: string[];
  cartIds: string[];
  onboardingComplete: boolean;
  loadingDiscovery: boolean;
  authDialogOpen: boolean;
  preferences: UserPreferences;
  wardrobe: WardrobeItem[];
  user: AuthUser | null;
  setSearch: (value: string) => void;
  setLoadingDiscovery: (loading: boolean) => void;
  setAuthDialogOpen: (open: boolean) => void;
  toggleLike: (id: string) => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  savePreferences: (preferences: UserPreferences) => void;
  completeOnboarding: () => void;
  addWardrobeItem: (item: WardrobeItem) => void;
  removeWardrobeItem: (id: string) => void;
  signInWithGoogle: () => void;
  signInWithPassword: (email: string, password: string) => AuthResult;
  signUpWithPassword: (
    name: string,
    email: string,
    password: string,
  ) => AuthResult;
  signOutMock: () => void;
  wishlist: Product[];
  cart: Product[];
};

const defaultPreferences: UserPreferences = {
  occasions: ["Casual"],
  styles: ["Minimal"],
};

const AppStateContext = createContext<AppState | undefined>(undefined);

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function toAuthUser(account: StoredAccount): AuthUser {
  return {
    name: account.name,
    email: account.email,
    avatar: account.avatar,
  };
}

function parseStoredAccounts(): StoredAccount[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as StoredAccount[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveStoredAccounts(accounts: StoredAccount[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(accounts));
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState("");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === "true";
  });
  const [loadingDiscovery, setLoadingDiscovery] = useState(true);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    if (typeof window === "undefined") return defaultPreferences;

    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return defaultPreferences;

    try {
      const parsed = JSON.parse(raw) as UserPreferences;
      if (
        parsed &&
        Array.isArray(parsed.occasions) &&
        Array.isArray(parsed.styles)
      ) {
        return parsed;
      }
    } catch {
      window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
    }

    return defaultPreferences;
  });
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(WARDROBE_MOCK);
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;

    const sessionRaw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionRaw) return null;

    try {
      const session = JSON.parse(sessionRaw) as AuthUser;
      if (session?.email && session?.name) {
        return session;
      }
    } catch {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }

    return null;
  });

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [id, ...prev],
    );
  }, []);

  const addToCart = useCallback((id: string) => {
    setCartIds((prev) => (prev.includes(id) ? prev : [id, ...prev]));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartIds((prev) => prev.filter((itemId) => itemId !== id));
  }, []);

  const savePreferences = useCallback((nextPreferences: UserPreferences) => {
    setPreferences(nextPreferences);
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify(nextPreferences),
    );
  }, []);

  const completeOnboarding = useCallback(() => {
    setOnboardingComplete(true);
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "true");
  }, []);

  const addWardrobeItem = useCallback((item: WardrobeItem) => {
    setWardrobe((prev) => [item, ...prev]);
  }, []);

  const removeWardrobeItem = useCallback((id: string) => {
    setWardrobe((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const signInWithGoogle = useCallback(() => {
    setUser(MOCK_USER);
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(MOCK_USER));
    setAuthDialogOpen(false);
  }, []);

  const signInWithPassword = useCallback(
    (email: string, password: string): AuthResult => {
      const normalizedEmail = normalizeEmail(email);
      const trimmedPassword = password.trim();

      if (!normalizedEmail || !trimmedPassword) {
        return { success: false, message: "Email and password are required." };
      }

      const accounts = parseStoredAccounts();
      const account = accounts.find(
        (entry) =>
          normalizeEmail(entry.email) === normalizedEmail &&
          entry.password === trimmedPassword,
      );

      if (!account) {
        return { success: false, message: "Invalid email or password." };
      }

      const authUser = toAuthUser(account);
      setUser(authUser);
      window.localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(authUser),
      );
      setAuthDialogOpen(false);
      return { success: true };
    },
    [],
  );

  const signUpWithPassword = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const trimmedName = name.trim();
      const normalizedEmail = normalizeEmail(email);
      const trimmedPassword = password.trim();

      if (trimmedName.length < 2) {
        return {
          success: false,
          message: "Name must be at least 2 characters.",
        };
      }

      if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
        return { success: false, message: "Enter a valid email address." };
      }

      if (trimmedPassword.length < 6) {
        return {
          success: false,
          message: "Password must be at least 6 characters.",
        };
      }

      const accounts = parseStoredAccounts();
      if (
        accounts.some(
          (entry) => normalizeEmail(entry.email) === normalizedEmail,
        )
      ) {
        return {
          success: false,
          message: "An account with this email already exists.",
        };
      }

      const account: StoredAccount = {
        name: trimmedName,
        email: normalizedEmail,
        password: trimmedPassword,
        avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(trimmedName)}`,
      };

      const nextAccounts = [...accounts, account];
      saveStoredAccounts(nextAccounts);

      const authUser = toAuthUser(account);
      setUser(authUser);
      window.localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(authUser),
      );
      setAuthDialogOpen(false);

      return { success: true };
    },
    [],
  );

  const signOutMock = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  }, []);

  const wishlist = useMemo(
    () => CATALOG.filter((product) => likedIds.includes(product.id)),
    [likedIds],
  );

  const cart = useMemo(
    () => CATALOG.filter((product) => cartIds.includes(product.id)),
    [cartIds],
  );

  const value = useMemo(
    () => ({
      search,
      likedIds,
      cartIds,
      onboardingComplete,
      loadingDiscovery,
      authDialogOpen,
      preferences,
      wardrobe,
      user,
      setSearch,
      setLoadingDiscovery,
      setAuthDialogOpen,
      toggleLike,
      addToCart,
      removeFromCart,
      savePreferences,
      completeOnboarding,
      addWardrobeItem,
      removeWardrobeItem,
      signInWithGoogle,
      signInWithPassword,
      signUpWithPassword,
      signOutMock,
      wishlist,
      cart,
    }),
    [
      search,
      likedIds,
      cartIds,
      onboardingComplete,
      loadingDiscovery,
      authDialogOpen,
      preferences,
      wardrobe,
      user,
      toggleLike,
      addToCart,
      removeFromCart,
      savePreferences,
      completeOnboarding,
      addWardrobeItem,
      removeWardrobeItem,
      signInWithGoogle,
      signInWithPassword,
      signUpWithPassword,
      signOutMock,
      wishlist,
      cart,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }

  return context;
}
