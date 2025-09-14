import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertOrderSchema, insertFileSchema, insertChatConversationSchema, insertChatMessageSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { generateChatResponse } from "./openai";

// Configure multer for file uploads
const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Only allow image files
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple in-memory session store for testing/development only
  // In production, use a proper session store like Redis or database-backed sessions
  const sessions = new Map<string, { user: any; expires: Date }>();
  
  // Mock authentication middleware
  const requireAuth = (req: any, res: any, next: any) => {
    // Check for session cookie
    const sessionId = req.headers.cookie?.match(/sessionId=([^;]+)/)?.[1];
    
    if (sessionId && sessions.has(sessionId)) {
      const session = sessions.get(sessionId)!;
      
      // Check if session has expired
      if (session.expires > new Date()) {
        req.user = session.user;
        next();
      } else {
        // Remove expired session
        sessions.delete(sessionId);
        res.status(401).json({ error: "Session expired" });
      }
    } else {
      res.status(401).json({ error: "Unauthorized" });
    }
  };

  // Optional auth middleware (sets user if available, doesn't require it)
  const optionalAuth = (req: any, res: any, next: any) => {
    const sessionId = req.headers.cookie?.match(/sessionId=([^;]+)/)?.[1];
    
    if (sessionId && sessions.has(sessionId)) {
      const session = sessions.get(sessionId)!;
      
      // Check if session has expired
      if (session.expires > new Date()) {
        req.user = session.user;
      } else {
        // Remove expired session
        sessions.delete(sessionId);
      }
    }
    next();
  };

  // Auth routes
  app.get("/api/auth/user", requireAuth, (req: any, res) => {
    res.json(req.user);
  });

  app.get("/api/login", (req, res) => {
    // Create a mock session for testing with cryptographically secure session ID
    const sessionId = crypto.randomBytes(32).toString('hex');
    const mockUser = {
      id: "user-123",
      email: "user@example.com",
      firstName: "John",
      lastName: "Doe",
      profileImageUrl: null,
      phone: null,
      businessType: null,
      isAdmin: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    // Set session to expire in 24 hours
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    sessions.set(sessionId, { user: mockUser, expires });
    res.setHeader('Set-Cookie', `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Lax; ${process.env.NODE_ENV === 'production' ? 'Secure;' : ''}`);
    res.redirect("/?login=success");
  });

  app.get("/api/logout", (req, res) => {
    // Clear the session
    const sessionId = req.headers.cookie?.match(/sessionId=([^;]+)/)?.[1];
    if (sessionId) {
      sessions.delete(sessionId);
    }
    res.setHeader('Set-Cookie', `sessionId=; Path=/; HttpOnly; SameSite=Lax; ${process.env.NODE_ENV === 'production' ? 'Secure;' : ''} Expires=Thu, 01 Jan 1970 00:00:00 GMT`);
    res.redirect("/?logout=success");
  });

  // Categories route
  app.get("/api/categories", (req, res) => {
    const categories = [
      { id: "fashion", name: "Fashion & Clothing" },
      { id: "jewelry", name: "Jewelry & Accessories" },
      { id: "food", name: "Food & Beverages" },
      { id: "electronics", name: "Electronics & Gadgets" },
      { id: "beauty", name: "Beauty & Cosmetics" },
      { id: "general", name: "General Products" },
    ];
    res.json(categories);
  });

  // Orders routes
  app.get("/api/orders", requireAuth, async (req: any, res) => {
    try {
      const orders = await storage.getOrdersByUserId(req.user.id);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.post("/api/orders", requireAuth, async (req: any, res) => {
    try {
      const validatedData = insertOrderSchema.parse({
        ...req.body,
        userId: req.user.id,
      });

      const order = await storage.createOrder({
        ...validatedData,
        userId: req.user.id,
      });

      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid order data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
    }
  });

  app.get("/api/orders/:id", requireAuth, async (req: any, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      // Check if user owns this order
      if (order.userId !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  // File upload route
  app.post("/api/orders/:id/files", requireAuth, upload.array("files", 10), async (req: any, res) => {
    try {
      const orderId = req.params.id;
      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        return res.status(400).json({ message: "No files uploaded" });
      }

      // Verify order exists and user owns it
      const order = await storage.getOrder(orderId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      if (order.userId !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Create upload directory if it doesn't exist
      const uploadDir = path.join(process.cwd(), "uploads", orderId);
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const uploadedFiles = [];

      for (const file of files) {
        // Move file to order-specific directory
        const finalPath = path.join(uploadDir, file.originalname);
        fs.renameSync(file.path, finalPath);

        // Save file record
        const fileRecord = await storage.createFile({
          orderId,
          originalName: file.originalname,
          fileName: file.filename,
          filePath: finalPath,
          fileSize: file.size,
          mimeType: file.mimetype,
        });

        uploadedFiles.push(fileRecord);
      }

      // Update order with file count
      await storage.updateOrderFileCount(orderId, uploadedFiles.length);

      res.status(201).json({
        message: "Files uploaded successfully",
        files: uploadedFiles,
      });
    } catch (error) {
      console.error("Error uploading files:", error);
      res.status(500).json({ message: "Failed to upload files" });
    }
  });

  // Subscription route
  app.get("/api/subscription", requireAuth, async (req: any, res) => {
    try {
      const subscription = await storage.getUserSubscription(req.user.id);
      res.json(subscription);
    } catch (error) {
      console.error("Error fetching subscription:", error);
      res.status(500).json({ message: "Failed to fetch subscription" });
    }
  });

  // Chat routes
  // Get user's chat conversations
  app.get("/api/chat/conversations", requireAuth, async (req: any, res) => {
    try {
      const conversations = await storage.getChatConversationsByUserId(req.user.id);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  // Create new chat conversation
  app.post("/api/chat/conversations", requireAuth, async (req: any, res) => {
    try {
      const validatedData = insertChatConversationSchema.parse(req.body);
      
      const conversation = await storage.createChatConversation({
        ...validatedData,
        userId: req.user.id,
      });

      res.status(201).json(conversation);
    } catch (error) {
      console.error("Error creating conversation:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid conversation data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create conversation" });
      }
    }
  });

  // Get messages for a specific conversation
  app.get("/api/chat/conversations/:id/messages", requireAuth, async (req: any, res) => {
    try {
      const conversationId = req.params.id;
      
      // Verify user owns this conversation
      const conversation = await storage.getChatConversation(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      
      if (conversation.userId !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Access denied" });
      }

      const messages = await storage.getChatMessagesByConversationId(conversationId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send a new message and get AI response
  app.post("/api/chat/conversations/:id/messages", requireAuth, async (req: any, res) => {
    try {
      const conversationId = req.params.id;

      // Validate message data using Zod schema
      const validatedMessageData = insertChatMessageSchema.parse({
        conversationId,
        role: 'user',
        content: req.body.content,
      });

      // Verify user owns this conversation
      const conversation = await storage.getChatConversation(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      
      if (conversation.userId !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Get recent conversation history for context (limit to last 10 messages before this new one)
      const conversationHistory = await storage.getChatMessagesByConversationId(conversationId);
      const recentHistory = conversationHistory.slice(-10); // Get last 10 messages for context

      // Create user message
      const userMessage = await storage.createChatMessage(validatedMessageData);

      // Generate AI response
      const aiResponse = await generateChatResponse(
        validatedMessageData.content,
        recentHistory // Use the recent history we already fetched
      );

      // Create assistant message with proper validation
      const assistantMessageData = insertChatMessageSchema.parse({
        conversationId,
        role: 'assistant',
        content: aiResponse.content,
      });

      const assistantMessage = await storage.createChatMessage(assistantMessageData);

      // Update conversation title based on first user message if it's still default
      if (conversation.title === "New Conversation" && recentHistory.length === 0) {
        const title = validatedMessageData.content.length > 50 
          ? validatedMessageData.content.substring(0, 47) + "..." 
          : validatedMessageData.content;
        await storage.updateChatConversationTitle(conversationId, title);
      }

      res.status(201).json({
        userMessage,
        assistantMessage,
      });
    } catch (error) {
      console.error("Error sending message:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid message data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to send message" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
