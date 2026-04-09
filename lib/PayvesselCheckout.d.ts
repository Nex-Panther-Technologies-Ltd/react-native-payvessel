import React from 'react';
import { PayvesselCheckoutProps } from './types';
/**
 * PayvesselCheckout Component
 *
 * A React Native component that displays Payvessel checkout in a WebView modal.
 * Directly calls the Payvessel API to initialize transactions.
 *
 * @example
 * ```tsx
 * <PayvesselCheckout
 *   visible={showCheckout}
 *   apiKey="YOUR_API_KEY"
 *   customerEmail="customer@example.com"
 *   customerPhoneNumber="08012345678"
 *   amount="1000"
 *   currency="NGN"
 *   customerName="John Doe"
 *   channels={['BANK_TRANSFER', 'CARD']}
 *   metadata={{ order_id: '12345' }}
 *   onSuccess={(response) => console.log('Initialized:', response)}
 *   onSuccessfulOrder={(response) => console.log('Payment confirmed:', response)}
 *   onError={(error) => console.log('Error:', error)}
 *   onClose={() => setShowCheckout(false)}
 * />
 * ```
 */
declare const PayvesselCheckout: React.FC<PayvesselCheckoutProps>;
export default PayvesselCheckout;
//# sourceMappingURL=PayvesselCheckout.d.ts.map