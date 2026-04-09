# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-04-09

### Added
- Initial release of React Native Payvessel SDK
- `PayvesselCheckout` component for modal checkout
- `usePayvessel` hook for easy state management
- Support for Bank Transfer and Card payment channels
- Full TypeScript support with type declarations
- Callbacks: onSuccess, onError, onClose, onSuccessfulOrder
- Customizable header and loading states
- WebView-based checkout using existing web checkout

### Features
- Simple API matching npm `payvessel-checkout` package
- Customer details: email, phone, name
- Amount and currency configuration
- Multiple payment channels support
- Custom metadata support
- Transaction reference support
