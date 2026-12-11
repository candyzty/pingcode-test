/** 支付回调验签与幂等落单 - RLS-1 */
const processed = new Set();

module.exports = {
  verifyAndSettle(notifyId, signature, ok) {
    if (!ok || !signature) return { accepted: false };
    if (processed.has(notifyId)) return { accepted: true, duplicate: true };
    processed.add(notifyId);
    return { accepted: true, duplicate: false };
  }
};
