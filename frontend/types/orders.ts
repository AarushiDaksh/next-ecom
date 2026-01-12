export type Order = {
  _id: string;
  userId: string | { _id: string; name?: string; email?: string };
  items: { productId: string; title: string; price: number; qty: number }[];
  totalAmount: number;
  paymentMethod: "WALLET";
  status: "PLACED" | "CANCELLED";
  createdAt: string;
};
