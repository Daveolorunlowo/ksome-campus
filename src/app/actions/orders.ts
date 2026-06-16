'use server';

// Mock order checkout action
export async function createOrder(cartItems: any[], locationId: string, userId: string) {
  // In a real application, this would:
  // 1. Verify stock for each item via Prisma
  // 2. Create the order and order items in a transaction
  // 3. Update stock
  // 4. Send notifications
  
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  console.log(`Processing order for user ${userId} at location ${locationId}`);
  console.log('Items:', cartItems);

  // Return a mock order ID
  return {
    success: true,
    orderId: 'KS-' + Math.floor(1000 + Math.random() * 9000),
    message: 'Order created successfully'
  };
}
