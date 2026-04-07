// Utility Types
type ID = string | number;
type Timestamp = string | number | Date;
type Maybe<T> = T | null | undefined;

// Core Types
type User = {
  id: ID;
  name: string;
  email: string;
  age?: number;
  address?: string;
  isActive: boolean;
  createdAt?: Timestamp;
};

type ProfileData = {
  userId: ID;
  bio: string;
  avatar?: string;
  followers: number;
  following: number;
  posts: number;
};

type ApiResponse<T> = {
  data: T;
  status: number;
  message?: string;
  error?: string;
};

type Post = {
  id: ID;
  title: string;
  content: string;
  author: ID;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  tags?: string[];
  likes: number;
  comments: number;
};

type Comment = {
  id: ID;
  postId: ID;
  userId: ID;
  content: string;
  createdAt: Timestamp;
  likes: number;
};

type Notification = {
  id: ID;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: Timestamp;
  userId: ID;
};

type Privacy = {
  isPublic: boolean;
  showEmail: boolean;
  showAge: boolean;
};

type Settings = {
  theme: string;
  language: string;
  notifications: boolean;
  privacy: Privacy;
};

type UserStats = {
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  totalFollowers: number;
  joinedAt?: Timestamp;
};

type DashboardData = {
  user: User;
  profile: Maybe<ProfileData>;
  stats: UserStats;
  recentPosts: Post[];
  notifications: Notification[];
};

type PaginatedResult<T> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
};

type LoginPayload = {
  email: string;
  password: string;
};

type AuthToken = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

// API Base
const BASE_URL = "https://jsonplaceholder.typicode.com";

// API Functions
async function fetchUser(id: ID): Promise<User> {
  const res = await fetch(`${BASE_URL}/users/${id}`);
  return res.json();
}

async function fetchUserPosts(userId: ID): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  const posts = await res.json();

  // Ensure proper structure
  return posts.map((p: any) => ({
    id: p.id,
    title: p.title,
    content: p.body,
    author: p.userId,
    createdAt: new Date(),
    likes: p.likes ?? 0,
    comments: 0,
  }));
}

async function fetchPostComments(postId: ID): Promise<Comment[]> {
  const res = await fetch(`${BASE_URL}/posts/${postId}/comments`);
  const comments = await res.json();

  return comments.map((c: any) => ({
    id: c.id,
    postId: c.postId,
    userId: c.email,
    content: c.body,
    createdAt: new Date(),
    likes: 0,
  }));
}

async function updateProfile(
  userId: ID,
  data: Partial<User & ProfileData>
): Promise<User> {
  const res = await fetch(`${BASE_URL}/users/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

async function login(payload: LoginPayload): Promise<AuthToken> {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return res.json();
}

// Business Logic
async function loadDashboard(userId: ID): Promise<DashboardData> {
  const user = await fetchUser(userId);
  const posts = await fetchUserPosts(userId);

  const stats: UserStats = {
    totalPosts: posts.length,
    totalLikes: posts.reduce((acc, post) => acc + (post.likes || 0), 0),
    totalComments: 0,
    totalFollowers: 0,
    joinedAt: user.createdAt,
  };

  return {
    user,
    profile: null,
    stats,
    recentPosts: posts.slice(0, 5),
    notifications: [],
  };
}

async function handleUpdateProfile(
  userId: ID,
  formData: Partial<User & ProfileData>
): Promise<User> {
  return updateProfile(userId, formData);
}

async function loadCommentSection(postId: ID): Promise<Comment[]> {
  return fetchPostComments(postId);
}

function formatUserStats(stats: UserStats) {
  return {
    posts: stats.totalPosts,
    likes: stats.totalLikes,
    comments: stats.totalComments,
    followers: stats.totalFollowers,
    joined: stats.joinedAt
      ? new Date(stats.joinedAt).toLocaleDateString()
      : "N/A",
  };
}

function buildNotification(
  type: string,
  message: string,
  userId: ID
): Notification {
  return {
    id: Math.random().toString(),
    type,
    message,
    isRead: false,
    createdAt: Date.now(),
    userId,
  };
}

function paginate<T>(
  data: T[],
  page: number,
  limit: number
): PaginatedResult<T> {
  const start = page * limit;
  const end = start + limit;

  return {
    data: data.slice(start, end),
    page,
    limit,
    total: data.length,
    hasMore: end < data.length,
  };
}