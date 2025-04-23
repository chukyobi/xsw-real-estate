"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Send, PaperclipIcon, MoreVertical, Phone, Video } from "lucide-react"
import gsap from "gsap"

// Mock data for conversations
const conversations = [
  {
    id: 1,
    name: "Adebayo Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "I'm interested in the Lekki property we discussed.",
    time: "10:30 AM",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Ngozi Okafor",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "When can we schedule a viewing?",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Mohammed Ibrahim",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Thank you for the information.",
    time: "Yesterday",
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: "Chioma Eze",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "I'll consider your offer and get back to you.",
    time: "2 days ago",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Oluwaseun Adeyemi",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Is the property still available?",
    time: "3 days ago",
    unread: 0,
    online: false,
  },
]

// Mock data for messages in a conversation
const messages = [
  {
    id: 1,
    sender: "client",
    content: "Hello, I'm interested in the 3-bedroom apartment in Lekki that you listed.",
    time: "10:15 AM",
  },
  {
    id: 2,
    sender: "agent",
    content:
      "Hi Adebayo! Thank you for your interest. The property is still available. Would you like to schedule a viewing?",
    time: "10:18 AM",
  },
  {
    id: 3,
    sender: "client",
    content: "Yes, I would. Is it possible to view it this weekend?",
    time: "10:22 AM",
  },
  {
    id: 4,
    sender: "agent",
    content:
      "We have slots available on Saturday at 10 AM or 2 PM, and Sunday at 11 AM. Which would work best for you?",
    time: "10:25 AM",
  },
  {
    id: 5,
    sender: "client",
    content: "Saturday at 2 PM would be perfect.",
    time: "10:28 AM",
  },
  {
    id: 6,
    sender: "client",
    content:
      "Also, I'm interested in the Lekki property we discussed. Could you send me more details about the neighborhood and amenities?",
    time: "10:30 AM",
  },
]

export function AgentMessages() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredConversations, setFilteredConversations] = useState(conversations)
  const [activeConversation, setActiveConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")

  const pageRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(".messages-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })

      // Animate conversations list
      gsap.fromTo(
        ".conversations-list",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
        },
      )

      // Animate chat area
      gsap.fromTo(
        ".chat-area",
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.3,
          ease: "power2.out",
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Filter conversations based on search term
    const filtered = conversations.filter((conversation) => {
      return conversation.name.toLowerCase().includes(searchTerm.toLowerCase())
    })

    setFilteredConversations(filtered)
  }, [searchTerm])

  useEffect(() => {
    // Scroll to bottom of messages
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [activeConversation])

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return

    // In a real app, this would send the message to the backend
    console.log("Sending message:", newMessage)

    // Clear input
    setNewMessage("")
  }

  return (
    <div ref={pageRef} className="space-y-8">
      <div className="messages-heading">
        <h2 className="font-outfit text-3xl font-bold tracking-tight">Messages</h2>
        <p className="text-muted-foreground">Communicate with your clients and team members</p>
      </div>

      <div className="grid h-[calc(100vh-16rem)] grid-cols-1 gap-4 overflow-hidden md:grid-cols-3 lg:grid-cols-4">
        {/* Conversations List */}
        <Card className="conversations-list col-span-1 overflow-hidden border-none shadow-md md:col-span-1">
          <CardHeader className="p-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search conversations..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="h-[calc(100vh-22rem)] overflow-y-auto p-0">
            <div className="divide-y">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`flex cursor-pointer items-center gap-3 p-4 transition-colors hover:bg-muted/50 ${
                    activeConversation.id === conversation.id ? "bg-muted/50" : ""
                  }`}
                  onClick={() => setActiveConversation(conversation)}
                >
                  <div className="relative">
                    <Avatar>
                      <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                      <AvatarFallback>{conversation.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background"></span>
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <h4 className="font-outfit font-medium">{conversation.name}</h4>
                      <span className="text-xs text-muted-foreground">{conversation.time}</span>
                    </div>
                    <p className="truncate text-sm text-muted-foreground">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge className="ml-auto flex h-5 w-5 items-center justify-center rounded-full p-0">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="chat-area col-span-1 flex flex-col overflow-hidden border-none shadow-md md:col-span-2 lg:col-span-3">
          <CardHeader className="flex-shrink-0 border-b p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={activeConversation.avatar || "/placeholder.svg"} alt={activeConversation.name} />
                  <AvatarFallback>{activeConversation.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-outfit font-medium">{activeConversation.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {activeConversation.online ? (
                      <span className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-green-500"></span> Online
                      </span>
                    ) : (
                      "Offline"
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "agent" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === "agent" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p
                      className={`mt-1 text-right text-xs ${
                        message.sender === "agent" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </CardContent>
          <CardFooter className="flex-shrink-0 border-t p-4">
            <div className="flex w-full items-center gap-2">
              <Button variant="ghost" size="icon">
                <PaperclipIcon className="h-5 w-5" />
              </Button>
              <Input
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSendMessage()
                  }
                }}
              />
              <Button size="icon" onClick={handleSendMessage}>
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
