import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  MessageCircle, Send, Search, Phone, Video, MoreVertical,
  Paperclip, Smile, Check, CheckCheck, Clock, AlertCircle,
  Users, Settings, Archive, Trash2, Star, Sun, Moon, X,
  Image, Palette, Download, ArrowLeft
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface Contact {
  id: number;
  name: string;
  role: string;
  avatar: string;
  university?: string;
  isOnline: boolean;
  lastSeen?: string;
}

interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  timestamp: string;
  status: 'sending' | 'sent' | 'delivered' | 'read';
  type: 'text' | 'file' | 'image';
  attachments?: string[];
}

interface Conversation {
  id: number;
  participants: number[];
  lastMessage: Message;
  unreadCount: number;
  isArchived: boolean;
  isPinned: boolean;
}

type Theme = 'dark-cyan' | 'light-cyan' | 'dark-orange' | 'light-orange' | 'dark-purple' | 'light-purple';

const MessagingSystem = () => {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [conversationBackground, setConversationBackground] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<Theme>('dark-cyan');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentUserId = 1;

  const contacts: Contact[] = [
    {
      id: 2,
      name: 'Marie Dubois',
      role: 'Conseillère d\'orientation',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
      university: 'Université Paris Descartes',
      isOnline: true
    },
    {
      id: 3,
      name: 'Prof. Jean Martin',
      role: 'Responsable admissions',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      university: 'INSA Lyon',
      isOnline: false,
      lastSeen: '2024-01-15T10:30:00Z'
    },
    {
      id: 4,
      name: 'Sophie Chen',
      role: 'Étudiante',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      university: 'Sorbonne',
      isOnline: true
    },
    {
      id: 5,
      name: 'Support Odysséa',
      role: 'Équipe support',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100',
      isOnline: true
    }
  ];

  const messages: Message[] = [
    {
      id: 1,
      senderId: 2,
      receiverId: 1,
      content: 'Bonjour ! J\'ai vu que vous vous intéressez à notre programme de médecine. Avez-vous des questions spécifiques ?',
      timestamp: '2024-01-15T09:00:00Z',
      status: 'read',
      type: 'text'
    },
    {
      id: 2,
      senderId: 1,
      receiverId: 2,
      content: 'Bonjour Marie, merci pour votre message. J\'aimerais en savoir plus sur les conditions d\'admission.',
      timestamp: '2024-01-15T09:15:00Z',
      status: 'delivered',
      type: 'text'
    },
    {
      id: 3,
      senderId: 2,
      receiverId: 1,
      content: 'Bien sûr ! Pour être admis en première année de médecine, vous devez d\'abord valider une première année de PASS ou de L.AS.',
      timestamp: '2024-01-15T09:18:00Z',
      status: 'read',
      type: 'text'
    },
    {
      id: 4,
      senderId: 1,
      receiverId: 2,
      content: 'D\'accord, et concernant les prérequis en sciences ?',
      timestamp: '2024-01-15T09:25:00Z',
      status: 'sent',
      type: 'text'
    },
    {
      id: 5,
      senderId: 2,
      receiverId: 1,
      content: 'Il est fortement recommandé d\'avoir suivi les spécialités Physique-Chimie et SVT au lycée.',
      timestamp: '2024-01-15T09:30:00Z',
      status: 'delivered',
      type: 'text'
    }
  ];

  const conversations: Conversation[] = [
    {
      id: 1,
      participants: [1, 2],
      lastMessage: messages[4],
      unreadCount: 1,
      isArchived: false,
      isPinned: true
    },
    {
      id: 2,
      participants: [1, 3],
      lastMessage: {
        id: 6,
        senderId: 3,
        receiverId: 1,
        content: 'Merci pour votre candidature. Nous reviendrons vers vous sous 48h.',
        timestamp: '2024-01-14T16:20:00Z',
        status: 'read',
        type: 'text'
      },
      unreadCount: 0,
      isArchived: false,
      isPinned: false
    },
    {
      id: 3,
      participants: [1, 4],
      lastMessage: {
        id: 7,
        senderId: 4,
        receiverId: 1,
        content: 'Salut ! Tu as reçu une réponse pour ta candidature ?',
        timestamp: '2024-01-14T14:00:00Z',
        status: 'read',
        type: 'text'
      },
      unreadCount: 0,
      isArchived: false,
      isPinned: false
    }
  ];

  const getContact = (contactId: number): Contact | undefined => {
    return contacts.find(c => c.id === contactId);
  };

  const getConversationMessages = (conversationId: number): Message[] => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (!conversation) return [];
    
    return messages.filter(m => 
      conversation.participants.includes(m.senderId) && 
      conversation.participants.includes(m.receiverId)
    );
  };

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    
    if (diffHours < 24) {
      return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sending': return <Clock className="w-3 h-3 text-gray-400" />;
      case 'sent': return <Check className="w-3 h-3 text-gray-400" />;
      case 'delivered': return <CheckCheck className="w-3 h-3 text-gray-400" />;
      case 'read': return <CheckCheck className="w-3 h-3" style={{ color: getThemeColor(400) }} />;
      default: return null;
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;
    
    // Simuler l'envoi d'un message
    console.log('Envoi du message:', newMessage);
    setNewMessage('');
  };

  const filteredConversations = conversations.filter(conv => {
    const otherParticipant = conv.participants.find(id => id !== currentUserId);
    const contact = getContact(otherParticipant!);
    return contact?.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConversation]);

  // Sur mobile, afficher d'abord la liste
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSelectedConversation(null);
    }
  }, []);

  const selectedConv = conversations.find(c => c.id === selectedConversation);
  const currentContact = selectedConv ? getContact(selectedConv.participants.find(id => id !== currentUserId)!) : null;
  const currentMessages = selectedConversation ? getConversationMessages(selectedConversation) : [];

  // Fonction pour obtenir la couleur du thème
  const getThemeColor = (intensity: number = 500): string => {
    const themeColors = {
      'dark-cyan': `rgb(6 182 212)`, // cyan-500
      'light-cyan': `rgb(6 182 212)`, // cyan-500
      'dark-orange': `rgb(251 146 60)`, // orange-500
      'light-orange': `rgb(251 146 60)`, // orange-500
      'dark-purple': `rgb(168 85 247)`, // purple-500
      'light-purple': `rgb(168 85 247)`, // purple-500
    };
    return themeColors[selectedTheme];
  };

  // Fonction pour obtenir les classes CSS en fonction du thème
  const getThemeClasses = () => {
    const isDark = selectedTheme.startsWith('dark');
    
    const baseClasses = {
      bgPrimary: isDark ? 'bg-gray-900' : 'bg-white',
      bgSecondary: isDark ? 'bg-gray-800' : 'bg-gray-100',
      bgTertiary: isDark ? 'bg-gray-700' : 'bg-gray-200',
      textPrimary: isDark ? 'text-white' : 'text-gray-900',
      textSecondary: isDark ? 'text-gray-300' : 'text-gray-600',
      borderColor: isDark ? 'border-gray-700' : 'border-gray-300',
      hoverBg: isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200',
      selectedBg: isDark ? 'bg-opacity-30' : 'bg-opacity-50',
      buttonHover: isDark ? 'hover:bg-opacity-20' : 'hover:bg-opacity-30',
    };
    
    let accentColor;
    if (selectedTheme.includes('cyan')) accentColor = 'cyan';
    else if (selectedTheme.includes('orange')) accentColor = 'orange';
    else if (selectedTheme.includes('purple')) accentColor = 'purple';
    
    return {
      ...baseClasses,
      accentColor: `bg-${accentColor}-500`,
      accentText: `text-${accentColor}-500`,
      accentBorder: `border-${accentColor}-500`,
      accentHover: `hover:bg-${accentColor}-600`,
    };
  };

  const themeClasses = getThemeClasses();

  // Gestionnaire pour le changement d'image de fond de conversation
  const handleConversationBackgroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setConversationBackground(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Gestionnaire pour supprimer l'image de fond de conversation
  const removeConversationBackground = () => {
    setConversationBackground('');
  };

  // Options de thème
  const themeOptions: { id: Theme; name: string; dark: boolean }[] = [
    { id: 'dark-cyan', name: 'Sombre (Cyan)', dark: true },
    { id: 'light-cyan', name: 'Clair (Cyan)', dark: false },
    { id: 'dark-orange', name: 'Sombre (Orange)', dark: true },
    { id: 'light-orange', name: 'Clair (Orange)', dark: false },
    { id: 'dark-purple', name: 'Sombre (Violet)', dark: true },
    { id: 'light-purple', name: 'Clair (Violet)', dark: false },
  ];

  return (
    <div className={`min-h-screen w-full flex ${themeClasses.bgPrimary} ${themeClasses.textPrimary} transition-colors duration-300`}>
      {/* Sidebar - Liste des conversations */}
      <div className={`w-screen md:w-80 border-r ${themeClasses.bgSecondary} ${themeClasses.borderColor} z-10 relative ${selectedConversation ? 'hidden md:block' : 'block'} flex flex-col min-h-0`}>
        <div className={`p-3 sm:p-4 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] border-b sticky top-0 z-20 ${themeClasses.borderColor}`}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <MessageCircle className="w-5 h-5" style={{ color: getThemeColor() }} />
              Messages
            </h2>
            <div className="flex gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowSettings(!showSettings)}
                className="rounded-full"
                style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  const newTheme = selectedTheme.startsWith('dark') 
                    ? selectedTheme.replace('dark', 'light') as Theme
                    : selectedTheme.replace('light', 'dark') as Theme;
                  setSelectedTheme(newTheme);
                }}
                className="rounded-full"
                style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
              >
                {selectedTheme.startsWith('dark') ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher une conversation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 text-sm sm:text-base ${selectedTheme.startsWith('dark') ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white'}`}
            />
          </div>
        </div>

        <ScrollArea className="flex-1 min-h-0 ">
          <div className="p-2">
            {filteredConversations.map((conversation) => {
              const otherParticipant = conversation.participants.find(id => id !== currentUserId);
              const contact = getContact(otherParticipant!);
              
              if (!contact) return null;

              return (
                <div
                  key={conversation.id}
                  className={`p-2 sm:p-3 rounded-lg cursor-pointer ${themeClasses.hoverBg} transition-colors mb-1 ${
                    selectedConversation === conversation.id ? 
                    `${themeClasses.accentColor} ${themeClasses.selectedBg} text-white` : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                        <AvatarImage src={contact.avatar} alt={contact.name} />
                        <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {contact.isOnline && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{contact.name}</h3>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation.lastMessage.timestamp)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage.content}
                        </p>
                        {conversation.unreadCount > 0 && (
                          <Badge 
                            className="ml-2 rounded-full px-2 py-1 text-xs text-white"
                            style={{ backgroundColor: getThemeColor() }}
                          >
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {contact.role} • {contact.university}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Zone de conversation avec fond personnalisable */}
      <div className={`flex-1 z-10 relative min-h-0 ${selectedConversation ? 'flex' : 'hidden md:flex'} flex-col`}>
        {selectedConversation && currentContact ? (
          <>
            {/* Header de la conversation */}
            <div className={`p-3 sm:p-4 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] border-b ${themeClasses.bgSecondary} ${themeClasses.borderColor} z-20`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden rounded-full"
                    style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <div className="relative">
                    <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                      <AvatarImage src={currentContact.avatar} alt={currentContact.name} />
                      <AvatarFallback>{currentContact.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {currentContact.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{currentContact.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {currentContact.isOnline ? 'En ligne' : 
                       currentContact.lastSeen ? `Vu ${formatTime(currentContact.lastSeen)}` : 'Hors ligne'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="hidden sm:inline-flex"
                    style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="hidden sm:inline-flex"
                    style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Zone des messages avec fond personnalisable */}
            <div 
              className="flex-1 relative"
              style={conversationBackground ? { 
                backgroundImage: `url(${conversationBackground})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              } : {}}
            >
              {/* Overlay si image de fond */}
              {conversationBackground && (
                <div className="absolute inset-0 bg-black bg-opacity-20 z-0"></div>
              )}
              
              <ScrollArea className={`absolute inset-0 p-2 sm:p-4 z-10`}>
                <div className="space-y-4">
                  {currentMessages.map((message) => {
                    const isOwnMessage = message.senderId === currentUserId;
                    
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[90%] sm:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                            isOwnMessage
                              ? 'text-white'
                              : `${selectedTheme.startsWith('dark') ? 'bg-gray-700' : 'bg-gray-200'}`
                          }`}
                          style={isOwnMessage ? { backgroundColor: getThemeColor() } : {}}
                        >
                          <p className="text-sm">{message.content}</p>
                          <div className={`flex items-center gap-1 mt-1 ${
                            isOwnMessage ? 'justify-end' : 'justify-start'
                          }`}>
                            <span className="text-xs opacity-70">
                              {formatTime(message.timestamp)}
                            </span>
                            {isOwnMessage && getStatusIcon(message.status)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </div>

            {/* Zone de saisie */}
            <div className={`p-2 sm:p-3 md:p-4 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] border-t ${themeClasses.bgSecondary} ${themeClasses.borderColor} z-20`}>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="hidden sm:inline-flex"
                  style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Tapez votre message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className={`pr-10 ${selectedTheme.startsWith('dark') ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white'}`}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden sm:flex absolute right-1 top-1/2 transform -translate-y-1/2"
                    style={{ color: getThemeColor(), backgroundColor: `${getThemeColor()}20` }}
                  >
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  onClick={sendMessage} 
                  disabled={!newMessage.trim()}
                  style={{ backgroundColor: getThemeColor() }}
                  className="text-white hover:opacity-90"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className={`flex-1 flex items-center justify-center ${themeClasses.bgTertiary}`}>
            <div className="text-center">
              <MessageCircle 
                className="w-12 h-12 mx-auto mb-4" 
                style={{ color: getThemeColor() }} 
              />
              <h3 className="text-lg font-semibold mb-2">Sélectionnez une conversation</h3>
              <p className="text-muted-foreground">
                Choisissez une conversation pour commencer à échanger
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Panneau de paramètres */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`w-11/12 max-w-md rounded-lg p-4 sm:p-6 max-h-[90dvh] overflow-y-auto ${themeClasses.bgPrimary} ${themeClasses.borderColor} border`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Paramètres d'affichage</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowSettings(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Thème de l'application
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {themeOptions.map((theme) => (
                    <div
                      key={theme.id}
                      className={`p-3 rounded-md cursor-pointer border ${
                        selectedTheme === theme.id 
                          ? 'ring-2 ring-offset-2' 
                          : 'hover:bg-opacity-50'
                      } ${
                        theme.dark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
                      }`}
                      style={{
                        borderColor: selectedTheme === theme.id ? getThemeColor() : '',
                        ringColor: selectedTheme === theme.id ? getThemeColor() : '',
                      }}
                      onClick={() => setSelectedTheme(theme.id)}
                    >
                      <div className="text-sm font-medium">{theme.name}</div>
                      <div className="flex mt-2 gap-1">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: getThemeColor() }}
                        ></div>
                        <div className={`w-4 h-4 rounded-full ${theme.dark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                        <div className={`w-4 h-4 rounded-full ${theme.dark ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Image className="w-4 h-4" />
                  Fond de conversation
                </h4>
                <div className="space-y-3">
                  {conversationBackground && (
                    <div className="relative">
                      <img 
                        src={conversationBackground} 
                        alt="Fond de conversation" 
                        className="w-full h-32 object-cover rounded-md"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={removeConversationBackground}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleConversationBackgroundChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Choisir une image
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    L'image sera appliquée uniquement à la zone de conversation.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => setShowSettings(false)}>
                  Fermer
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagingSystem;