/**
 * Component Registry
 *
 * Single source of truth for all animation components and categories.
 * Used by Dashboard, DashboardLayout, and navigation components.
 */

import {
  Sparkles, Zap, Terminal, Activity, Database, Brain, LogIn,
  Layers, Loader, BarChart3, Waves, MessageCircle, MessageSquare, MessagesSquare,
  ShoppingCart, Heart, Clock, Bell, CreditCard,
  LucideIcon
} from 'lucide-react';

// Component metadata type
export interface ComponentMeta {
  id: string;
  name: string;
  description: string;
  category: 'loading' | 'processing' | 'creative' | 'auth' | 'chat' | 'ecommerce';
  icon: LucideIcon;
}

// Category metadata type
export interface CategoryMeta {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
}

// Category registry
export const categories: CategoryMeta[] = [
  { id: 'all', name: 'All Components', icon: Layers, color: 'bg-slate-500' },
  { id: 'loading', name: 'Loading', icon: Zap, color: 'bg-yellow-500' },
  { id: 'processing', name: 'Processing', icon: Activity, color: 'bg-blue-500' },
  { id: 'creative', name: 'Creative', icon: Sparkles, color: 'bg-purple-500' },
  { id: 'auth', name: 'Authentication', icon: LogIn, color: 'bg-green-500' },
  { id: 'chat', name: 'Chat', icon: MessageCircle, color: 'bg-pink-500' },
  { id: 'ecommerce', name: 'E-Commerce', icon: ShoppingCart, color: 'bg-violet-500' },
] as const;

// Component registry
export const components: ComponentMeta[] = [
  {
    id: 'ai-creating',
    name: 'AiCreating',
    description: 'Multi-stage animation visualizing AI creation process with thinking, writing, building, and completion phases.',
    category: 'creative',
    icon: Sparkles,
  },
  {
    id: 'ai-creating-2',
    name: 'AiCreating2',
    description: 'Full-screen AI brain animation with rotating rings, floating particles, and dynamic status messages.',
    category: 'creative',
    icon: Brain,
  },
  {
    id: 'loading-dots',
    name: 'LoadingDots',
    description: 'Simple, elegant bouncing dots animation. Perfect for minimal loading states and inline indicators.',
    category: 'loading',
    icon: Zap,
  },
  {
    id: 'code-typing',
    name: 'CodeTyping',
    description: 'Realistic code typing effect with syntax highlighting and terminal-style presentation.',
    category: 'processing',
    icon: Terminal,
  },
  {
    id: 'pulse-circle',
    name: 'PulseCircle',
    description: 'Circular progress indicator with expanding pulse rings and percentage display.',
    category: 'loading',
    icon: Activity,
  },
  {
    id: 'data-processing',
    name: 'DataProcessing',
    description: 'Data pipeline visualization showing input, processing, and output stages with flowing cards.',
    category: 'processing',
    icon: Database,
  },
  {
    id: 'floating-login',
    name: 'FloatingLogin',
    description: 'Animated floating login form with smooth bobbing motion, supporting local and OAuth authentication.',
    category: 'auth',
    icon: LogIn,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    description: 'Flexible skeleton loader with multiple variants for text, avatar, card, and image placeholders.',
    category: 'loading',
    icon: Loader,
  },
  {
    id: 'progress-bar',
    name: 'ProgressBar',
    description: 'Animated progress bar with gradient, striped, and glow variants. Includes step and circular progress.',
    category: 'loading',
    icon: BarChart3,
  },
  {
    id: 'shimmer',
    name: 'Shimmer',
    description: 'Beautiful shimmer animation wrapper with preset components for cards, tables, and full page layouts.',
    category: 'loading',
    icon: Waves,
  },
  {
    id: 'chat-bubble',
    name: 'ChatBubble',
    description: 'Animated chat message bubble with smooth entrance animations. Supports sender/receiver variants and message status.',
    category: 'chat',
    icon: MessageSquare,
  },
  {
    id: 'chat-typing',
    name: 'ChatTyping',
    description: 'Animated typing indicator with bouncing dots. Multiple animation variants for showing typing status.',
    category: 'chat',
    icon: MessagesSquare,
  },
  {
    id: 'chat-message',
    name: 'ChatMessage',
    description: 'Complete chat message component with avatar, name, bubble, and animations. Supports text and image messages.',
    category: 'chat',
    icon: MessageCircle,
  },
  // E-Commerce Components
  {
    id: 'product-card',
    name: 'ProductCard',
    description: 'Stunning 3D product card with mouse-tracking tilt effects, quick view overlay, and animated add to cart.',
    category: 'ecommerce',
    icon: CreditCard,
  },
  {
    id: 'add-to-cart-button',
    name: 'AddToCartButton',
    description: 'Multi-state button with particle burst, loading animation, and success state transformation.',
    category: 'ecommerce',
    icon: ShoppingCart,
  },
  {
    id: 'wishlist-heart',
    name: 'WishlistHeart',
    description: 'Animated heart button with expanding rings, particle burst effects, and multiple size variants.',
    category: 'ecommerce',
    icon: Heart,
  },
  {
    id: 'flash-sale-timer',
    name: 'FlashSaleTimer',
    description: 'Eye-catching countdown timer with flip transitions, urgency animations, and pulsing effects.',
    category: 'ecommerce',
    icon: Clock,
  },
  {
    id: 'cart-notification',
    name: 'CartNotification',
    description: 'Animated notification showing product flying to cart with success animations and progress bar.',
    category: 'ecommerce',
    icon: Bell,
  },
];

// Helper functions
export function getComponentsByCategory(category: string): ComponentMeta[] {
  if (category === 'all') return components;
  return components.filter(c => c.category === category);
}

export function getComponentByName(name: string): ComponentMeta | undefined {
  return components.find(c => c.name === name);
}

export function getComponentById(id: string): ComponentMeta | undefined {
  return components.find(c => c.id === id);
}

export function getCategoryById(id: string): CategoryMeta | undefined {
  return categories.find(c => c.id === id);
}
