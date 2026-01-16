// src/components/PayHereProvider.tsx
"use client";
import { createContext, useContext, useEffect, useState } from "react";

type PayHereContextType = {
	/** True when the PayHere SDK is fully loaded */
	isLoaded: boolean;

	/** Error message if loading failed */
	error: string | null;

	/** True if an error occurred while loading */
	isError: boolean;
};

const PayHereContext = createContext<PayHereContextType | null>(null);

/**
 * Provider component that loads the PayHere SDK script
 * and exposes its loading state to the application.
 *
 * Must wrap your app before using usePayHere().
 */
export function PayHereProvider({ children }: { children: React.ReactNode }) {
	const [error, setError] = useState<string | null>(null);
	const [isLoaded, setIsLoaded] = useState(false);
	const [isError, setIsError] = useState(false);

	/**
	 * Loads the PayHere SDK script once on mount.
	 * Prevents duplicate script injection.
	 */
	useEffect(() => {
		if (typeof window === "undefined") return;

		if (window.payhere) {
			setIsLoaded(true);
			return;
		}

		if (document.getElementById("payhere-sdk")) return;

		const script = document.createElement("script");
		script.id = "payhere-sdk";
		script.src = "https://www.payhere.lk/lib/payhere.js";
		script.async = true;

		script.onload = () => setIsLoaded(true);
		script.onerror = () => {
			setIsError(true);
			setError("Failed to load PayHere SDK");
		};

		document.body.appendChild(script);

		return () => {
			script.onload = null;
			script.onerror = null;
		};
	}, []);

	return <PayHereContext.Provider value={{ isLoaded, error, isError }}>{children}</PayHereContext.Provider>;
}

/**
 * Internal hook to access PayHere context safely.
 *
 * Throws an error if used outside PayHereProvider.
 */
export function usePayHereContext() {
	const ctx = useContext(PayHereContext);
	if (!ctx) {
		throw new Error("usePayHere must be used inside PayHereProvider");
	}
	return ctx;
}
