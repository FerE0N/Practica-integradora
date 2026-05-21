export interface Transaction {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  amount: string;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  category: string;
}

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "TX-9021",
    user: {
      name: "Sophia Martinez",
      email: "sophia.m@example.com",
      avatar: "SM",
    },
    amount: "+$1,250.00",
    status: "Completed",
    date: "Just now",
    category: "Pro License",
  },
  {
    id: "TX-9020",
    user: {
      name: "Alex Johnson",
      email: "alex.j@example.com",
      avatar: "AJ",
    },
    amount: "+$320.00",
    status: "Completed",
    date: "10 mins ago",
    category: "Enterprise Plan",
  },
  {
    id: "TX-9019",
    user: {
      name: "Marcus Vance",
      email: "marcus.v@example.com",
      avatar: "MV",
    },
    amount: "+$89.00",
    status: "Pending",
    date: "1 hour ago",
    category: "Developer Monthly",
  },
  {
    id: "TX-9018",
    user: {
      name: "Elena Rostova",
      email: "elena.r@example.com",
      avatar: "ER",
    },
    amount: "-$45.50",
    status: "Failed",
    date: "3 hours ago",
    category: "API Overages",
  },
];
