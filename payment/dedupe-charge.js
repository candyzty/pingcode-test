/** 合单支付防重复扣款 - RLS-1 */
module.exports = {
  shouldCharge(idempotencyKey, ledger) {
    return !ledger.has(idempotencyKey);
  }
};
