// Mock data store simulating Supabase database
// Replace with real Supabase calls when API keys are configured

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "citizen" | "moderator" | "authority";
  points: number;
  level: number;
  badges: string[];
  location: string;
  joinedAt: string;
  issuesReported: number;
  issuesVerified: number;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "reported" | "verified" | "assigned" | "in_progress" | "resolved" | "closed";
  lat: number;
  lng: number;
  address: string;
  images: string[];
  userId: string;
  userName: string;
  userAvatar: string;
  upvotes: number;
  verifiedCount: number;
  aiCategory: string;
  aiConfidence: number;
  aiSeverity: string;
  aiDescription: string;
  priorityScore: number;
  department: string;
  estimatedResolution: string;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
  comments: Comment[];
}

export interface TimelineEvent {
  id: string;
  status: string;
  message: string;
  timestamp: string;
  author: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
  helpful: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "success" | "info" | "warning" | "error";
  read: boolean;
  createdAt: string;
  issueId?: string;
}

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    name: "Arjun Sharma",
    email: "arjun@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
    role: "citizen",
    points: 1240,
    level: 8,
    badges: ["Community Hero", "Problem Solver", "Top Contributor"],
    location: "Bengaluru, Karnataka",
    joinedAt: "2024-01-15T10:00:00Z",
    issuesReported: 47,
    issuesVerified: 89,
  },
  {
    id: "u2",
    name: "Priya Nair",
    email: "priya@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    role: "moderator",
    points: 2850,
    level: 15,
    badges: ["Neighborhood Guardian", "Community Hero", "Verified Expert"],
    location: "Mumbai, Maharashtra",
    joinedAt: "2023-11-20T10:00:00Z",
    issuesReported: 103,
    issuesVerified: 245,
  },
  {
    id: "u3",
    name: "Rahul Gupta",
    email: "rahul@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
    role: "citizen",
    points: 980,
    level: 6,
    badges: ["Problem Solver"],
    location: "Delhi, NCR",
    joinedAt: "2024-03-05T10:00:00Z",
    issuesReported: 32,
    issuesVerified: 54,
  },
  {
    id: "u4",
    name: "Kavitha Reddy",
    email: "kavitha@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kavitha",
    role: "authority",
    points: 450,
    level: 3,
    badges: ["Authority Member"],
    location: "Hyderabad, Telangana",
    joinedAt: "2024-02-10T10:00:00Z",
    issuesReported: 5,
    issuesVerified: 12,
  },
  {
    id: "u5",
    name: "Sanjay Patel",
    email: "sanjay@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sanjay",
    role: "citizen",
    points: 760,
    level: 5,
    badges: ["Top Contributor"],
    location: "Ahmedabad, Gujarat",
    joinedAt: "2024-04-12T10:00:00Z",
    issuesReported: 28,
    issuesVerified: 41,
  },
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: "i1",
    title: "Large pothole causing accidents",
    description: "A massive pothole on MG Road near the bus stop has been causing vehicle damage and accidents. Multiple bikes have been affected.",
    category: "Road Damage",
    severity: "critical",
    status: "in_progress",
    lat: 12.9716,
    lng: 77.5946,
    address: "MG Road, Near Trinty Circle, Bengaluru",
    images: ["https://images.unsplash.com/photo-1545154651-2e15cdbc73d0?w=600&q=80"],
    userId: "u1",
    userName: "Arjun Sharma",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
    upvotes: 247,
    verifiedCount: 34,
    aiCategory: "Pothole",
    aiConfidence: 96,
    aiSeverity: "Critical",
    aiDescription: "Large pothole detected spanning approximately 3 square meters causing significant traffic disruption and safety hazard.",
    priorityScore: 94,
    department: "BBMP Roads Division",
    estimatedResolution: "2-3 days",
    createdAt: "2024-12-20T10:30:00Z",
    updatedAt: "2024-12-21T14:00:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-20T10:30:00Z", author: "Arjun Sharma" },
      { id: "t2", status: "verified", message: "Verified by 34 community members", timestamp: "2024-12-20T11:00:00Z", author: "System" },
      { id: "t3", status: "assigned", message: "Assigned to BBMP Roads Division", timestamp: "2024-12-20T14:00:00Z", author: "Admin" },
      { id: "t4", status: "in_progress", message: "Road repair team dispatched", timestamp: "2024-12-21T09:00:00Z", author: "BBMP Roads Division" },
    ],
    comments: [
      { id: "c1", userId: "u2", userName: "Priya Nair", userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya", text: "Confirmed! Saw two bikes damaged yesterday evening.", createdAt: "2024-12-20T12:00:00Z", helpful: 12 },
      { id: "c2", userId: "u3", userName: "Rahul Gupta", userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul", text: "This has been here for weeks. Finally someone reported it!", createdAt: "2024-12-20T13:30:00Z", helpful: 8 },
    ],
  },
  {
    id: "i2",
    title: "Water pipe burst flooding the road",
    description: "A major water pipe burst near the park entrance is flooding the road and creating waterlogging. The water has been flowing for over 6 hours.",
    category: "Water Leakage",
    severity: "high",
    status: "assigned",
    lat: 12.9352,
    lng: 77.6245,
    address: "Indiranagar 100 Feet Road, Bengaluru",
    images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80"],
    userId: "u2",
    userName: "Priya Nair",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    upvotes: 156,
    verifiedCount: 21,
    aiCategory: "Water Leakage",
    aiConfidence: 91,
    aiSeverity: "High",
    aiDescription: "Significant water main break detected causing road flooding and potential infrastructure damage.",
    priorityScore: 87,
    department: "BWSSB Water Supply",
    estimatedResolution: "4-6 hours",
    createdAt: "2024-12-21T08:15:00Z",
    updatedAt: "2024-12-21T11:00:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-21T08:15:00Z", author: "Priya Nair" },
      { id: "t2", status: "verified", message: "Verified by 21 community members", timestamp: "2024-12-21T09:00:00Z", author: "System" },
      { id: "t3", status: "assigned", message: "Assigned to BWSSB Water Supply", timestamp: "2024-12-21T11:00:00Z", author: "Admin" },
    ],
    comments: [
      { id: "c1", userId: "u1", userName: "Arjun Sharma", userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun", text: "The flooding is causing traffic chaos. Needs urgent attention!", createdAt: "2024-12-21T09:30:00Z", helpful: 15 },
    ],
  },
  {
    id: "i3",
    title: "Illegal garbage dumping in residential area",
    description: "Someone has been dumping construction waste and household garbage near Plot 15, Koramangala. The pile is getting larger daily and causing health hazards.",
    category: "Garbage Dump",
    severity: "medium",
    status: "verified",
    lat: 12.9279,
    lng: 77.6271,
    address: "Koramangala 3rd Block, Bengaluru",
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"],
    userId: "u3",
    userName: "Rahul Gupta",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
    upvotes: 89,
    verifiedCount: 12,
    aiCategory: "Garbage Dump",
    aiConfidence: 88,
    aiSeverity: "Medium",
    aiDescription: "Large unauthorized garbage dump detected with mixed construction and household waste. Health hazard risk identified.",
    priorityScore: 62,
    department: "BBMP Solid Waste",
    estimatedResolution: "1-2 days",
    createdAt: "2024-12-19T15:45:00Z",
    updatedAt: "2024-12-20T10:00:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-19T15:45:00Z", author: "Rahul Gupta" },
      { id: "t2", status: "verified", message: "Verified by community members", timestamp: "2024-12-20T10:00:00Z", author: "System" },
    ],
    comments: [],
  },
  {
    id: "i4",
    title: "Streetlight not working for 2 weeks",
    description: "The streetlight at the junction of 5th Cross and 8th Main has been non-functional for 2 weeks making the area dangerous at night.",
    category: "Broken Streetlight",
    severity: "medium",
    status: "resolved",
    lat: 12.9542,
    lng: 77.5967,
    address: "5th Cross, Rajajinagar, Bengaluru",
    images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80"],
    userId: "u5",
    userName: "Sanjay Patel",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sanjay",
    upvotes: 67,
    verifiedCount: 9,
    aiCategory: "Broken Streetlight",
    aiConfidence: 78,
    aiSeverity: "Medium",
    aiDescription: "Non-functional street lighting detected creating safety hazard in residential area during night hours.",
    priorityScore: 55,
    department: "BESCOM Electrical",
    estimatedResolution: "Resolved",
    createdAt: "2024-12-10T20:00:00Z",
    updatedAt: "2024-12-18T16:00:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-10T20:00:00Z", author: "Sanjay Patel" },
      { id: "t2", status: "verified", message: "Verified by community members", timestamp: "2024-12-11T09:00:00Z", author: "System" },
      { id: "t3", status: "assigned", message: "Assigned to BESCOM Electrical", timestamp: "2024-12-12T10:00:00Z", author: "Admin" },
      { id: "t4", status: "in_progress", message: "Electrical team on-site", timestamp: "2024-12-18T14:00:00Z", author: "BESCOM Electrical" },
      { id: "t5", status: "resolved", message: "Streetlight repaired and operational", timestamp: "2024-12-18T16:00:00Z", author: "BESCOM Electrical" },
    ],
    comments: [
      { id: "c1", userId: "u1", userName: "Arjun Sharma", userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun", text: "Great! Finally fixed. Thank you BESCOM!", createdAt: "2024-12-18T17:00:00Z", helpful: 5 },
    ],
  },
  {
    id: "i5",
    title: "Open drainage causing stench and mosquitoes",
    description: "The drainage near the school has been uncovered for weeks. The stench is unbearable and mosquito breeding is a major health concern.",
    category: "Drainage Problem",
    severity: "high",
    status: "reported",
    lat: 12.9615,
    lng: 77.6412,
    address: "Domlur Layout, Bengaluru",
    images: ["https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&q=80"],
    userId: "u1",
    userName: "Arjun Sharma",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
    upvotes: 43,
    verifiedCount: 6,
    aiCategory: "Drainage Problem",
    aiConfidence: 83,
    aiSeverity: "High",
    aiDescription: "Uncovered drainage detected near educational institution. Significant public health risk from mosquito breeding.",
    priorityScore: 71,
    department: "BBMP Health & Sanitation",
    estimatedResolution: "3-5 days",
    createdAt: "2024-12-22T07:30:00Z",
    updatedAt: "2024-12-22T07:30:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-22T07:30:00Z", author: "Arjun Sharma" },
    ],
    comments: [],
  },
  {
    id: "i6",
    title: "Road cave-in due to heavy rain",
    description: "Heavy rains have caused a significant cave-in on the main road. A large section of the road has collapsed creating a dangerous situation.",
    category: "Road Damage",
    severity: "critical",
    status: "in_progress",
    lat: 12.9814,
    lng: 77.5581,
    address: "Yeshwanthpur Industrial Area, Bengaluru",
    images: ["https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80"],
    userId: "u2",
    userName: "Priya Nair",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    upvotes: 312,
    verifiedCount: 56,
    aiCategory: "Road Damage",
    aiConfidence: 97,
    aiSeverity: "Critical",
    aiDescription: "Critical road cave-in detected. Immediate closure and repair required. Emergency response recommended.",
    priorityScore: 98,
    department: "BBMP Emergency Division",
    estimatedResolution: "5-7 days",
    createdAt: "2024-12-21T18:00:00Z",
    updatedAt: "2024-12-22T08:00:00Z",
    timeline: [
      { id: "t1", status: "reported", message: "Issue reported by citizen", timestamp: "2024-12-21T18:00:00Z", author: "Priya Nair" },
      { id: "t2", status: "verified", message: "Emergency verified", timestamp: "2024-12-21T18:30:00Z", author: "System" },
      { id: "t3", status: "assigned", message: "Emergency team assigned", timestamp: "2024-12-21T19:00:00Z", author: "Admin" },
      { id: "t4", status: "in_progress", message: "Emergency barricading done, repair scheduled", timestamp: "2024-12-22T08:00:00Z", author: "BBMP Emergency Division" },
    ],
    comments: [
      { id: "c1", userId: "u3", userName: "Rahul Gupta", userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul", text: "Road is completely blocked. Traffic diverted to service road.", createdAt: "2024-12-21T19:00:00Z", helpful: 22 },
    ],
  },
];

export const ANALYTICS_DATA = {
  totalIssues: 1247,
  resolvedIssues: 891,
  resolutionRate: 71.5,
  avgResolutionTime: 3.2,
  activeIssues: 356,
  citizensEngaged: 4829,

  monthlyData: [
    { month: "Jul", reported: 89, resolved: 67 },
    { month: "Aug", reported: 112, resolved: 89 },
    { month: "Sep", reported: 134, resolved: 98 },
    { month: "Oct", reported: 156, resolved: 124 },
    { month: "Nov", reported: 178, resolved: 143 },
    { month: "Dec", reported: 203, resolved: 167 },
  ],

  categoryBreakdown: [
    { name: "Road Damage", value: 312, color: "#EF4444" },
    { name: "Garbage Dump", value: 245, color: "#F97316" },
    { name: "Water Leakage", value: 198, color: "#3B82F6" },
    { name: "Drainage", value: 167, color: "#8B5CF6" },
    { name: "Streetlight", value: 145, color: "#EAB308" },
    { name: "Other", value: 180, color: "#6B7280" },
  ],

  severityBreakdown: [
    { name: "Critical", value: 89, color: "#EF4444" },
    { name: "High", value: 234, color: "#F97316" },
    { name: "Medium", value: 567, color: "#EAB308" },
    { name: "Low", value: 357, color: "#10B981" },
  ],

  topAreas: [
    { area: "MG Road & Surroundings", issues: 89, resolved: 67 },
    { area: "Koramangala", issues: 76, resolved: 54 },
    { area: "Indiranagar", issues: 65, resolved: 51 },
    { area: "Whitefield", issues: 54, resolved: 38 },
    { area: "Rajajinagar", issues: 43, resolved: 34 },
  ],

  resolutionTrend: [
    { week: "W1", rate: 65 },
    { week: "W2", rate: 68 },
    { week: "W3", rate: 71 },
    { week: "W4", rate: 70 },
    { week: "W5", rate: 74 },
    { week: "W6", rate: 71.5 },
  ],
};

export const LEADERBOARD_DATA = {
  weekly: [
    { rank: 1, user: MOCK_USERS[1], points: 340, issues: 12, verified: 28 },
    { rank: 2, user: MOCK_USERS[0], points: 285, issues: 10, verified: 21 },
    { rank: 3, user: MOCK_USERS[4], points: 220, issues: 8, verified: 16 },
    { rank: 4, user: MOCK_USERS[2], points: 180, issues: 6, verified: 14 },
  ],
  monthly: [
    { rank: 1, user: MOCK_USERS[1], points: 1240, issues: 45, verified: 98 },
    { rank: 2, user: MOCK_USERS[0], points: 980, issues: 38, verified: 76 },
    { rank: 3, user: MOCK_USERS[4], points: 760, issues: 28, verified: 54 },
    { rank: 4, user: MOCK_USERS[2], points: 640, issues: 22, verified: 41 },
  ],
  allTime: [
    { rank: 1, user: MOCK_USERS[1], points: 2850, issues: 103, verified: 245 },
    { rank: 2, user: MOCK_USERS[0], points: 1240, issues: 47, verified: 89 },
    { rank: 3, user: MOCK_USERS[4], points: 980, issues: 32, verified: 54 },
    { rank: 4, user: MOCK_USERS[2], points: 760, issues: 28, verified: 41 },
  ],
};

export const PREDICTIVE_ZONES = [
  { id: "z1", area: "Whitefield Tech Corridor", lat: 12.9698, lng: 77.7499, riskScore: 87, riskLevel: "High", category: "Road Damage", reason: "Heavy traffic + aging infrastructure" },
  { id: "z2", area: "HSR Layout Sector 2", lat: 12.9081, lng: 77.6476, riskScore: 72, riskLevel: "High", category: "Drainage Problem", reason: "Monsoon season + low-lying area" },
  { id: "z3", area: "Hebbal Junction", lat: 13.0358, lng: 77.5970, riskScore: 64, riskLevel: "Medium", category: "Water Leakage", reason: "Old pipeline network" },
  { id: "z4", area: "BTM Layout", lat: 12.9165, lng: 77.6101, riskScore: 58, riskLevel: "Medium", category: "Garbage Dump", reason: "High density residential zone" },
];
