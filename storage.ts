import { 
  type User, 
  type UpsertUser, 
  type Order, 
  type InsertOrder, 
  type UploadedFile, 
  type InsertFile,
  type Subscription,
  type InsertSubscription,
  type Payment,
  type InsertPayment,
  type ChatConversation,
  type InsertChatConversation,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByUserId(userId: string): Promise<Order[]>;
  createOrder(order: InsertOrder & { userId: string }): Promise<Order>;
  updateOrderFileCount(orderId: string, fileCount: number): Promise<void>;
  
  createFile(file: InsertFile): Promise<UploadedFile>;
  getFilesByOrderId(orderId: string): Promise<UploadedFile[]>;
  
  getUserSubscription(userId: string): Promise<Subscription | undefined>;
  createSubscription(subscription: InsertSubscription & { userId: string }): Promise<Subscription>;
  
  createPayment(payment: InsertPayment & { userId: string }): Promise<Payment>;
  
  getChatConversationsByUserId(userId: string): Promise<ChatConversation[]>;
  getChatConversation(id: string): Promise<ChatConversation | undefined>;
  createChatConversation(conversation: InsertChatConversation & { userId: string }): Promise<ChatConversation>;
  updateChatConversationTitle(id: string, title: string): Promise<void>;
  
  getChatMessagesByConversationId(conversationId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private orders: Map<string, Order>;
  private files: Map<string, UploadedFile>;
  private subscriptions: Map<string, Subscription>;
  private payments: Map<string, Payment>;
  private chatConversations: Map<string, ChatConversation>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
    this.files = new Map();
    this.subscriptions = new Map();
    this.payments = new Map();
    this.chatConversations = new Map();
    this.chatMessages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: UpsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      email: insertUser.email || null,
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      profileImageUrl: insertUser.profileImageUrl || null,
      phone: insertUser.phone || null,
      businessType: insertUser.businessType || null,
      isAdmin: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values())
      .filter(order => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createOrder(orderData: InsertOrder & { userId: string }): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...orderData,
      id,
      status: "uploaded",
      originalFilesCount: 0,
      processedFilesCount: 0,
      deliveryUrl: null,
      stylePreferences: orderData.stylePreferences || null,
      specialInstructions: orderData.specialInstructions || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderFileCount(orderId: string, fileCount: number): Promise<void> {
    const order = this.orders.get(orderId);
    if (order) {
      order.originalFilesCount = fileCount;
      order.updatedAt = new Date();
      this.orders.set(orderId, order);
    }
  }

  async createFile(fileData: InsertFile): Promise<UploadedFile> {
    const id = randomUUID();
    const file: UploadedFile = {
      ...fileData,
      id,
      isProcessed: false,
      processedFilePath: null,
      createdAt: new Date()
    };
    this.files.set(id, file);
    return file;
  }

  async getFilesByOrderId(orderId: string): Promise<UploadedFile[]> {
    return Array.from(this.files.values())
      .filter(file => file.orderId === orderId);
  }

  async getUserSubscription(userId: string): Promise<Subscription | undefined> {
    return Array.from(this.subscriptions.values())
      .find(sub => sub.userId === userId && sub.isActive);
  }

  async createSubscription(subscriptionData: InsertSubscription & { userId: string }): Promise<Subscription> {
    const id = randomUUID();
    const subscription: Subscription = {
      ...subscriptionData,
      id,
      isActive: true,
      startDate: new Date(),
      createdAt: new Date()
    };
    this.subscriptions.set(id, subscription);
    return subscription;
  }

  async createPayment(paymentData: InsertPayment & { userId: string }): Promise<Payment> {
    const id = randomUUID();
    const payment: Payment = {
      ...paymentData,
      id,
      orderId: paymentData.orderId || null,
      subscriptionId: paymentData.subscriptionId || null,
      currency: "INR",
      paymentStatus: "pending",
      razorpayPaymentId: null,
      razorpayOrderId: null,
      createdAt: new Date()
    };
    this.payments.set(id, payment);
    return payment;
  }

  async getChatConversationsByUserId(userId: string): Promise<ChatConversation[]> {
    return Array.from(this.chatConversations.values())
      .filter(conversation => conversation.userId === userId)
      .sort((a, b) => new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime());
  }

  async getChatConversation(id: string): Promise<ChatConversation | undefined> {
    return this.chatConversations.get(id);
  }

  async createChatConversation(conversationData: InsertChatConversation & { userId: string }): Promise<ChatConversation> {
    const id = randomUUID();
    const conversation: ChatConversation = {
      ...conversationData,
      id,
      title: conversationData.title || "New Conversation",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.chatConversations.set(id, conversation);
    return conversation;
  }

  async updateChatConversationTitle(id: string, title: string): Promise<void> {
    const conversation = this.chatConversations.get(id);
    if (conversation) {
      conversation.title = title;
      conversation.updatedAt = new Date();
      this.chatConversations.set(id, conversation);
    }
  }

  async getChatMessagesByConversationId(conversationId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.conversationId === conversationId)
      .sort((a, b) => new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime());
  }

  async createChatMessage(messageData: InsertChatMessage): Promise<ChatMessage> {
    // Validate that the conversation exists to prevent orphaned messages
    const conversation = this.chatConversations.get(messageData.conversationId);
    if (!conversation) {
      throw new Error(`Conversation with ID ${messageData.conversationId} does not exist`);
    }
    
    const id = randomUUID();
    const message: ChatMessage = {
      ...messageData,
      id,
      createdAt: new Date()
    };
    this.chatMessages.set(id, message);
    
    // Update conversation's updatedAt timestamp
    conversation.updatedAt = new Date();
    this.chatConversations.set(messageData.conversationId, conversation);
    
    return message;
  }
}

export const storage = new MemStorage();
