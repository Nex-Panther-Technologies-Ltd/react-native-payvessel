"use strict";
/**
 * usePayvessel Hook
 *
 * A React Hook for programmatically controlling the Payvessel checkout.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.usePayvessel = usePayvessel;
const react_1 = require("react");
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
function usePayvessel(options) {
    const { apiKey, onSuccess, onError, onClose } = options;
    const [isVisible, setIsVisible] = (0, react_1.useState)(false);
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const [transactionData, setTransactionData] = (0, react_1.useState)(null);
    const [checkoutParams, setCheckoutParams] = (0, react_1.useState)(null);
    const openCheckout = (0, react_1.useCallback)((params) => {
        setCheckoutParams(params);
        setIsVisible(true);
        setIsLoading(true);
        setError(null);
    }, []);
    const closeCheckout = (0, react_1.useCallback)(() => {
        setIsVisible(false);
        setIsLoading(false);
        setCheckoutParams(null);
        setTransactionData(null);
        onClose?.();
    }, [onClose]);
    const resetError = (0, react_1.useCallback)(() => {
        setError(null);
    }, []);
    const handleSuccess = (0, react_1.useCallback)((response) => {
        setIsLoading(false);
        setTransactionData(response.data || null);
        onSuccess?.(response);
        closeCheckout();
    }, [onSuccess, closeCheckout]);
    const handleError = (0, react_1.useCallback)((errorResponse) => {
        setIsLoading(false);
        setError(errorResponse.message);
        onError?.(errorResponse);
    }, [onError]);
    const handleClose = (0, react_1.useCallback)(() => {
        closeCheckout();
    }, [closeCheckout]);
    const checkoutProps = checkoutParams ? {
        visible: isVisible,
        apiKey,
        customerEmail: checkoutParams.email,
        customerPhoneNumber: checkoutParams.phoneNumber,
        customerName: checkoutParams.name,
        amount: checkoutParams.amount,
        currency: checkoutParams.currency,
        channels: checkoutParams.channels,
        metadata: checkoutParams.metadata,
        reference: checkoutParams.reference,
        onSuccess: handleSuccess,
        onError: handleError,
        onClose: handleClose,
    } : null;
    return {
        isVisible,
        isLoading,
        error,
        transactionData,
        openCheckout,
        closeCheckout,
        resetError,
        checkoutProps,
    };
}
exports.default = usePayvessel;
//# sourceMappingURL=usePayvessel.js.map