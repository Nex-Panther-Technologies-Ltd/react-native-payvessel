/**
 * usePayvessel Hook
 *
 * A React Hook for programmatically controlling the Payvessel checkout.
 */
import type { CheckoutParams, TransactionData, PayvesselSuccessResponse, PayvesselErrorResponse } from './types';
export interface UsePayvesselOptions {
    /** Your Payvessel API key */
    apiKey: string;
    /** Called when payment is successful */
    onSuccess?: (response: PayvesselSuccessResponse) => void;
    /** Called when payment fails */
    onError?: (error: PayvesselErrorResponse) => void;
    /** Called when checkout is closed */
    onClose?: () => void;
}
export interface UsePayvesselReturn {
    /** Whether the checkout is currently visible */
    isVisible: boolean;
    /** Whether the checkout is loading */
    isLoading: boolean;
    /** Current error message, if any */
    error: string | null;
    /** Transaction data from initialization */
    transactionData: TransactionData | null;
    /** Open the checkout with given parameters */
    openCheckout: (params: CheckoutParams) => void;
    /** Close the checkout */
    closeCheckout: () => void;
    /** Reset any error state */
    resetError: () => void;
    /** Props to spread on PayvesselCheckout component */
    checkoutProps: {
        visible: boolean;
        apiKey: string;
        customerEmail: string;
        customerPhoneNumber?: string;
        customerName: string;
        amount: string | number;
        currency?: string;
        channels?: string[];
        metadata?: Record<string, unknown>;
        reference?: string;
        onSuccess?: (response: PayvesselSuccessResponse) => void;
        onError?: (error: PayvesselErrorResponse) => void;
        onClose?: () => void;
    } | null;
}
/**
 * Hook for managing Payvessel checkout state
 *
 * @example
 * ```tsx
 * const { openCheckout, closeCheckout, checkoutProps } = usePayvessel({
 *   apiKey: 'YOUR_API_KEY',
 *   onSuccess: (response) => console.log('Payment successful', response),
 *   onError: (error) => console.log('Payment failed', error),
 *   onClose: () => console.log('Checkout closed'),
 * });
 *
 * // Open checkout
 * openCheckout({
 *   email: 'customer@example.com',
 *   name: 'John Doe',
 *   amount: 1000,
 * });
 *
 * // In your JSX
 * {checkoutProps && <PayvesselCheckout {...checkoutProps} />}
 * ```
 */
export declare function usePayvessel(options: UsePayvesselOptions): UsePayvesselReturn;
export default usePayvessel;
//# sourceMappingURL=usePayvessel.d.ts.map