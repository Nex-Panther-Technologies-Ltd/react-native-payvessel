/**
 * Payment status enum
 */
export declare enum PaymentStatus {
    SUCCESS = "success",
    FAILED = "failed",
    CANCELLED = "cancelled",
    PENDING = "pending"
}
/**
 * Payment channels supported by Payvessel
 */
export declare enum PaymentChannel {
    BANK_TRANSFER = "BANK_TRANSFER",
    CARD = "CARD"
}
/**
 * Checkout configuration
 */
export interface CheckoutConfig {
    /** Your Payvessel API key */
    apiKey: string;
}
/**
 * Customer information for checkout
 */
export interface CustomerInfo {
    /** Customer's email address */
    email: string;
    /** Customer's phone number */
    phoneNumber?: string;
    /** Customer's full name */
    name: string;
}
/**
 * Payment information
 */
export interface PaymentInfo {
    /** Amount to charge (as string or number) */
    amount: string | number;
    /** Currency code (default: NGN) */
    currency?: string;
    /** Payment channels to enable */
    channels?: PaymentChannel[];
    /** Custom metadata */
    metadata?: Record<string, unknown>;
    /** Unique transaction reference */
    reference?: string;
}
/**
 * Checkout parameters combining customer and payment info
 */
export interface CheckoutParams extends CustomerInfo, PaymentInfo {
}
/**
 * Transaction data returned from initialization
 */
export interface TransactionData {
    id: string;
    reference: string;
    access_code: string;
    amount: number;
    currency: string;
    customer_email: string;
    customer_name: string;
    status: string;
    [key: string]: unknown;
}
/**
 * Success response from checkout
 */
export interface PayvesselSuccessResponse {
    status: PaymentStatus.SUCCESS;
    reference?: string;
    transactionId?: string;
    accessCode?: string;
    paymentId?: string;
    data?: TransactionData | Record<string, unknown>;
}
/**
 * Error response from checkout
 */
export interface PayvesselErrorResponse {
    status: PaymentStatus.FAILED;
    message: string;
    code?: string;
}
/**
 * Close response
 */
export interface PayvesselCloseResponse {
    status: PaymentStatus.CANCELLED;
    reference?: string;
}
/**
 * Combined response type
 */
export type PayvesselResponse = PayvesselSuccessResponse | PayvesselErrorResponse | PayvesselCloseResponse;
/**
 * Callback types
 */
export type OnSuccessCallback = (response: PayvesselSuccessResponse) => void;
export type OnErrorCallback = (error: PayvesselErrorResponse) => void;
export type OnCloseCallback = () => void;
export type OnSuccessfulOrderCallback = (response: PayvesselSuccessResponse) => void;
/**
 * Props for PayvesselCheckout component
 */
export interface PayvesselCheckoutProps {
    /** Whether the checkout modal is visible */
    visible: boolean;
    /** Your Payvessel API key */
    apiKey: string;
    /** Customer's email address */
    customerEmail: string;
    /** Customer's phone number */
    customerPhoneNumber?: string;
    /** Amount to charge */
    amount: string | number;
    /** Currency code (default: NGN) */
    currency?: string;
    /** Customer's full name */
    customerName: string;
    /** Payment channels to enable (default: ['BANK_TRANSFER']) */
    channels?: PaymentChannel[] | string[];
    /** Custom metadata */
    metadata?: Record<string, unknown>;
    /** Unique transaction reference */
    reference?: string;
    /** Called when transaction is initialized successfully */
    onSuccess?: OnSuccessCallback;
    /** Called when an error occurs */
    onError?: OnErrorCallback;
    /** Called when checkout is closed */
    onClose?: OnCloseCallback;
    /** Called when payment is confirmed successful */
    onSuccessfulOrder?: OnSuccessfulOrderCallback;
    /** Show close button (default: true) */
    showCloseButton?: boolean;
    /** Close button text (default: '✕') */
    closeButtonText?: string;
    /** Loading text (default: 'Initializing checkout...') */
    loadingText?: string;
    /** Header title (default: 'Checkout') */
    headerTitle?: string;
    /** Show header (default: true) */
    showHeader?: boolean;
}
/**
 * Hook return type
 */
export interface UsePayvesselReturn {
    /** Whether checkout is visible */
    isVisible: boolean;
    /** Whether checkout is loading */
    isLoading: boolean;
    /** Current error message */
    error: string | null;
    /** Transaction data */
    transactionData: TransactionData | null;
    /** Open the checkout */
    openCheckout: (params: CheckoutParams) => void;
    /** Close the checkout */
    closeCheckout: () => void;
    /** The checkout component to render */
    CheckoutModal: React.FC;
}
//# sourceMappingURL=types.d.ts.map