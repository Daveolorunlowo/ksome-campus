export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  let token = 'fake-dev-token';
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('tradehive_auth_token');
      if (saved) token = saved;
    } catch {}
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API request failed with status ${response.status}`);
  }

  return response.json();
};

export const ordersApi = {
  create: (data: {
    orderDetails: string;
    estimatedCost: number;
    deliveryFee: number;
    pickupLocation: string;
    deliveryLandmark: string;
    paymentMethod: string;
  }) => apiClient('/orders/create', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  getOrder: (id: string) => apiClient(`/orders/${id}`),

  getPending: () => apiClient('/orders/available'),
  
  getMyHistory: () => apiClient('/orders/history'),
  
  accept: (orderId: string) => apiClient(`/orders/${orderId}/accept`, {
    method: 'PATCH'
  }),

  updateStatus: (orderId: string, status: string) => apiClient(`/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  }),
};

export const escrowApi = {
  // Initialize Paystack escrow & get 4-digit pickup code
  initialize: (orderId: string, email?: string) => 
    apiClient(`/orders/${orderId}/escrow/init`, {
      method: 'POST',
      body: JSON.stringify({ email: email || 'student@campus.edu' })
    }),

  // Seller verifies 4-digit code provided by buyer upon item handover to release payment
  verifyOtp: (orderId: string, otp: string) =>
    apiClient(`/orders/${orderId}/escrow/verify-otp`, {
      method: 'POST',
      body: JSON.stringify({ otp })
    }),

  getEscrow: (orderId: string) => 
    apiClient(`/orders/${orderId}/escrow`),
};

export const marketApi = {
  getProducts: (params?: { category?: string; location?: string; search?: string; sort?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    return apiClient(`/market/products${query ? `?${query}` : ''}`);
  },

  createProduct: (data: any) => 
    apiClient('/market/products', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  reserve: (productId: string, data: { buyerName: string; buyerPhone: string }) =>
    apiClient(`/market/products/${productId}/reserve`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  makeOffer: (data: { productId: string; buyerName: string; buyerPhone: string; offerAmount: number; message: string }) =>
    apiClient('/market/offers', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  getWanted: () => apiClient('/market/wanted'),

  createWanted: (data: any) =>
    apiClient('/market/wanted', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
};

export const authApi = {
  login: (data: { email: string; password: string }) =>
    apiClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  register: (data: {
    name: string;
    email: string;
    password: string;
    phoneNumber?: string;
    role?: 'BUYER' | 'SELLER';
    defaultHall?: string;
  }) =>
    apiClient('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
