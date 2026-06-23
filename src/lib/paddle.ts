// Paddle Billing Integration
// 使用方法：在 Paddle Dashboard 拿到 Vendor ID 后替换下面的 YOUR_VENDOR_ID
// Sandbox: https://sandbox-vendors.paddle.com
// 正式站: https://vendors.paddle.com

const PADDLE_VENDOR_ID = 'YOUR_VENDOR_ID'; // ← 替换为你的 Paddle Vendor ID
const PADDLE_SANDBOX = true; // 测试阶段用 true，上线后改 false

export function getPaddleScriptUrl(): string {
  return 'https://cdn.paddle.com/paddle/v2/paddle.js';
}

export interface PaddlePrice {
  priceId: string;
  name: string;
  amount: string;
  currency: string;
  interval: 'month' | 'year';
}

// 价格 ID 在 Paddle Dashboard → Catalog → Products 里获取
export const PADDLE_PRICES: Record<string, PaddlePrice> = {
  basic: {
    priceId: 'pri_xxxxxxxxxxxxx', // ← 替换
    name: 'Basic',
    amount: '$5.99',
    currency: 'USD',
    interval: 'month',
  },
  pro: {
    priceId: 'pri_yyyyyyyyyyyyy', // ← 替换
    name: 'Pro',
    amount: '$12.99',
    currency: 'USD',
    interval: 'month',
  },
};

export function openPaddleCheckout(priceId: string, email: string) {
  if (typeof window === 'undefined' || !(window as any).Paddle) return;

  (window as any).Paddle.Checkout.open({
    settings: {
      vendorId: PADDLE_VENDOR_ID,
      environment: PADDLE_SANDBOX ? 'sandbox' : 'production',
    },
    items: [{ priceId, quantity: 1 }],
    customer: { email },
  });
}

// 加载 Paddle.js 脚本
export function loadPaddleScript(): Promise<void> {
  return new Promise((resolve) => {
    if ((window as any).Paddle) return resolve();
    const script = document.createElement('script');
    script.src = getPaddleScriptUrl();
    script.onload = () => resolve();
    document.head.appendChild(script);
  });
}
