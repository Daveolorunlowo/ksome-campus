export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: string;
  defaultHall?: string | null;
  createdAt?: string;
}

export interface ApiOrder {
  id: string;
  userId: string;
  runnerId?: string | null;
  orderDetails: string;
  estimatedCost: number;
  deliveryFee: number;
  pickupLocation: string;
  deliveryLandmark: string;
  paymentMethod: string;
  status: string;
  escrowStatus: string;
  pickupOtp?: string | null;
  paystackRef?: string | null;
  paidAt?: string | null;
  disbursedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ApiOrderResponse {
  status: string;
  data: { order: ApiOrder };
}

interface ApiOrdersResponse {
  status: string;
  results: number;
  data: { orders: ApiOrder[] };
}

interface EscrowResponse {
  status: string;
  data: {
    pickupOtp: string;
    escrowStatus: string;
    paystackRef: string;
    order: ApiOrder;
  };
}

export const apiClient = async <T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('tradehive_auth_token');
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message = error && typeof error.message === 'string'
      ? error.message
      : `API request failed with status ${response.status}`;
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
};

export const ordersApi = {
  create: (data: {
    orderDetails: string;
    estimatedCost: number;
    deliveryFee: number;
    pickupLocation: string;
    deliveryLandmark: string;
    paymentMethod: string;
  }) => apiClient<ApiOrderResponse>('/orders/create', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  getOrder: (id: string) => apiClient<ApiOrderResponse>(`/orders/${id}`),

  getPending: () => apiClient<ApiOrdersResponse>('/orders/available'),
  
  getMyHistory: () => apiClient<ApiOrdersResponse>('/orders/history'),
  
  accept: (orderId: string) => apiClient<ApiOrderResponse>(`/orders/${orderId}/accept`, {
    method: 'PATCH'
  }),

  updateStatus: (orderId: string, status: string) => apiClient<ApiOrderResponse>(`/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  }),
};

export const escrowApi = {
  // Initialize Paystack escrow & get 4-digit pickup code
  initialize: (orderId: string, email?: string) => 
    apiClient<EscrowResponse>(`/orders/${orderId}/escrow/init`, {
      method: 'POST',
      body: JSON.stringify({ email: email || 'student@campus.edu' })
    }),

  // Seller verifies 4-digit code provided by buyer upon item handover to release payment
  verifyOtp: (orderId: string, otp: string) =>
    apiClient<{ status: string; data: { order: ApiOrder } }>(`/orders/${orderId}/escrow/verify-otp`, {
      method: 'POST',
      body: JSON.stringify({ otp })
    }),

  getEscrow: (orderId: string) => 
    apiClient<{ status: string; data: Partial<ApiOrder> & { id: string } }>(`/orders/${orderId}/escrow`),
};

export const marketApi = {
  getProducts: (params?: { category?: string; location?: string; search?: string; sort?: string }) => {
    const query = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value) query.set(key, value);
    });
    const search = query.toString();
    return apiClient(`/market/products${search ? `?${search}` : ''}`);
  },

  createProduct: (data: Record<string, unknown>) =>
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

  createWanted: (data: Record<string, unknown>) =>
    apiClient('/market/wanted', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
};

export const authApi = {
  login: (data: { email: string; password: string }) =>
    apiClient<{ token: string; data: { user: ApiUser } }>('/auth/login', {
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
  }) => apiClient<{ token: string; data: { user: ApiUser } }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  me: () => apiClient<{ data: { user: ApiUser } }>('/auth/me'),

  updateProfile: (data: {
    name: string;
    email: string;
    phoneNumber: string;
    defaultHall: string;
  }) => apiClient<{ data: { user: ApiUser } }>('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    apiClient<{ status: string; message: string }>('/auth/me/password', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deleteAccount: (data: { currentPassword: string; confirmation: 'DELETE' }) =>
    apiClient<{ status: string; message: string }>('/auth/me', {
      method: 'DELETE',
      body: JSON.stringify(data),
    }),
};
