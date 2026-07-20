import axios from "axios";
import { User, Book, BookSalesKit, ChatSession, ChatMessage, Order } from "../types";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Crucial for passing cookie-based session tokens
});

// Authentication Services
export const authService = {
  async register(name: string, email: string, password: string) {
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name,
    });
    if (error) {
      throw error;
    }
    return data;
  },

  async login(email: string, password: string) {
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });
    if (error) {
      throw error;
    }
    return data;
  },

  async googleLogin() {
    const { data, error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: typeof window !== "undefined" ? window.location.origin + "/dashboard" : "/dashboard",
    });
    if (error) {
      throw error;
    }
    return data;
  },

  async getCurrentUser(): Promise<User> {
    const session = await authClient.getSession();
    if (!session?.data?.user) {
      throw new Error("No active session found");
    }
    
    const rawUser = session.data.user as any;
    return {
      id: rawUser.id,
      name: rawUser.name,
      email: rawUser.email,
      image: rawUser.image || undefined,
      role: rawUser.role || "entrepreneur",
      createdAt: new Date(rawUser.createdAt).toISOString(),
    };
  },

  async logout() {
    await authClient.signOut();
  },

  async isAuthenticated() {
    const session = await authClient.getSession();
    return !!session?.data;
  }
};

// Book Marketplace Management Services
export const bookService = {
  async create(
    bookData: Omit<
        Book,
        "_id" | "createdAt" | "status"
    >
) {
    const response = await api.post<Book>("/books", bookData);
    return response.data;
  },

  async getAll(params?: {
    search?: string;
    category?: string;
    mine?: boolean;
    condition?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await api.get<{ books: Book[]; total: number; page: number; totalPages: number }>("/books", { params });
    return response.data.books;
  },

  async getById(id: string) {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete<{ message: string }>(`/books/${id}`);
    return response.data;
  }
};

// AI Sales & Study Guide Kit Services
export const kitService = {
  async generate(bookId: string) {
    const response = await api.post<BookSalesKit>("/kits/generate", { bookId });
    return response.data;
  },

  async getByBookId(bookId: string) {
    const response = await api.get<BookSalesKit>(`/kits/book/${bookId}`);
    return response.data;
  }
};

// Marketplace Transactions / Order Services
export const orderService = {
  async buy(bookId: string) {
    const response = await api.post<Order>("/orders", { bookId });
    return response.data;
  },

  async getPurchases() {
    const response = await api.get<Order[]>("/orders/buyer");
    return response.data;
  },

  async getSales() {
    const response = await api.get<Order[]>("/orders/seller");
    return response.data;
  }
};

// Chat Session Services
export const chatService = {
  async getSession(bookId: string) {
    const response = await api.get<ChatSession>(`/chat/${bookId}`);
    return response.data;
  },

  async sendMessage(bookId: string, message: string) {
    const response = await api.post<{ message: ChatMessage; suggestions: string[] }>(`/chat/${bookId}`, { message });
    return response.data;
  }
};

// AI Smart Recommendation Engine Services
export const recommendationService = {
  async get() {
    const response = await api.get<{
      recommendedBooks: Array<{
        title: string;
        author: string;
        category: string;
        reason: string;
        matchScore: number;
      }>;
      basedOn: {
        wishlistCount: number;
        purchasedCount: number;
        favoriteCategories: string[];
      };
      updatedAt: string;
    }>("/recommendations");
    return response.data;
  },

  async refresh() {
    const response = await api.post<{
      recommendedBooks: Array<{
        title: string;
        author: string;
        category: string;
        reason: string;
        matchScore: number;
      }>;
      basedOn: {
        wishlistCount: number;
        purchasedCount: number;
        favoriteCategories: string[];
      };
      updatedAt: string;
    }>("/recommendations/refresh");
    return response.data;
  }
};

export default api;
