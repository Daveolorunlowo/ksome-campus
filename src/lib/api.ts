export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Fake token just to pass headers if needed, since we bypassed auth in backend
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer fake-dev-token`,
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
