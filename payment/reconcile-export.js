/** 运营侧支付对账导出 - RLS-1 */
module.exports = {
  exportReconcileRows(rows) {
    const header = 'order_id,amount,channel,status';
    const lines = rows.map((r) => [r.orderId, r.amount, r.channel, r.status].join(','));
    return [header, ...lines].join('\\n');
  }
};
