/**
 * @fileoverview Entry point for swiftui-ai package
 *
 * This package provides beautiful SwiftUI-style AI animation components for React/Next.js
 * applications including loading states, e-commerce interactions, and chat UIs.
 *
 * @package swiftui-ai
 * @version 2.0.0
 *
 * @example
 * // Import default component (AiCreating)
 * import AiCreating from 'swiftui-ai';
 *
 * @example
 * // Import named components
 * import { AiCreating, AiCreating2, ProductCard, AddToCartButton } from 'swiftui-ai';
 */

// ============================================================================
// CREATIVE / AI COMPONENTS
// ============================================================================

export { default as AiCreating } from '../AiCreating';
export type { AiCreatingProps } from '../AiCreating';

export { AiCreating2 } from '../AiCreating2';
export type { AiCreating2Props } from '../AiCreating2';

export { default as CodeTyping } from '../CodeTyping';
export type { CodeTypingProps } from '../CodeTyping';

// ============================================================================
// LOADING COMPONENTS
// ============================================================================

export { default as LoadingDots } from '../LoadingDots';
export type { LoadingDotsProps } from '../LoadingDots';

export { default as Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonImage, SkeletonList } from '../Skeleton';
export type { SkeletonProps } from '../Skeleton';

export { default as Shimmer, ShimmerCard, ShimmerTable, ShimmerPage } from '../Shimmer';
export type { ShimmerProps } from '../Shimmer';

// ============================================================================
// PROCESSING COMPONENTS
// ============================================================================

export { default as PulseCircle } from '../PulseCircle';
export type { PulseCircleProps } from '../PulseCircle';

export { default as DataProcessing } from '../DataProcessing';
export type { DataProcessingProps } from '../DataProcessing';

export { default as ProgressBar, StepProgress, CircularProgress } from '../ProgressBar';
export type { ProgressBarProps } from '../ProgressBar';

// ============================================================================
// AUTH COMPONENTS
// ============================================================================

export { default as FloatingLogin } from '../FloatingLogin';
export type { FloatingLoginProps, LoginData } from '../FloatingLogin';

// ============================================================================
// CHAT COMPONENTS
// ============================================================================

export { default as ChatBubble, ChatBubbleWithReactions } from '../ChatBubble';
export type { ChatBubbleProps } from '../ChatBubble';

export { default as ChatTyping } from '../ChatTyping';
export type { ChatTypingProps } from '../ChatTyping';

export { default as ChatMessage, ChatConversation, ChatInput } from '../ChatMessage';
export type { ChatMessageProps } from '../ChatMessage';

// ============================================================================
// E-COMMERCE COMPONENTS
// ============================================================================

export { ProductCard } from '../ProductCard';
export type { ProductCardProps } from '../ProductCard';

export { AddToCartButton } from '../AddToCartButton';
export type { AddToCartButtonProps } from '../AddToCartButton';

export { WishlistHeart } from '../WishlistHeart';
export type { WishlistHeartProps } from '../WishlistHeart';

export { FlashSaleTimer } from '../FlashSaleTimer';
export type { FlashSaleTimerProps } from '../FlashSaleTimer';

export { CartNotification, CartNotificationDemo } from '../CartNotification';
export type { CartNotificationProps } from '../CartNotification';

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

import AiCreating from '../AiCreating';
export default AiCreating;
