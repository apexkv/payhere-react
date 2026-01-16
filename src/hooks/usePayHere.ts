// src/hooks/usePayHere.ts
import { usePayHereContext } from "../components/PayHereProvider";
import type { PayHereConfigType, PayHerePaymentType } from "../types";

type UsePayHereReturnType = {
	/**
	 * Starts the PayHere payment flow.
	 *
	 * @param data - Payment data required by PayHere
	 * @param config - Optional callbacks for payment events
	 */
	startPayment: (data: PayHerePaymentType, config?: PayHereConfigType) => void;

	/** Indicates whether the PayHere SDK script is loaded */
	isLoaded: boolean;

	/** Error message if the SDK failed to load */
	error: string | null;

	/** True if the SDK failed to load */
	isError: boolean;
};

/**
 * React hook to interact with the PayHere JavaScript SDK.
 *
 * This hook allows you to:
 * - Start a payment
 * - Track SDK loading state
 * - Handle payment callbacks safely per request
 *
 * Must be used inside <PayHereProvider>.
 */
export function usePayHere(): UsePayHereReturnType {
	const { error, isError, isLoaded } = usePayHereContext();

	/**
	 * Initiates the PayHere payment process.
	 *
	 * Automatically assigns and restores event callbacks
	 * to prevent conflicts between multiple hook usages.
	 */
	function startPayment(data: PayHerePaymentType, config?: PayHereConfigType) {
		if (typeof window === "undefined" || !window.payhere) {
			console.warn("PayHere SDK not loaded yet");
			return;
		}

		if (config) {
			const original = {
				onCompleted: window.payhere.onCompleted,
				onDismissed: window.payhere.onDismissed,
				onError: window.payhere.onError,
			};

			if (config.onCompleted) {
				window.payhere.onCompleted = (id) => {
					config.onCompleted?.(id);
					Object.assign(window.payhere!, original);
				};
			}

			if (config.onDismissed) {
				window.payhere.onDismissed = () => {
					config.onDismissed?.();
					Object.assign(window.payhere!, original);
				};
			}

			if (config.onError) {
				window.payhere.onError = (err) => {
					config.onError?.(err);
					Object.assign(window.payhere!, original);
				};
			}
		}

		window.payhere.startPayment(data);
	}

	return { startPayment, isLoaded, error, isError };
}
