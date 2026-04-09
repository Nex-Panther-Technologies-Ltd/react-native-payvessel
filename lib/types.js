"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentChannel = exports.PaymentStatus = void 0;
/**
 * Payment status enum
 */
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["SUCCESS"] = "success";
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["CANCELLED"] = "cancelled";
    PaymentStatus["PENDING"] = "pending";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
/**
 * Payment channels supported by Payvessel
 */
var PaymentChannel;
(function (PaymentChannel) {
    PaymentChannel["BANK_TRANSFER"] = "BANK_TRANSFER";
    PaymentChannel["CARD"] = "CARD";
})(PaymentChannel || (exports.PaymentChannel = PaymentChannel = {}));
//# sourceMappingURL=types.js.map