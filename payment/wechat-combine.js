/** 微信合单支付主流程 - RLS-1 */
module.exports = {
  createCombineOrder(payload) {
    return { orderId: payload.orderId, channel: 'wechat_combine', status: 'created' };
  }
};
