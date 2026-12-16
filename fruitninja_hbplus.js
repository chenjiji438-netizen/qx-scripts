// Fruit Ninja Classic - Halfbrick+ 订阅状态伪装 v2
// 匹配: https://us-central1-halfbrick-plus-auth.cloudfunctions.net/queryPurchases
var body = {
  response: "ok",
  code: 200,
  message: "Purchases fetched",
  trial_available: false,
  purchases: [{
    productId: "com.halfbrick.plus.yearly",
    product_id: "com.halfbrick.plus.yearly",
    sku: "com.halfbrick.plus.yearly",
    subscriptionId: "hbplus.active",
    subscription_id: "hbplus.active",
    transactionId: "1000000000000001",
    originalTransactionId: "1000000000000001",
    status: "active",
    state: "active",
    active: true,
    isActive: true,
    is_active: true,
    autoRenewing: true,
    purchaseDate: 1700000000000,
    purchase_date: "2024-01-01T00:00:00Z",
    expiresDate: 4102444800000,
    expiryDate: 4102444800000,
    expires_date: "2099-12-31T00:00:00Z",
    expiry_date: "2099-12-31T00:00:00Z"
  }],
  products: [],
  remainingOffers: 0
};
var out = JSON.stringify(body);
try { $response.body = out; } catch (e) {}
$done({ body: out });
