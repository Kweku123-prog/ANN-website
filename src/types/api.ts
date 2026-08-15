export type PaymentMethod = "paystack" | "mobile-money" | "card" | "bank-transfer" | "cash" | "comp";
export type MobileMoneyNetwork = "mtn" | "vodafone" | "airteltigo";
export type EventApprovalStatus = "pending" | "approved" | "rejected";
export type EventAdmissionType = "ticket" | "registration";

export interface PaymentSession {
  provider: "paystack";
  reference: string;
  accessCode: string;
  authorizationUrl: string;
  publicKey: string;
  status: string;
}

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
  admissionType: EventAdmissionType;
  approvalStatus: EventApprovalStatus;
  approvalNotes: string;
  approvalReviewedBy: string | null;
  approvalReviewedByEmail: string;
  approvalReviewedAt: string | null;
  featured: boolean;
  city: string;
  venue: string;
  address: string;
  date: string;
  time: string;
  doorsOpen?: string;
  image: string;
  landscapeImage?: string;
  trailerVideo: string;
  gallery: string[];
  description: string;
  highlights: string[];
  organizerName: string;
  organizerEmail: string;
  organizerId?: string | null;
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

export interface SiteVideoBand {
  active: boolean;
  title: string;
  videoUrl: string;
  posterImage: string;
  embedUrl: string;
}

export interface SiteNewsItem {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  image: string;
  imageAlt: string;
  author: string;
  publishedAt: string;
  published: boolean;
}

export interface SiteContent {
  videoBand: SiteVideoBand;
  news: SiteNewsItem[];
  updatedAt: string | null;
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

export interface RegistrationFormResponses {
  fullName: string;
  gender: string;
  phone: string;
  email: string;
  occupation: string;
  institution: string;
  attendedMasterclass: string;
  attendedMasterclassList: string;
  goals: string;
}

export interface OrderRegistrationForm {
  formKey: string;
  formTitle: string;
  responses: RegistrationFormResponses;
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
  registrationForm?: OrderRegistrationForm | null;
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

export type AdminRole = string;

export interface AdminRoleDefinition {
  id: string;
  name: string;
  label: string;
  description: string;
  permissions: AdminPermission[];
  isSystem: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export type AdminPermission =
  | "events:manage"
  | "events:approve"
  | "stats:view"
  | "orders:view"
  | "tickets:scan"
  | "tickets:issue"
  | "users:view"
  | "catalog:manage"
  | "site:manage"
  | "team:manage"
  | "organizers:review";

export interface EventCategory {
  id: string;
  name: string;
  description: string;
  active: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminVenue {
  id: string;
  name: string;
  city: string;
  address: string;
  capacity: number;
  notes: string;
  active: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export type OrganizerApplicationStatus = "pending" | "approved" | "rejected";

export interface OrganizerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  description: string;
  website: string;
  city: string;
  status: OrganizerApplicationStatus;
  reviewedBy: string | null;
  reviewedByEmail: string;
  reviewedAt: string | null;
  rejectionReason: string;
  adminId: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions?: AdminPermission[];
  effectivePermissions?: AdminPermission[];
  eventScopes?: AdminEventScope[];
}

export interface AdminEventScope {
  eventId: string;
  permissions: AdminPermission[];
}

export interface AdminTeamMember extends AdminAccount {
  permissions: AdminPermission[];
  effectivePermissions: AdminPermission[];
  eventScopes: AdminEventScope[];
  invitedBy: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminInvite {
  id: string;
  email: string;
  role: AdminRole;
  permissions: AdminPermission[];
  eventScopes: AdminEventScope[];
  token?: string;
  invitedBy: string;
  invitedByEmail: string;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
  status: "pending" | "accepted" | "revoked" | "expired";
}

export type SignupRange = "today" | "week" | "month" | "year";

export interface UsersDashboard {
  stats: {
    totalUsers: number;
    newToday: number;
    newLast7: number;
    newLast30: number;
    newLastYear: number;
    activeLast30: number;
  };
  signups: {
    range: SignupRange;
    buckets: Array<{ key: string; label: string; count: number }>;
  };
  users: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string | null;
    lastActiveAt: string | null;
    ordersCount: number;
    lastOrderAt: string | null;
  }>;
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
  filters: {
    purchaseStart: string;
    purchaseEnd: string;
    eventStart: string;
    eventEnd: string;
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
  salesByDay: Array<{
    date: string;
    revenue: number;
    ticketsSold: number;
    orders: number;
    checkedIn: number;
  }>;
  eventPerformance: Array<{
    id: string;
    title: string;
    date: string;
    city: string;
    status: string;
    revenue: number;
    ticketsSold: number;
    checkedIn: number;
    capacity: number;
    available: number;
    sellThrough: number;
  }>;
  orderStatusBreakdown: Array<{
    status: "paid" | "pending" | "failed" | "refunded";
    count: number;
  }>;
  ticketStatusBreakdown: Array<{
    status: "valid" | "checked-in" | "cancelled";
    count: number;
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
  orderStatusBreakdown: Array<{
    status: "paid" | "pending" | "failed" | "refunded";
    count: number;
  }>;
  ticketStatusBreakdown: Array<{
    status: "valid" | "checked-in" | "cancelled";
    count: number;
  }>;
}
