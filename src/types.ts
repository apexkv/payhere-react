// src/types.ts
export type PayHerePaymentType = {
	sandbox: boolean;
	merchant_id: string;
	return_url: string;
	cancel_url: string;
	notify_url?: string;
	order_id: string;
	items: string;
	amount: string;
	currency: "LKR" | "USD" | "EUR";
	hash: string;
	first_name: string;
	last_name: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	country: string;
};

export type PayHereConfigType = {
	onCompleted?: (orderId: string) => void;
	onDismissed?: () => void;
	onError?: (error: string) => void;
};

declare global {
	interface Window {
		payhere: {
			startPayment: (data: PayHerePaymentType) => void;
			onCompleted: (orderId: string) => void;
			onDismissed: () => void;
			onError: (error: string) => void;
		};
	}
}
