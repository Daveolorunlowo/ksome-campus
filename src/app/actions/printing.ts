'use server';

export interface PrintJobPayload {
  fileName: string;
  pageCount: number;
  isColor: boolean;
  bindingType: 'NONE' | 'STAPLE' | 'SPIRAL';
}

export async function calculatePrintQuote(payload: PrintJobPayload) {
  // Base price per page
  const bwPagePrice = 20;
  const colorPagePrice = 50;
  
  const pagePrice = payload.isColor ? colorPagePrice : bwPagePrice;
  let total = payload.pageCount * pagePrice;

  // Add binding cost
  if (payload.bindingType === 'SPIRAL') {
    total += 500;
  } else if (payload.bindingType === 'STAPLE') {
    total += 50;
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    success: true,
    totalCost: total,
    estimatedTime: '15 mins', // Standard prep time
    message: 'Quote generated'
  };
}
