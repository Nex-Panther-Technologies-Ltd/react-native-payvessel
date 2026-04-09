/**
 * React Native Payvessel SDK
 *
 * A React Native package for integrating Payvessel payment gateway.
 * Supports Bank Transfer and Card payments via WebView checkout.
 *
 * @packageDocumentation
 */

// Main component
export { default as PayvesselCheckout } from './PayvesselCheckout';
export { default } from './PayvesselCheckout';

// Hook
export { usePayvessel, default as usePayvesselHook } from './usePayvessel';
export type { UsePayvesselOptions, UsePayvesselReturn } from './usePayvessel';

// Types
export {
  // Enums
  PaymentStatus,
  PaymentChannel,

  // Checkout params
  type CheckoutParams,
  type CheckoutConfig,
  type PaymentInfo,

  // Customer
  type CustomerInfo,

  // Transaction data
  type TransactionData,

  // Callbacks
  type OnSuccessCallback,
  type OnErrorCallback,
  type OnCloseCallback,
  type OnSuccessfulOrderCallback,

  // Props
  type PayvesselCheckoutProps,

  // API responses
  type PayvesselSuccessResponse,
  type PayvesselErrorResponse,
  type PayvesselCloseResponse,
  type PayvesselResponse,
} from './types';

