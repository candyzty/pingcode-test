/** 支付失败自动重试与告警 - RLS-1 */
module.exports = {
  async retryWithAlert(fn, { max = 3, alert } = {}) {
    let lastErr;
    for (let i = 0; i < max; i++) {
      try {
        return await fn(i);
      } catch (err) {
        lastErr = err;
      }
    }
    if (typeof alert === 'function') alert(lastErr);
    throw lastErr;
  }
};
