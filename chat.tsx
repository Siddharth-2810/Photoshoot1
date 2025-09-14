import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  MessageCircle, 
  Send, 
  Plus, 
  Bot, 
  User, 
  Loader2 
} from "lucide-react";
import type { ChatConversation, ChatMessage } from "@shared/schema";

export default function Chat() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "Please log in to access the AI assistant.",
        variant: "destructive",
      });
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, toast, setLocation]);

  // Scroll to bottom when conversation changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversationId]);


  // Fetch conversations
  const { data: conversations = [], isLoading: conversationsLoading, error: conversationsError } = useQuery<ChatConversation[]>({
    queryKey: ["/api/chat/conversations"],
    enabled: isAuthenticated,
  });

  // Handle conversations query error
  useEffect(() => {
    if (conversationsError) {
      toast({
        title: "Error",
        description: "Failed to load conversations. Please try refreshing the page.",
        variant: "destructive",
      });
    }
  }, [conversationsError, toast]);

  // Fetch messages for active conversation
  const { data: messages = [], isLoading: messagesLoading, error: messagesError } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat/conversations", activeConversationId, "messages"],
    enabled: isAuthenticated && !!activeConversationId,
  });

  // Handle messages query error
  useEffect(() => {
    if (messagesError && activeConversationId) {
      toast({
        title: "Error",
        description: "Failed to load messages. Please try selecting the conversation again.",
        variant: "destructive",
      });
    }
  }, [messagesError, activeConversationId, toast]);

  // Create new conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: async (data: { title?: string }) => {
      const response = await apiRequest("POST", `/api/chat/conversations`, data);
      return await response.json();
    },
    onSuccess: (newConversation: ChatConversation) => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/conversations"] });
      setActiveConversationId(newConversation.id);
      toast({
        title: "Success",
        description: "New conversation started!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create new conversation",
        variant: "destructive",
      });
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ conversationId, content }: { conversationId: string, content: string }) => {
      const response = await apiRequest("POST", `/api/chat/conversations/${conversationId}/messages`, { content });
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: ["/api/chat/conversations", activeConversationId, "messages"] 
      });
      queryClient.invalidateQueries({ queryKey: ["/api/chat/conversations"] });
      setMessageInput("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    },
  });

  // Scroll to bottom when messages change or AI is responding
  useEffect(() => {
    if (messages.length > 0 || sendMessageMutation.isPending) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, sendMessageMutation.isPending]);

  const handleNewConversation = () => {
    createConversationMutation.mutate({});
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeConversationId || sendMessageMutation.isPending) return;
    
    sendMessageMutation.mutate({
      conversationId: activeConversationId,
      content: messageInput.trim(),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date | string | null | undefined) => {
    if (!date) return "";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading AI assistant...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20 h-screen flex flex-col">
        <div className="flex-1 flex">
          {/* Conversations Sidebar */}
          <div className="w-80 border-r border-border bg-muted/30">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold" data-testid="text-chat-title">
                  AI Assistant
                </h2>
                <Button 
                  onClick={handleNewConversation}
                  disabled={createConversationMutation.isPending}
                  size="sm"
                  data-testid="button-new-conversation"
                >
                  {createConversationMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-chat-subtitle">
                Get help with your product photography questions
              </p>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-2">
                {conversationsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
                    <p className="text-sm text-muted-foreground">Loading conversations...</p>
                  </div>
                ) : conversationsError ? (
                  <div className="text-center py-8">
                    <p className="text-sm text-destructive mb-2" data-testid="text-conversations-error">
                      Failed to load conversations
                    </p>
                    <Button 
                      onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/chat/conversations"] })}
                      size="sm"
                      variant="outline"
                      data-testid="button-retry-conversations"
                    >
                      Retry
                    </Button>
                  </div>
                ) : conversations.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground" data-testid="text-no-conversations">
                      No conversations yet
                    </p>
                    <Button 
                      onClick={handleNewConversation}
                      size="sm"
                      variant="outline"
                      className="mt-2"
                      data-testid="button-start-first-chat"
                    >
                      Start Your First Chat
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {conversations.map((conversation: ChatConversation) => (
                      <div
                        key={conversation.id}
                        onClick={() => setActiveConversationId(conversation.id)}
                        className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent/50 ${
                          activeConversationId === conversation.id
                            ? 'bg-accent text-accent-foreground'
                            : 'hover:bg-muted'
                        }`}
                        data-testid={`conversation-item-${conversation.id}`}
                      >
                        <h3 className="font-medium text-sm truncate">
                          {conversation.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {conversation.updatedAt ? new Date(conversation.updatedAt).toLocaleDateString() : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {activeConversationId ? (
              <>
                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  {messagesLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-muted-foreground">Loading messages...</p>
                    </div>
                  ) : messagesError ? (
                    <div className="text-center py-8">
                      <p className="text-destructive mb-4" data-testid="text-messages-error">
                        Failed to load messages
                      </p>
                      <Button 
                        onClick={() => queryClient.invalidateQueries({ 
                          queryKey: ["/api/chat/conversations", activeConversationId, "messages"] 
                        })}
                        variant="outline"
                        data-testid="button-retry-messages"
                      >
                        Retry
                      </Button>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-center py-12">
                      <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2" data-testid="text-empty-chat-title">
                        Hi! I'm your AI assistant
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-empty-chat-description">
                        I can help you with product photography questions, tips, and platform support.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Ask me anything to get started!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {messages.map((message: ChatMessage) => (
                        <div
                          key={message.id}
                          className={`flex gap-3 ${
                            message.role === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                          data-testid={`message-${message.id}`}
                        >
                          {message.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                              <Bot className="h-4 w-4 text-primary-foreground" />
                            </div>
                          )}
                          
                          <div
                            className={`max-w-[70%] rounded-lg px-4 py-3 ${
                              message.role === 'user'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted border border-border'
                            }`}
                          >
                            <p className="text-sm whitespace-pre-wrap">
                              {message.content}
                            </p>
                            <p className={`text-xs mt-2 ${
                              message.role === 'user'
                                ? 'text-primary-foreground/70'
                                : 'text-muted-foreground'
                            }`}>
                              {formatTime(message.createdAt)}
                            </p>
                          </div>

                          {message.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                              <User className="h-4 w-4 text-accent-foreground" />
                            </div>
                          )}
                        </div>
                      ))}
                      
                      {sendMessageMutation.isPending && (
                        <div className="flex gap-3 justify-start">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                            <Bot className="h-4 w-4 text-primary-foreground" />
                          </div>
                          <div className="bg-muted border border-border rounded-lg px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <p className="text-sm text-muted-foreground">AI is thinking...</p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex gap-2">
                    <Input
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask me anything about product photography..."
                      disabled={sendMessageMutation.isPending}
                      className="flex-1"
                      data-testid="input-message"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim() || sendMessageMutation.isPending}
                      data-testid="button-send-message"
                    >
                      {sendMessageMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              /* No Conversation Selected */
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2" data-testid="text-select-conversation">
                    Select a conversation or start a new one
                  </h3>
                  <p className="text-muted-foreground mb-6" data-testid="text-select-conversation-description">
                    Choose an existing conversation from the sidebar or create a new one to get started.
                  </p>
                  <Button 
                    onClick={handleNewConversation}
                    disabled={createConversationMutation.isPending}
                    data-testid="button-start-new-conversation"
                  >
                    {createConversationMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Starting...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Start New Conversation
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}