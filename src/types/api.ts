export type PaymentMethod = "mobile-money" | "card" | "bank-transfer" | "cash" | "comp";
export type MobileMoneyNetwork = "mtn" | "vodafone" | "airteltigo";

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  sold: number;
  perks: string[];
  saleStart?: string;
  saleEnd?: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "draft" | "published" | "sold-out" | "completed";
  featured: boolean;
  city: string;
  venue: string;
  address: string;
  date: string;
  time: string;
  doorsOpen?: string;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  organizerName: string;
  organizerEmail: string;
  sponsor?: string;
  capacity: number;
  ticketTiers: TicketTier[];
  stats: {
    totalSold: number;
    available: number;
    minPrice: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface OrderItem {
  ticketTierId: string;
  ticketName: string;
  quantity: number;
  unitPrice: number;
}

export interface IssuedTicket {
  code: string;
  payload: string;
  ticketName: string;
  attendeeName: string;
  attendeeEmail: string;
  status: "valid" | "checked-in" | "cancelled";
  checkedInAt?: string;
}

export interface Order {
  id?: string;
  _id?: string;
  reference: string;
  event: {
    id: string;
    title: string;
    date: string;
    time: string;
    venue: string;
    city: string;
    image: string;
  };
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: OrderItem[];
  tickets: IssuedTicket[];
  subtotal: number;
  serviceFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  payment: {
    provider?: string;
    mobile?: string;
    network?: string;
    source?: string;
    clientReference?: string;
    providerOrderReference?: string;
    providerStatus?: string;
    providerMessage?: string;
    pollAttempts?: number;
    lastPolledAt?: string;
    initiatedAt?: string;
    completedAt?: string;
  };
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface DashboardSummary {
  stats: {
    totalEvents: number;
    publishedEvents: number;
    grossRevenue: number;
    ticketsSold: number;
    checkedIn: number;
    activeCities: number;
  };
  recentOrders: Order[];
  topEvents: Array<{
    id: string;
    title: string;
    city: string;
    status: string;
    sold: number;
    revenue: number;
  }>;
}

export interface EventDashboard {
  event: EventItem;
  stats: {
    capacity: number;
    totalSold: number;
    available: number;
    ticketsSold: number;
    checkedIn: number;
    grossRevenue: number;
    paidOrders: number;
    totalOrders: number;
    pendingOrders: number;
    sellThrough: number;
  };
  tierStats: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    sold: number;
    available: number;
    revenue: number;
    itemsSold: number;
  }>;
  recentOrders: Order[];
  salesByDay: Array<{
    date: string;
    count: number;
    revenue: number;
  }>;
}
