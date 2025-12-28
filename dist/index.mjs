'use client';
// swiftui-ai - ESM Build
// CSS: import 'swiftui-ai/styles.css'


// AiCreating.tsx
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function AiCreating({
  isLoading,
  onComplete,
  size = "md"
}) {
  const [stage, setStage] = useState("idle");
  useEffect(() => {
    if (isLoading) {
      setStage("reading");
      const t1 = setTimeout(() => setStage("processing"), 1800);
      const t2 = setTimeout(() => setStage("delivering"), 3600);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    } else if (stage !== "idle" && stage !== "reading") {
      setStage("complete");
      const t = setTimeout(() => {
        onComplete?.();
        setStage("idle");
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [isLoading]);
  const stageText = {
    idle: "",
    reading: "Reading your request",
    processing: "Working on it",
    delivering: "Almost there",
    complete: "Done!"
  };
  return /* @__PURE__ */ jsx("div", { className: `ai-creating-wrapper size-${size}`, children: /* @__PURE__ */ jsxs("div", { className: `ai-creating-container stage-${stage}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "particles", children: [
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("span", {})
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ai-scene", children: [
      /* @__PURE__ */ jsxs("div", { className: `ai-robot ${stage}`, children: [
        /* @__PURE__ */ jsxs("div", { className: "robot-head", children: [
          /* @__PURE__ */ jsxs("div", { className: "robot-face", children: [
            /* @__PURE__ */ jsxs("div", { className: "robot-eyes", children: [
              /* @__PURE__ */ jsx("div", { className: "eye left", children: /* @__PURE__ */ jsx("div", { className: "pupil" }) }),
              /* @__PURE__ */ jsx("div", { className: "eye right", children: /* @__PURE__ */ jsx("div", { className: "pupil" }) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "robot-mouth" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "antenna", children: /* @__PURE__ */ jsx("div", { className: "antenna-ball" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "robot-body", children: /* @__PURE__ */ jsx("div", { className: "chest-light" }) })
      ] }),
      (stage === "reading" || stage === "processing") && /* @__PURE__ */ jsxs("div", { className: `request-card ${stage}`, children: [
        /* @__PURE__ */ jsx("div", { className: "card-icon", children: "\u{1F4DD}" }),
        /* @__PURE__ */ jsxs("div", { className: "card-lines", children: [
          /* @__PURE__ */ jsx("span", { className: "line" }),
          /* @__PURE__ */ jsx("span", { className: "line short" })
        ] })
      ] }),
      stage === "processing" && /* @__PURE__ */ jsxs("div", { className: "processing-visual", children: [
        /* @__PURE__ */ jsx("div", { className: "gear gear-1", children: "\u2699\uFE0F" }),
        /* @__PURE__ */ jsx("div", { className: "gear gear-2", children: "\u2699\uFE0F" }),
        /* @__PURE__ */ jsxs("div", { className: "sparkles", children: [
          /* @__PURE__ */ jsx("span", { children: "\u2728" }),
          /* @__PURE__ */ jsx("span", { children: "\u2728" }),
          /* @__PURE__ */ jsx("span", { children: "\u2728" })
        ] })
      ] }),
      (stage === "delivering" || stage === "complete") && /* @__PURE__ */ jsxs("div", { className: `result-card ${stage}`, children: [
        /* @__PURE__ */ jsx("div", { className: "result-icon", children: stage === "complete" ? "\u2705" : "\u{1F4C4}" }),
        /* @__PURE__ */ jsxs("div", { className: "result-lines", children: [
          /* @__PURE__ */ jsx("span", { className: "line" }),
          /* @__PURE__ */ jsx("span", { className: "line" }),
          /* @__PURE__ */ jsx("span", { className: "line short" })
        ] })
      ] }),
      stage !== "idle" && /* @__PURE__ */ jsxs("div", { className: "status-area", children: [
        /* @__PURE__ */ jsx("span", { className: `status-text ${stage}`, children: stageText[stage] }),
        stage !== "complete" && /* @__PURE__ */ jsxs("span", { className: "dots", children: [
          /* @__PURE__ */ jsx("span", { children: "." }),
          /* @__PURE__ */ jsx("span", { children: "." }),
          /* @__PURE__ */ jsx("span", { children: "." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "progress-track", children: [
        /* @__PURE__ */ jsx("div", { className: `progress-bar stage-${stage}` }),
        /* @__PURE__ */ jsxs("div", { className: "progress-steps", children: [
          /* @__PURE__ */ jsx("div", { className: `step ${stage !== "idle" ? "active" : ""}` }),
          /* @__PURE__ */ jsx("div", { className: `step ${stage === "processing" || stage === "delivering" || stage === "complete" ? "active" : ""}` }),
          /* @__PURE__ */ jsx("div", { className: `step ${stage === "delivering" || stage === "complete" ? "active" : ""}` }),
          /* @__PURE__ */ jsx("div", { className: `step ${stage === "complete" ? "active" : ""}` })
        ] })
      ] })
    ] })
  ] }) });
}

// AiCreating2.tsx
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, Zap } from "lucide-react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var iconMap = {
  sparkles: Sparkles,
  brain: Brain,
  zap: Zap
};
function AiCreating2({
  isLoading,
  onComplete,
  message = "Creating your plan...",
  subMessage = "AI is analyzing your goals and building a personalized plan",
  primaryColor = "#6366F1",
  backgroundColor = "transparent",
  textColor = "#ffffff",
  contained = false,
  statusMessages = [
    { icon: "sparkles", text: "Analyzing your goals" },
    { icon: "brain", text: "Designing daily structure" },
    { icon: "zap", text: "Generating action items" }
  ]
}) {
  const containerClass = contained ? "relative w-full h-full min-h-[400px] rounded-xl flex items-center justify-center overflow-hidden" : "fixed inset-0 z-[70] flex items-center justify-center";
  return /* @__PURE__ */ jsx2(AnimatePresence, { children: isLoading && /* @__PURE__ */ jsx2(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: containerClass,
      style: { background: backgroundColor === "transparent" ? "none" : backgroundColor },
      children: /* @__PURE__ */ jsxs2("div", { className: "text-center max-w-md px-6", children: [
        /* @__PURE__ */ jsxs2("div", { className: "relative w-32 h-32 mx-auto mb-8", children: [
          /* @__PURE__ */ jsx2(
            motion.div,
            {
              className: "absolute inset-0 rounded-full",
              style: { border: `2px solid ${primaryColor}30` },
              animate: { rotate: 360 },
              transition: { duration: 8, repeat: Infinity, ease: "linear" }
            }
          ),
          /* @__PURE__ */ jsx2(
            motion.div,
            {
              className: "absolute inset-2 rounded-full",
              style: { border: `2px solid ${primaryColor}80` },
              animate: {
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5]
              },
              transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }
          ),
          /* @__PURE__ */ jsx2(
            motion.div,
            {
              className: "absolute inset-4 rounded-full",
              style: {
                background: `linear-gradient(135deg, ${primaryColor}40, ${primaryColor}10)`
              },
              animate: { rotate: -360 },
              transition: { duration: 12, repeat: Infinity, ease: "linear" }
            }
          ),
          /* @__PURE__ */ jsx2(
            motion.div,
            {
              className: "absolute inset-0 flex items-center justify-center",
              animate: {
                scale: [1, 1.05, 1]
              },
              transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              children: /* @__PURE__ */ jsx2(Brain, { className: "w-12 h-12", style: { color: primaryColor } })
            }
          ),
          [...Array(6)].map((_, i) => /* @__PURE__ */ jsx2(
            motion.div,
            {
              className: "absolute w-2 h-2 rounded-full",
              style: {
                top: "50%",
                left: "50%",
                backgroundColor: primaryColor
              },
              animate: {
                x: [0, Math.cos(i * 60 * Math.PI / 180) * 60],
                y: [0, Math.sin(i * 60 * Math.PI / 180) * 60],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              },
              transition: {
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeOut"
              }
            },
            i
          ))
        ] }),
        /* @__PURE__ */ jsx2(
          motion.h3,
          {
            className: "text-2xl font-bold mb-3",
            style: textColor === "inherit" ? {} : { color: textColor },
            animate: { opacity: [0.7, 1, 0.7] },
            transition: { duration: 2, repeat: Infinity },
            children: message
          }
        ),
        /* @__PURE__ */ jsx2(
          motion.p,
          {
            className: "text-sm mb-6",
            style: textColor === "inherit" ? { opacity: 0.6 } : { color: `${textColor}99` },
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.3 },
            children: subMessage
          }
        ),
        /* @__PURE__ */ jsx2("div", { className: "flex justify-center gap-2", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx2(
          motion.div,
          {
            className: "w-2 h-2 rounded-full",
            style: { backgroundColor: primaryColor },
            animate: {
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8]
            },
            transition: {
              duration: 1,
              repeat: Infinity,
              delay: i * 0.15
            }
          },
          i
        )) }),
        /* @__PURE__ */ jsx2(
          motion.div,
          {
            className: "mt-8 space-y-2",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 1 },
            children: statusMessages.map((status, index) => {
              const Icon = iconMap[status.icon];
              return /* @__PURE__ */ jsxs2(
                motion.div,
                {
                  className: "flex items-center justify-center gap-2 text-sm",
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: [0, 1, 1, 0.5], x: 0 },
                  transition: {
                    delay: index * 2,
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: (statusMessages.length - 1) * 2 + 4
                  },
                  children: [
                    /* @__PURE__ */ jsx2(Icon, { className: "w-4 h-4", style: { color: primaryColor } }),
                    /* @__PURE__ */ jsx2("span", { style: textColor === "inherit" ? { opacity: 0.6 } : { color: `${textColor}99` }, children: status.text })
                  ]
                },
                index
              );
            })
          }
        )
      ] })
    }
  ) });
}

// CodeTyping.tsx
import { motion as motion2 } from "framer-motion";
import { useState as useState2, useEffect as useEffect2 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function CodeTyping({ isTyping, onComplete }) {
  const [displayedCode, setDisplayedCode] = useState2("");
  const [currentIndex, setCurrentIndex] = useState2(0);
  const fullCode = `function generateAI() {
  const model = await load();
  const result = model.predict();
  return result;
}`;
  useEffect2(() => {
    if (isTyping && currentIndex < fullCode.length) {
      const timer = setTimeout(() => {
        setDisplayedCode(fullCode.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    } else if (!isTyping) {
      setDisplayedCode("");
      setCurrentIndex(0);
    } else if (currentIndex >= fullCode.length) {
      onComplete?.();
    }
  }, [isTyping, currentIndex, fullCode, onComplete]);
  return /* @__PURE__ */ jsx3("div", { className: "w-full max-w-2xl mx-auto", children: /* @__PURE__ */ jsxs3(
    motion2.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "bg-gray-900 rounded-lg p-6 shadow-2xl",
      children: [
        /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsx3("div", { className: "w-3 h-3 rounded-full bg-red-500" }),
          /* @__PURE__ */ jsx3("div", { className: "w-3 h-3 rounded-full bg-yellow-500" }),
          /* @__PURE__ */ jsx3("div", { className: "w-3 h-3 rounded-full bg-green-500" }),
          /* @__PURE__ */ jsx3("span", { className: "ml-2 text-gray-400 text-sm", children: "code-generator.js" })
        ] }),
        /* @__PURE__ */ jsx3("div", { className: "font-mono text-sm", children: /* @__PURE__ */ jsxs3("pre", { className: "text-gray-100", children: [
          /* @__PURE__ */ jsx3("code", { children: displayedCode }),
          isTyping && currentIndex < fullCode.length && /* @__PURE__ */ jsx3(
            motion2.span,
            {
              animate: { opacity: [1, 0, 1] },
              transition: { duration: 0.8, repeat: Infinity },
              className: "inline-block w-2 h-4 bg-blue-500 ml-1"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx3("div", { className: "mt-4 h-1 bg-gray-800 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx3(
          motion2.div,
          {
            className: "h-full bg-gradient-to-r from-blue-500 to-purple-500",
            initial: { width: "0%" },
            animate: { width: isTyping ? `${currentIndex / fullCode.length * 100}%` : "0%" },
            transition: { duration: 0.3 }
          }
        ) })
      ]
    }
  ) });
}

// LoadingDots.tsx
import { motion as motion3 } from "framer-motion";
import { jsx as jsx4 } from "react/jsx-runtime";
function LoadingDots({ size = "md", color = "#6366F1" }) {
  const sizeMap5 = {
    sm: 8,
    md: 12,
    lg: 16
  };
  const dotSize = sizeMap5[size];
  const bounceTransition = {
    duration: 0.5,
    repeat: Infinity,
    ease: "easeInOut"
  };
  return /* @__PURE__ */ jsx4("div", { className: "flex items-center justify-center gap-2 py-8", children: [0, 1, 2].map((index) => /* @__PURE__ */ jsx4(
    motion3.div,
    {
      style: {
        width: dotSize,
        height: dotSize,
        backgroundColor: color,
        borderRadius: "50%"
      },
      animate: {
        y: [0, -20, 0]
      },
      transition: {
        ...bounceTransition,
        delay: index * 0.15
      }
    },
    index
  )) });
}

// Skeleton.tsx
import { motion as motion4 } from "framer-motion";
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
var sizeMap = {
  sm: { avatar: 32, text: 12, button: 32 },
  md: { avatar: 40, text: 16, button: 40 },
  lg: { avatar: 56, text: 20, button: 48 },
  xl: { avatar: 80, text: 24, button: 56 }
};
var roundedMap = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full"
};
function Skeleton({
  variant = "text",
  lines = 1,
  size = "md",
  width,
  height,
  rounded = "md",
  animation = "shimmer",
  className = ""
}) {
  const baseClasses = `bg-gray-200 dark:bg-gray-700 ${roundedMap[rounded]}`;
  const animationClasses = {
    pulse: "animate-pulse",
    shimmer: "",
    wave: ""
  };
  const ShimmerOverlay = () => /* @__PURE__ */ jsx5(
    motion4.div,
    {
      className: "absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent",
      animate: { translateX: ["calc(-100%)", "calc(100%)"] },
      transition: { duration: 1.5, repeat: Infinity, ease: "linear" }
    }
  );
  const WaveOverlay = () => /* @__PURE__ */ jsx5(
    motion4.div,
    {
      className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent",
      animate: {
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.02, 1]
      },
      transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
    }
  );
  const renderAnimation = () => {
    if (animation === "shimmer") return /* @__PURE__ */ jsx5(ShimmerOverlay, {});
    if (animation === "wave") return /* @__PURE__ */ jsx5(WaveOverlay, {});
    return null;
  };
  if (variant === "text") {
    return /* @__PURE__ */ jsx5("div", { className: `space-y-2 ${className}`, children: Array.from({ length: lines }).map((_, i) => /* @__PURE__ */ jsx5(
      "div",
      {
        className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative`,
        style: {
          width: i === lines - 1 && lines > 1 ? "75%" : width || "100%",
          height: height || sizeMap[size].text
        },
        children: renderAnimation()
      },
      i
    )) });
  }
  if (variant === "avatar") {
    const avatarSize = sizeMap[size].avatar;
    return /* @__PURE__ */ jsx5(
      "div",
      {
        className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative rounded-full`,
        style: {
          width: width || avatarSize,
          height: height || avatarSize
        },
        children: renderAnimation()
      }
    );
  }
  if (variant === "card") {
    return /* @__PURE__ */ jsxs4("div", { className: `${className} space-y-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg`, children: [
      /* @__PURE__ */ jsx5(
        "div",
        {
          className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative w-full`,
          style: { height: 160 },
          children: renderAnimation()
        }
      ),
      /* @__PURE__ */ jsx5(
        "div",
        {
          className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative`,
          style: { width: "70%", height: 20 },
          children: renderAnimation()
        }
      ),
      /* @__PURE__ */ jsxs4("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx5(
          "div",
          {
            className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative`,
            style: { width: "100%", height: 14 },
            children: renderAnimation()
          }
        ),
        /* @__PURE__ */ jsx5(
          "div",
          {
            className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative`,
            style: { width: "85%", height: 14 },
            children: renderAnimation()
          }
        )
      ] })
    ] });
  }
  if (variant === "image") {
    return /* @__PURE__ */ jsxs4(
      "div",
      {
        className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative ${className}`,
        style: {
          width: width || "100%",
          height: height || 200
        },
        children: [
          /* @__PURE__ */ jsx5("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx5("svg", { className: "w-10 h-10 text-gray-300 dark:text-gray-600", fill: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx5("path", { d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" }) }) }),
          renderAnimation()
        ]
      }
    );
  }
  if (variant === "button") {
    return /* @__PURE__ */ jsx5(
      "div",
      {
        className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative ${className}`,
        style: {
          width: width || 120,
          height: height || sizeMap[size].button
        },
        children: renderAnimation()
      }
    );
  }
  return /* @__PURE__ */ jsx5(
    "div",
    {
      className: `${baseClasses} ${animationClasses[animation]} overflow-hidden relative ${className}`,
      style: { width: width || "100%", height: height || 40 },
      children: renderAnimation()
    }
  );
}
function SkeletonText({ lines = 3, ...props }) {
  return /* @__PURE__ */ jsx5(Skeleton, { variant: "text", lines, ...props });
}
function SkeletonAvatar({ size = "md", ...props }) {
  return /* @__PURE__ */ jsx5(Skeleton, { variant: "avatar", size, rounded: "full", ...props });
}
function SkeletonCard(props) {
  return /* @__PURE__ */ jsx5(Skeleton, { variant: "card", ...props });
}
function SkeletonImage({ ...props }) {
  return /* @__PURE__ */ jsx5(Skeleton, { variant: "image", ...props });
}
function SkeletonList({
  count = 3,
  gap = 16,
  ...props
}) {
  return /* @__PURE__ */ jsx5("div", { className: "space-y-4", style: { gap }, children: Array.from({ length: count }).map((_, i) => /* @__PURE__ */ jsxs4("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ jsx5(SkeletonAvatar, { size: "md", ...props }),
    /* @__PURE__ */ jsxs4("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsx5(Skeleton, { variant: "text", width: "60%", height: 16, ...props }),
      /* @__PURE__ */ jsx5(Skeleton, { variant: "text", width: "40%", height: 12, ...props })
    ] })
  ] }, i)) });
}

// Shimmer.tsx
import { motion as motion5 } from "framer-motion";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var gradientMap = {
  light: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
  dark: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
  colored: "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.2) 50%, transparent 100%)"
};
var directionMap = {
  "left-right": { x: ["-100%", "100%"], y: 0 },
  "right-left": { x: ["100%", "-100%"], y: 0 },
  "top-bottom": { x: 0, y: ["-100%", "100%"] },
  "bottom-top": { x: 0, y: ["100%", "-100%"] },
  "diagonal": { x: ["-100%", "100%"], y: ["-100%", "100%"] }
};
function Shimmer({
  children,
  duration = 1.5,
  color = "light",
  gradient,
  direction = "left-right",
  animate = true,
  className = ""
}) {
  const shimmerGradient = gradient || gradientMap[color];
  const movement = directionMap[direction];
  return /* @__PURE__ */ jsxs5("div", { className: `relative overflow-hidden ${className}`, children: [
    children,
    animate && /* @__PURE__ */ jsx6(
      motion5.div,
      {
        className: "absolute inset-0 pointer-events-none",
        style: { background: shimmerGradient },
        animate: {
          x: movement.x,
          y: movement.y
        },
        transition: {
          duration,
          repeat: Infinity,
          ease: "linear"
        }
      }
    )
  ] });
}
var roundedClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full"
};
function ShimmerBlock({
  width = "100%",
  height = 100,
  rounded = "lg",
  className = "",
  duration = 1.5
}) {
  return /* @__PURE__ */ jsx6(Shimmer, { duration, className: `${roundedClasses[rounded]} ${className}`, children: /* @__PURE__ */ jsx6(
    "div",
    {
      className: `bg-gray-200 dark:bg-gray-700 ${roundedClasses[rounded]}`,
      style: { width, height }
    }
  ) });
}
function ShimmerText({
  lines = 3,
  lineHeight = 16,
  gap = 8,
  className = "",
  duration = 1.5
}) {
  return /* @__PURE__ */ jsx6("div", { className: `space-y-2 ${className}`, style: { gap }, children: Array.from({ length: lines }).map((_, i) => /* @__PURE__ */ jsx6(Shimmer, { duration: duration + i * 0.1, children: /* @__PURE__ */ jsx6(
    "div",
    {
      className: "bg-gray-200 dark:bg-gray-700 rounded",
      style: {
        height: lineHeight,
        width: i === lines - 1 ? "70%" : "100%"
      }
    }
  ) }, i)) });
}
function ShimmerAvatar({
  size = 48,
  className = "",
  duration = 1.5
}) {
  return /* @__PURE__ */ jsx6(Shimmer, { duration, className: `rounded-full ${className}`, children: /* @__PURE__ */ jsx6(
    "div",
    {
      className: "bg-gray-200 dark:bg-gray-700 rounded-full",
      style: { width: size, height: size }
    }
  ) });
}
function ShimmerCard({
  className = "",
  duration = 1.5,
  imageHeight = 160
}) {
  return /* @__PURE__ */ jsxs5("div", { className: `border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden ${className}`, children: [
    /* @__PURE__ */ jsx6(Shimmer, { duration, children: /* @__PURE__ */ jsx6(
      "div",
      {
        className: "bg-gray-200 dark:bg-gray-700",
        style: { height: imageHeight }
      }
    ) }),
    /* @__PURE__ */ jsxs5("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsx6(Shimmer, { duration, children: /* @__PURE__ */ jsx6("div", { className: "h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" }) }),
      /* @__PURE__ */ jsx6(Shimmer, { duration: duration + 0.1, children: /* @__PURE__ */ jsx6("div", { className: "h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" }) }),
      /* @__PURE__ */ jsx6(Shimmer, { duration: duration + 0.2, children: /* @__PURE__ */ jsx6("div", { className: "h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" }) }),
      /* @__PURE__ */ jsxs5("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsx6(Shimmer, { duration, children: /* @__PURE__ */ jsx6("div", { className: "h-8 bg-gray-200 dark:bg-gray-700 rounded-md w-20" }) }),
        /* @__PURE__ */ jsx6(Shimmer, { duration: duration + 0.1, children: /* @__PURE__ */ jsx6("div", { className: "h-8 bg-gray-200 dark:bg-gray-700 rounded-md w-20" }) })
      ] })
    ] })
  ] });
}
function ShimmerTable({
  rows = 5,
  cols = 4,
  className = "",
  duration = 1.5
}) {
  return /* @__PURE__ */ jsxs5("div", { className: `border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden ${className}`, children: [
    /* @__PURE__ */ jsx6("div", { className: "bg-gray-100 dark:bg-gray-800 p-3 flex gap-4", children: Array.from({ length: cols }).map((_, i) => /* @__PURE__ */ jsx6(Shimmer, { duration, className: "flex-1", children: /* @__PURE__ */ jsx6("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded" }) }, i)) }),
    Array.from({ length: rows }).map((_, rowIndex) => /* @__PURE__ */ jsx6(
      "div",
      {
        className: "p-3 flex gap-4 border-t border-gray-200 dark:border-gray-700",
        children: Array.from({ length: cols }).map((_2, colIndex) => /* @__PURE__ */ jsx6(
          Shimmer,
          {
            duration: duration + rowIndex * 0.05,
            className: "flex-1",
            children: /* @__PURE__ */ jsx6("div", { className: "h-4 bg-gray-200 dark:bg-gray-700 rounded" })
          },
          colIndex
        ))
      },
      rowIndex
    ))
  ] });
}
function ShimmerButton({
  width = 120,
  height = 40,
  className = "",
  duration = 1.5
}) {
  return /* @__PURE__ */ jsx6(Shimmer, { duration, className: `rounded-lg ${className}`, children: /* @__PURE__ */ jsx6(
    "div",
    {
      className: "bg-gray-200 dark:bg-gray-700 rounded-lg",
      style: { width, height }
    }
  ) });
}
function ShimmerPage({ variant = "dashboard", className = "" }) {
  if (variant === "article") {
    return /* @__PURE__ */ jsxs5("div", { className: `max-w-3xl mx-auto space-y-6 p-6 ${className}`, children: [
      /* @__PURE__ */ jsx6(ShimmerBlock, { height: 300, rounded: "xl" }),
      /* @__PURE__ */ jsx6(ShimmerBlock, { width: "60%", height: 32 }),
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx6(ShimmerAvatar, { size: 40 }),
        /* @__PURE__ */ jsxs5("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx6(ShimmerBlock, { width: 120, height: 16 }),
          /* @__PURE__ */ jsx6(ShimmerBlock, { width: 80, height: 12, className: "mt-1" })
        ] })
      ] }),
      /* @__PURE__ */ jsx6(ShimmerText, { lines: 8 })
    ] });
  }
  if (variant === "profile") {
    return /* @__PURE__ */ jsxs5("div", { className: `max-w-2xl mx-auto space-y-6 p-6 ${className}`, children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsx6(ShimmerAvatar, { size: 100 }),
        /* @__PURE__ */ jsxs5("div", { className: "flex-1 space-y-2", children: [
          /* @__PURE__ */ jsx6(ShimmerBlock, { width: "50%", height: 24 }),
          /* @__PURE__ */ jsx6(ShimmerBlock, { width: "30%", height: 16 }),
          /* @__PURE__ */ jsx6(ShimmerBlock, { width: "70%", height: 14 })
        ] })
      ] }),
      /* @__PURE__ */ jsx6(ShimmerText, { lines: 4 }),
      /* @__PURE__ */ jsxs5("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsx6(ShimmerCard, {}),
        /* @__PURE__ */ jsx6(ShimmerCard, {}),
        /* @__PURE__ */ jsx6(ShimmerCard, {})
      ] })
    ] });
  }
  if (variant === "list") {
    return /* @__PURE__ */ jsx6("div", { className: `space-y-4 p-6 ${className}`, children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxs5("div", { className: "flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg", children: [
      /* @__PURE__ */ jsx6(ShimmerAvatar, { size: 48 }),
      /* @__PURE__ */ jsxs5("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsx6(ShimmerBlock, { width: "40%", height: 16 }),
        /* @__PURE__ */ jsx6(ShimmerBlock, { width: "60%", height: 12 })
      ] }),
      /* @__PURE__ */ jsx6(ShimmerButton, { width: 80, height: 32 })
    ] }, i)) });
  }
  return /* @__PURE__ */ jsxs5("div", { className: `grid grid-cols-4 gap-6 p-6 ${className}`, children: [
    Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ jsx6(ShimmerCard, { imageHeight: 0 }, i)),
    /* @__PURE__ */ jsx6("div", { className: "col-span-3", children: /* @__PURE__ */ jsx6(ShimmerBlock, { height: 400 }) }),
    /* @__PURE__ */ jsxs5("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsx6(ShimmerCard, { imageHeight: 100 }),
      /* @__PURE__ */ jsx6(ShimmerCard, { imageHeight: 100 })
    ] }),
    /* @__PURE__ */ jsx6("div", { className: "col-span-4", children: /* @__PURE__ */ jsx6(ShimmerTable, { rows: 5, cols: 5 }) })
  ] });
}

// PulseCircle.tsx
import { motion as motion6 } from "framer-motion";
import { useState as useState3, useEffect as useEffect3 } from "react";
import { Fragment, jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
function PulseCircle({ isActive, progress = 0, onComplete }) {
  const [internalProgress, setInternalProgress] = useState3(0);
  useEffect3(() => {
    if (isActive && internalProgress < 100) {
      const timer = setTimeout(() => {
        setInternalProgress((prev) => Math.min(prev + 2, 100));
      }, 100);
      return () => clearTimeout(timer);
    } else if (!isActive) {
      setInternalProgress(0);
    } else if (internalProgress >= 100) {
      onComplete?.();
    }
  }, [isActive, internalProgress, onComplete]);
  const currentProgress = progress || internalProgress;
  const circumference = 2 * Math.PI * 50;
  const strokeDashoffset = circumference - currentProgress / 100 * circumference;
  return /* @__PURE__ */ jsx7("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxs6("div", { className: "relative", children: [
    isActive && /* @__PURE__ */ jsxs6(Fragment, { children: [
      /* @__PURE__ */ jsx7(
        motion6.div,
        {
          className: "absolute inset-0 rounded-full border-4 border-blue-400",
          animate: {
            scale: [1, 1.8],
            opacity: [0.6, 0]
          },
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }
        }
      ),
      /* @__PURE__ */ jsx7(
        motion6.div,
        {
          className: "absolute inset-0 rounded-full border-4 border-purple-400",
          animate: {
            scale: [1, 1.6],
            opacity: [0.6, 0]
          },
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.5
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxs6("div", { className: "relative w-32 h-32", children: [
      /* @__PURE__ */ jsxs6("svg", { className: "w-full h-full transform -rotate-90", children: [
        /* @__PURE__ */ jsx7(
          "circle",
          {
            cx: "64",
            cy: "64",
            r: "50",
            stroke: "#E5E7EB",
            strokeWidth: "8",
            fill: "none"
          }
        ),
        /* @__PURE__ */ jsx7(
          motion6.circle,
          {
            cx: "64",
            cy: "64",
            r: "50",
            stroke: "url(#gradient)",
            strokeWidth: "8",
            fill: "none",
            strokeLinecap: "round",
            initial: { strokeDasharray: circumference, strokeDashoffset: circumference },
            animate: { strokeDashoffset },
            transition: { duration: 0.5 }
          }
        ),
        /* @__PURE__ */ jsx7("defs", { children: /* @__PURE__ */ jsxs6("linearGradient", { id: "gradient", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ jsx7("stop", { offset: "0%", stopColor: "#6366F1" }),
          /* @__PURE__ */ jsx7("stop", { offset: "100%", stopColor: "#A855F7" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxs6(
          motion6.div,
          {
            animate: isActive ? { scale: [1, 1.1, 1] } : {},
            transition: { duration: 1, repeat: Infinity },
            className: "text-3xl font-bold text-gray-900",
            children: [
              Math.round(currentProgress),
              "%"
            ]
          }
        ),
        /* @__PURE__ */ jsx7("div", { className: "text-xs text-gray-500 mt-1", children: isActive ? "Processing" : "Ready" })
      ] })
    ] }),
    currentProgress >= 100 && /* @__PURE__ */ jsx7(
      motion6.div,
      {
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        className: "absolute inset-0 flex items-center justify-center",
        children: /* @__PURE__ */ jsx7("div", { className: "w-32 h-32 bg-green-500 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx7(
          motion6.svg,
          {
            width: "64",
            height: "64",
            viewBox: "0 0 24 24",
            fill: "none",
            initial: { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { duration: 0.5 },
            children: /* @__PURE__ */ jsx7(
              motion6.path,
              {
                d: "M5 13l4 4L19 7",
                stroke: "white",
                strokeWidth: "3",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          }
        ) })
      }
    )
  ] }) });
}

// DataProcessing.tsx
import { motion as motion7, AnimatePresence as AnimatePresence2 } from "framer-motion";
import { useState as useState4, useEffect as useEffect4 } from "react";
import { Database, Cpu, CheckCircle } from "lucide-react";
import { Fragment as Fragment2, jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
function DataProcessing({ isProcessing, onComplete }) {
  const [stage, setStage] = useState4("input");
  const [dataCount, setDataCount] = useState4(0);
  useEffect4(() => {
    if (isProcessing) {
      const inputTimer = setTimeout(() => setStage("processing"), 800);
      const processTimer = setTimeout(() => setStage("output"), 2500);
      const outputTimer = setTimeout(() => setStage("complete"), 4e3);
      const counterInterval = setInterval(() => {
        setDataCount((prev) => Math.min(prev + 1, 100));
      }, 40);
      return () => {
        clearTimeout(inputTimer);
        clearTimeout(processTimer);
        clearTimeout(outputTimer);
        clearInterval(counterInterval);
      };
    } else {
      setStage("input");
      setDataCount(0);
    }
  }, [isProcessing]);
  useEffect4(() => {
    if (stage === "complete") {
      onComplete?.();
    }
  }, [stage, onComplete]);
  return /* @__PURE__ */ jsx8("div", { className: "w-full max-w-4xl mx-auto py-8", children: /* @__PURE__ */ jsxs7("div", { className: "relative", children: [
    /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxs7(
        motion7.div,
        {
          className: `flex flex-col items-center ${stage === "input" ? "opacity-100" : "opacity-50"}`,
          animate: stage === "input" ? { scale: [1, 1.05, 1] } : {},
          transition: { duration: 0.5, repeat: stage === "input" ? Infinity : 0 },
          children: [
            /* @__PURE__ */ jsx8("div", { className: `w-16 h-16 rounded-full flex items-center justify-center ${stage === "input" ? "bg-blue-500" : "bg-gray-300"}`, children: /* @__PURE__ */ jsx8(Database, { className: "w-8 h-8 text-white" }) }),
            /* @__PURE__ */ jsx8("p", { className: "text-sm font-medium mt-2", children: "Input" })
          ]
        }
      ),
      /* @__PURE__ */ jsx8("div", { className: "flex-1 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx8(
        motion7.div,
        {
          className: "h-full bg-blue-500",
          initial: { width: "0%" },
          animate: { width: stage !== "input" ? "100%" : "0%" },
          transition: { duration: 0.5 }
        }
      ) }),
      /* @__PURE__ */ jsxs7(
        motion7.div,
        {
          className: `flex flex-col items-center ${stage === "processing" ? "opacity-100" : "opacity-50"}`,
          animate: stage === "processing" ? { rotate: [0, 360] } : {},
          transition: { duration: 2, repeat: stage === "processing" ? Infinity : 0, ease: "linear" },
          children: [
            /* @__PURE__ */ jsx8("div", { className: `w-16 h-16 rounded-full flex items-center justify-center ${stage === "processing" ? "bg-purple-500" : "bg-gray-300"}`, children: /* @__PURE__ */ jsx8(Cpu, { className: "w-8 h-8 text-white" }) }),
            /* @__PURE__ */ jsx8("p", { className: "text-sm font-medium mt-2", children: "Processing" })
          ]
        }
      ),
      /* @__PURE__ */ jsx8("div", { className: "flex-1 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx8(
        motion7.div,
        {
          className: "h-full bg-purple-500",
          initial: { width: "0%" },
          animate: { width: stage === "output" || stage === "complete" ? "100%" : "0%" },
          transition: { duration: 0.5 }
        }
      ) }),
      /* @__PURE__ */ jsxs7(
        motion7.div,
        {
          className: `flex flex-col items-center ${stage === "output" || stage === "complete" ? "opacity-100" : "opacity-50"}`,
          animate: stage === "complete" ? { scale: [1, 1.2, 1] } : {},
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsx8("div", { className: `w-16 h-16 rounded-full flex items-center justify-center ${stage === "complete" ? "bg-green-500" : stage === "output" ? "bg-indigo-500" : "bg-gray-300"}`, children: /* @__PURE__ */ jsx8(CheckCircle, { className: "w-8 h-8 text-white" }) }),
            /* @__PURE__ */ jsx8("p", { className: "text-sm font-medium mt-2", children: "Complete" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs7("div", { className: "relative h-48 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg overflow-hidden", children: [
      /* @__PURE__ */ jsx8(AnimatePresence2, { children: isProcessing && stage !== "complete" && /* @__PURE__ */ jsx8(Fragment2, { children: [...Array(3)].map((_, i) => /* @__PURE__ */ jsx8(
        motion7.div,
        {
          className: "absolute top-1/2 left-0 w-32 h-24 bg-white rounded-lg shadow-lg border-2 border-blue-300 flex items-center justify-center",
          initial: { x: -150, y: -50 },
          animate: {
            x: [
              -150,
              150,
              stage === "processing" || stage === "output" ? 400 : 150,
              stage === "output" ? 700 : 400
            ],
            rotate: stage === "processing" ? [0, 360, 720] : 0
          },
          transition: {
            duration: 4,
            delay: i * 0.3,
            times: [0, 0.25, 0.6, 1],
            repeat: Infinity
          },
          exit: { opacity: 0 },
          children: /* @__PURE__ */ jsxs7("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx8(Database, { className: "w-6 h-6 mx-auto text-blue-500" }),
            /* @__PURE__ */ jsxs7("p", { className: "text-xs mt-1", children: [
              "Data ",
              i + 1
            ] })
          ] })
        },
        i
      )) }) }),
      /* @__PURE__ */ jsxs7("div", { className: "absolute bottom-4 left-4 right-4 flex justify-between items-center", children: [
        /* @__PURE__ */ jsxs7("div", { className: "bg-white px-4 py-2 rounded-lg shadow", children: [
          /* @__PURE__ */ jsx8("p", { className: "text-xs text-gray-500", children: "Processed" }),
          /* @__PURE__ */ jsx8("p", { className: "text-2xl font-bold text-blue-600", children: dataCount })
        ] }),
        /* @__PURE__ */ jsxs7("div", { className: "bg-white px-4 py-2 rounded-lg shadow", children: [
          /* @__PURE__ */ jsx8("p", { className: "text-xs text-gray-500", children: "Status" }),
          /* @__PURE__ */ jsx8("p", { className: "text-sm font-semibold text-gray-700 capitalize", children: stage })
        ] })
      ] })
    ] })
  ] }) });
}

// ProgressBar.tsx
import { motion as motion8, useSpring, useTransform } from "framer-motion";
import { useEffect as useEffect5, useState as useState5 } from "react";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
var sizeMap2 = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 20
};
var colorMap = {
  blue: { bg: "bg-blue-500", gradient: "from-blue-400 to-blue-600" },
  green: { bg: "bg-green-500", gradient: "from-green-400 to-green-600" },
  purple: { bg: "bg-purple-500", gradient: "from-purple-400 to-purple-600" },
  orange: { bg: "bg-orange-500", gradient: "from-orange-400 to-orange-600" },
  red: { bg: "bg-red-500", gradient: "from-red-400 to-red-600" },
  custom: { bg: "", gradient: "" }
};
var roundedMap2 = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full"
};
function ProgressBar({
  value = 0,
  indeterminate = false,
  variant = "default",
  size = "md",
  color = "blue",
  customColor,
  showLabel = false,
  labelPosition = "outside",
  animationDuration = 500,
  rounded = "full",
  className = "",
  onComplete
}) {
  const [displayValue, setDisplayValue] = useState5(0);
  const springValue = useSpring(0, { duration: animationDuration });
  const width = useTransform(springValue, (v) => `${Math.min(100, Math.max(0, v))}%`);
  useEffect5(() => {
    springValue.set(value);
    const unsubscribe = springValue.on("change", (v) => {
      setDisplayValue(Math.round(v));
    });
    if (value >= 100 && onComplete) {
      const timer = setTimeout(onComplete, animationDuration);
      return () => {
        clearTimeout(timer);
        unsubscribe();
      };
    }
    return unsubscribe;
  }, [value, springValue, animationDuration, onComplete]);
  const height = sizeMap2[size];
  const colors = colorMap[color];
  const getBarStyles = () => {
    const baseStyle = {};
    if (color === "custom" && customColor) {
      baseStyle.backgroundColor = customColor;
    }
    return baseStyle;
  };
  const getBarClasses = () => {
    const classes = ["h-full", "transition-all"];
    if (variant === "default") {
      classes.push(colors.bg);
    } else if (variant === "gradient") {
      classes.push("bg-gradient-to-r", colors.gradient);
    } else if (variant === "striped") {
      classes.push(colors.bg, "bg-stripes");
    } else if (variant === "glow") {
      classes.push(colors.bg, "shadow-lg");
    }
    if (rounded !== "none") {
      classes.push(roundedMap2[rounded]);
    }
    return classes.join(" ");
  };
  if (indeterminate) {
    return /* @__PURE__ */ jsx9("div", { className: `relative overflow-hidden bg-gray-200 dark:bg-gray-700 ${roundedMap2[rounded]} ${className}`, style: { height }, children: /* @__PURE__ */ jsx9(
      motion8.div,
      {
        className: `absolute h-full w-1/3 ${getBarClasses()}`,
        style: getBarStyles(),
        animate: {
          left: ["-33%", "100%"]
        },
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    ) });
  }
  const Label = () => /* @__PURE__ */ jsxs8("span", { className: `text-sm font-medium ${labelPosition === "inside" ? "text-white" : "text-gray-700 dark:text-gray-300"}`, children: [
    displayValue,
    "%"
  ] });
  return /* @__PURE__ */ jsxs8("div", { className, children: [
    showLabel && labelPosition === "top" && /* @__PURE__ */ jsx9("div", { className: "flex justify-between mb-1", children: /* @__PURE__ */ jsx9(Label, {}) }),
    /* @__PURE__ */ jsxs8("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx9(
        "div",
        {
          className: `relative flex-1 overflow-hidden bg-gray-200 dark:bg-gray-700 ${roundedMap2[rounded]}`,
          style: { height },
          children: /* @__PURE__ */ jsxs8(
            motion8.div,
            {
              className: `${getBarClasses()} relative`,
              style: { ...getBarStyles(), width },
              children: [
                variant === "glow" && /* @__PURE__ */ jsx9(
                  motion8.div,
                  {
                    className: "absolute inset-0 opacity-50",
                    style: {
                      background: customColor || (color !== "custom" ? `var(--${color}-500)` : void 0),
                      filter: "blur(8px)"
                    }
                  }
                ),
                variant === "striped" && /* @__PURE__ */ jsx9(
                  motion8.div,
                  {
                    className: "absolute inset-0 bg-stripes-animated",
                    animate: { backgroundPosition: ["0 0", "40px 0"] },
                    transition: { duration: 1, repeat: Infinity, ease: "linear" }
                  }
                ),
                /* @__PURE__ */ jsx9(
                  motion8.div,
                  {
                    className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
                    animate: { x: ["-100%", "100%"] },
                    transition: { duration: 2, repeat: Infinity, ease: "linear" }
                  }
                ),
                showLabel && labelPosition === "inside" && size !== "xs" && size !== "sm" && /* @__PURE__ */ jsx9("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx9(Label, {}) })
              ]
            }
          )
        }
      ),
      showLabel && labelPosition === "outside" && /* @__PURE__ */ jsx9(Label, {})
    ] })
  ] });
}
function StepProgress({ steps, currentStep, color = "blue", customColor }) {
  const progress = currentStep / (steps.length - 1) * 100;
  return /* @__PURE__ */ jsx9("div", { className: "w-full", children: /* @__PURE__ */ jsxs8("div", { className: "relative", children: [
    /* @__PURE__ */ jsx9("div", { className: "absolute top-4 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 rounded-full" }),
    /* @__PURE__ */ jsx9(
      motion8.div,
      {
        className: `absolute top-4 left-0 h-1 rounded-full ${colorMap[color].bg}`,
        style: { backgroundColor: customColor },
        initial: { width: 0 },
        animate: { width: `${progress}%` },
        transition: { duration: 0.5 }
      }
    ),
    /* @__PURE__ */ jsx9("div", { className: "relative flex justify-between", children: steps.map((step, index) => {
      const isCompleted = index <= currentStep;
      const isCurrent = index === currentStep;
      return /* @__PURE__ */ jsxs8("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ jsx9(
          motion8.div,
          {
            className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 ${isCompleted ? `${colorMap[color].bg} border-transparent text-white` : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500"}`,
            style: isCompleted && customColor ? { backgroundColor: customColor, borderColor: customColor } : void 0,
            initial: false,
            animate: isCurrent ? { scale: [1, 1.1, 1] } : {},
            transition: { duration: 0.3 },
            children: isCompleted ? /* @__PURE__ */ jsx9("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx9("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }) }) : index + 1
          }
        ),
        /* @__PURE__ */ jsx9("span", { className: `mt-2 text-xs ${isCurrent ? "font-medium text-gray-900 dark:text-white" : "text-gray-500"}`, children: step })
      ] }, index);
    }) })
  ] }) });
}
function CircularProgress({
  value = 0,
  size = 80,
  strokeWidth = 8,
  color = "blue",
  customColor,
  showLabel = true,
  indeterminate = false
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - value / 100 * circumference;
  const strokeColor = customColor || (color !== "custom" ? void 0 : "#3B82F6");
  if (indeterminate) {
    return /* @__PURE__ */ jsx9("div", { className: "relative", style: { width: size, height: size }, children: /* @__PURE__ */ jsxs8(
      motion8.svg,
      {
        width: size,
        height: size,
        animate: { rotate: 360 },
        transition: { duration: 1.5, repeat: Infinity, ease: "linear" },
        children: [
          /* @__PURE__ */ jsx9(
            "circle",
            {
              className: "text-gray-200 dark:text-gray-700",
              strokeWidth,
              stroke: "currentColor",
              fill: "transparent",
              r: radius,
              cx: size / 2,
              cy: size / 2
            }
          ),
          /* @__PURE__ */ jsx9(
            "circle",
            {
              className: colorMap[color].bg.replace("bg-", "text-"),
              strokeWidth,
              strokeDasharray: circumference,
              strokeDashoffset: circumference * 0.75,
              strokeLinecap: "round",
              stroke: strokeColor || "currentColor",
              fill: "transparent",
              r: radius,
              cx: size / 2,
              cy: size / 2
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxs8("div", { className: "relative", style: { width: size, height: size }, children: [
    /* @__PURE__ */ jsxs8("svg", { width: size, height: size, className: "-rotate-90", children: [
      /* @__PURE__ */ jsx9(
        "circle",
        {
          className: "text-gray-200 dark:text-gray-700",
          strokeWidth,
          stroke: "currentColor",
          fill: "transparent",
          r: radius,
          cx: size / 2,
          cy: size / 2
        }
      ),
      /* @__PURE__ */ jsx9(
        motion8.circle,
        {
          className: colorMap[color].bg.replace("bg-", "text-"),
          strokeWidth,
          strokeDasharray: circumference,
          initial: { strokeDashoffset: circumference },
          animate: { strokeDashoffset: offset },
          transition: { duration: 0.5, ease: "easeOut" },
          strokeLinecap: "round",
          stroke: strokeColor || "currentColor",
          fill: "transparent",
          r: radius,
          cx: size / 2,
          cy: size / 2
        }
      )
    ] }),
    showLabel && /* @__PURE__ */ jsx9("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs8("span", { className: "text-lg font-semibold text-gray-700 dark:text-gray-300", children: [
      Math.round(value),
      "%"
    ] }) })
  ] });
}

// FloatingLogin.tsx
import { motion as motion9 } from "framer-motion";
import { useState as useState6 } from "react";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Fragment as Fragment3, jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
var GoogleIcon = () => /* @__PURE__ */ jsxs9("svg", { viewBox: "0 0 24 24", className: "w-5 h-5", children: [
  /* @__PURE__ */ jsx10(
    "path",
    {
      fill: "#4285F4",
      d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    }
  ),
  /* @__PURE__ */ jsx10(
    "path",
    {
      fill: "#34A853",
      d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    }
  ),
  /* @__PURE__ */ jsx10(
    "path",
    {
      fill: "#FBBC05",
      d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    }
  ),
  /* @__PURE__ */ jsx10(
    "path",
    {
      fill: "#EA4335",
      d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    }
  )
] });
var AppleIcon = ({ color }) => /* @__PURE__ */ jsx10("svg", { viewBox: "0 0 24 24", className: "w-5 h-5", fill: color, children: /* @__PURE__ */ jsx10("path", { d: "M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" }) });
function FloatingLogin({
  onLogin,
  onGoogleLogin,
  onAppleLogin,
  mode = "light",
  primaryColor = "#6366F1",
  backgroundColor,
  textColor,
  floatingEnabled = true,
  floatIntensity = 5,
  title = "Welcome back",
  subtitle = "Sign in to your account"
}) {
  const [email, setEmail] = useState6("");
  const [password, setPassword] = useState6("");
  const [showPassword, setShowPassword] = useState6(false);
  const [rememberMe, setRememberMe] = useState6(false);
  const [isLoading, setIsLoading] = useState6(false);
  const intensity = Math.min(10, Math.max(1, floatIntensity));
  const yMovement = intensity * 3;
  const xMovement = intensity * 1.5;
  const rotation = intensity * 0.5;
  const colors = {
    bg: backgroundColor || (mode === "dark" ? "#1F2937" : "#ffffff"),
    text: textColor || (mode === "dark" ? "#F9FAFB" : "#1F2937"),
    textMuted: mode === "dark" ? "#9CA3AF" : "#6B7280",
    inputBg: mode === "dark" ? "#374151" : "#F9FAFB",
    inputBorder: mode === "dark" ? "#4B5563" : "#E5E7EB",
    divider: mode === "dark" ? "#4B5563" : "#E5E7EB",
    socialBg: mode === "dark" ? "#374151" : "#ffffff",
    socialBorder: mode === "dark" ? "#4B5563" : "#E5E7EB"
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!onLogin) return;
    setIsLoading(true);
    try {
      await onLogin({ email, password, rememberMe });
    } finally {
      setIsLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    if (!onGoogleLogin) return;
    setIsLoading(true);
    try {
      await onGoogleLogin();
    } finally {
      setIsLoading(false);
    }
  };
  const handleAppleLogin = async () => {
    if (!onAppleLogin) return;
    setIsLoading(true);
    try {
      await onAppleLogin();
    } finally {
      setIsLoading(false);
    }
  };
  const floatingAnimation = floatingEnabled ? {
    y: [0, -yMovement, 0, yMovement * 0.5, 0],
    x: [0, xMovement, 0, -xMovement * 0.7, 0],
    rotate: [0, rotation, 0, -rotation * 0.5, 0]
  } : {};
  const floatingTransition = floatingEnabled ? {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  } : {};
  return /* @__PURE__ */ jsxs9("div", { className: "relative w-full max-w-md mx-auto", style: { perspective: "1000px" }, children: [
    floatingEnabled && /* @__PURE__ */ jsx10(
      motion9.div,
      {
        className: "absolute inset-x-8 bottom-0 h-8 rounded-full blur-2xl",
        style: {
          background: `radial-gradient(ellipse, ${mode === "dark" ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.15)"} 0%, transparent 70%)`
        },
        animate: {
          scale: [1, 1.1, 1, 0.95, 1],
          opacity: [0.5, 0.3, 0.5, 0.6, 0.5]
        },
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    ),
    /* @__PURE__ */ jsxs9(
      motion9.div,
      {
        initial: { opacity: 0, y: 30, scale: 0.95 },
        animate: {
          opacity: 1,
          y: 0,
          scale: 1,
          ...floatingAnimation
        },
        transition: {
          opacity: { duration: 0.5 },
          y: { duration: 0.5 },
          scale: { duration: 0.5 },
          ...floatingTransition
        },
        className: "relative rounded-2xl p-8",
        style: {
          backgroundColor: colors.bg,
          boxShadow: mode === "dark" ? "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.1)" : "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.05)",
          transformStyle: "preserve-3d"
        },
        children: [
          floatingEnabled && /* @__PURE__ */ jsxs9(Fragment3, { children: [
            /* @__PURE__ */ jsx10(
              motion9.div,
              {
                className: "absolute -top-3 -right-3 w-6 h-6 rounded-full",
                style: { backgroundColor: primaryColor, opacity: 0.6 },
                animate: {
                  y: [0, -10, 0],
                  x: [0, 5, 0],
                  scale: [1, 1.2, 1]
                },
                transition: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }
            ),
            /* @__PURE__ */ jsx10(
              motion9.div,
              {
                className: "absolute -bottom-2 -left-2 w-4 h-4 rounded-full",
                style: { backgroundColor: primaryColor, opacity: 0.4 },
                animate: {
                  y: [0, 8, 0],
                  x: [0, -6, 0],
                  scale: [1, 0.8, 1]
                },
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }
              }
            ),
            /* @__PURE__ */ jsx10(
              motion9.div,
              {
                className: "absolute top-1/2 -left-4 w-3 h-3 rounded-full",
                style: { backgroundColor: primaryColor, opacity: 0.3 },
                animate: {
                  y: [0, -15, 0],
                  rotate: [0, 180, 360]
                },
                transition: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxs9("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsx10(
              motion9.h2,
              {
                className: "text-2xl font-bold mb-2",
                style: { color: colors.text },
                animate: floatingEnabled ? { y: [0, -2, 0] } : {},
                transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                children: title
              }
            ),
            /* @__PURE__ */ jsx10("p", { style: { color: colors.textMuted }, children: subtitle })
          ] }),
          /* @__PURE__ */ jsxs9("div", { className: "space-y-3 mb-6", children: [
            /* @__PURE__ */ jsxs9(
              motion9.button,
              {
                whileHover: { scale: 1.02, y: -2 },
                whileTap: { scale: 0.98 },
                onClick: handleGoogleLogin,
                disabled: isLoading,
                className: "w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border transition-colors disabled:opacity-50",
                style: {
                  backgroundColor: colors.socialBg,
                  borderColor: colors.socialBorder,
                  color: colors.text
                },
                children: [
                  /* @__PURE__ */ jsx10(GoogleIcon, {}),
                  /* @__PURE__ */ jsx10("span", { className: "font-medium", children: "Continue with Google" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs9(
              motion9.button,
              {
                whileHover: { scale: 1.02, y: -2 },
                whileTap: { scale: 0.98 },
                onClick: handleAppleLogin,
                disabled: isLoading,
                className: "w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border transition-colors disabled:opacity-50",
                style: {
                  backgroundColor: colors.socialBg,
                  borderColor: colors.socialBorder,
                  color: colors.text
                },
                children: [
                  /* @__PURE__ */ jsx10(AppleIcon, { color: colors.text }),
                  /* @__PURE__ */ jsx10("span", { className: "font-medium", children: "Continue with Apple" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs9("div", { className: "relative mb-6", children: [
            /* @__PURE__ */ jsx10("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsx10("div", { className: "w-full border-t", style: { borderColor: colors.divider } }) }),
            /* @__PURE__ */ jsx10("div", { className: "relative flex justify-center text-sm", children: /* @__PURE__ */ jsx10(
              "span",
              {
                className: "px-4",
                style: { backgroundColor: colors.bg, color: colors.textMuted },
                children: "or continue with email"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxs9("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
            /* @__PURE__ */ jsxs9("div", { children: [
              /* @__PURE__ */ jsx10(
                "label",
                {
                  className: "block text-sm font-medium mb-2",
                  style: { color: colors.text },
                  children: "Email address"
                }
              ),
              /* @__PURE__ */ jsxs9("div", { className: "relative", children: [
                /* @__PURE__ */ jsx10(
                  Mail,
                  {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5",
                    style: { color: colors.textMuted }
                  }
                ),
                /* @__PURE__ */ jsx10(
                  "input",
                  {
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: "Enter your email",
                    required: true,
                    className: "w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all",
                    style: {
                      backgroundColor: colors.inputBg,
                      borderColor: colors.inputBorder,
                      color: colors.text
                    },
                    onFocus: (e) => {
                      e.target.style.borderColor = primaryColor;
                      e.target.style.boxShadow = `0 0 0 3px ${primaryColor}20`;
                    },
                    onBlur: (e) => {
                      e.target.style.borderColor = colors.inputBorder;
                      e.target.style.boxShadow = "none";
                    }
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs9("div", { children: [
              /* @__PURE__ */ jsx10(
                "label",
                {
                  className: "block text-sm font-medium mb-2",
                  style: { color: colors.text },
                  children: "Password"
                }
              ),
              /* @__PURE__ */ jsxs9("div", { className: "relative", children: [
                /* @__PURE__ */ jsx10(
                  Lock,
                  {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5",
                    style: { color: colors.textMuted }
                  }
                ),
                /* @__PURE__ */ jsx10(
                  "input",
                  {
                    type: showPassword ? "text" : "password",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    placeholder: "Enter your password",
                    required: true,
                    className: "w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all",
                    style: {
                      backgroundColor: colors.inputBg,
                      borderColor: colors.inputBorder,
                      color: colors.text
                    },
                    onFocus: (e) => {
                      e.target.style.borderColor = primaryColor;
                      e.target.style.boxShadow = `0 0 0 3px ${primaryColor}20`;
                    },
                    onBlur: (e) => {
                      e.target.style.borderColor = colors.inputBorder;
                      e.target.style.boxShadow = "none";
                    }
                  }
                ),
                /* @__PURE__ */ jsx10(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowPassword(!showPassword),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 p-1",
                    style: { color: colors.textMuted },
                    children: showPassword ? /* @__PURE__ */ jsx10(EyeOff, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx10(Eye, { className: "w-5 h-5" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs9("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxs9("label", { className: "flex items-center gap-2 cursor-pointer", children: [
                /* @__PURE__ */ jsx10(
                  "input",
                  {
                    type: "checkbox",
                    checked: rememberMe,
                    onChange: (e) => setRememberMe(e.target.checked),
                    className: "w-4 h-4 rounded border-2 cursor-pointer",
                    style: {
                      accentColor: primaryColor,
                      borderColor: colors.inputBorder
                    }
                  }
                ),
                /* @__PURE__ */ jsx10("span", { className: "text-sm", style: { color: colors.textMuted }, children: "Remember me" })
              ] }),
              /* @__PURE__ */ jsx10(
                "button",
                {
                  type: "button",
                  className: "text-sm font-medium hover:underline",
                  style: { color: primaryColor },
                  children: "Forgot password?"
                }
              )
            ] }),
            /* @__PURE__ */ jsx10(
              motion9.button,
              {
                whileHover: { scale: 1.02, y: -2 },
                whileTap: { scale: 0.98 },
                type: "submit",
                disabled: isLoading,
                className: "w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2",
                style: {
                  backgroundColor: primaryColor,
                  boxShadow: `0 10px 30px -10px ${primaryColor}80`
                },
                children: isLoading ? /* @__PURE__ */ jsxs9(Fragment3, { children: [
                  /* @__PURE__ */ jsx10(Loader2, { className: "w-5 h-5 animate-spin" }),
                  "Signing in..."
                ] }) : "Sign in"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs9(
            "p",
            {
              className: "text-center mt-6 text-sm",
              style: { color: colors.textMuted },
              children: [
                "Don't have an account?",
                " ",
                /* @__PURE__ */ jsx10(
                  "button",
                  {
                    className: "font-semibold hover:underline",
                    style: { color: primaryColor },
                    children: "Sign up"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}

// ChatBubble.tsx
import { motion as motion10 } from "framer-motion";
import { Check, CheckCheck, Clock } from "lucide-react";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
var colorStyles = {
  blue: {
    sender: "bg-blue-500 text-white",
    receiver: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
  },
  green: {
    sender: "bg-green-500 text-white",
    receiver: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
  },
  purple: {
    sender: "bg-purple-500 text-white",
    receiver: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
  },
  gray: {
    sender: "bg-gray-600 text-white",
    receiver: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
  },
  gradient: {
    sender: "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
    receiver: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
  }
};
var StatusIcon = ({ status }) => {
  switch (status) {
    case "sending":
      return /* @__PURE__ */ jsx11(Clock, { className: "w-3 h-3 text-white/60" });
    case "sent":
      return /* @__PURE__ */ jsx11(Check, { className: "w-3 h-3 text-white/60" });
    case "delivered":
      return /* @__PURE__ */ jsx11(CheckCheck, { className: "w-3 h-3 text-white/60" });
    case "read":
      return /* @__PURE__ */ jsx11(CheckCheck, { className: "w-3 h-3 text-blue-300" });
    default:
      return null;
  }
};
function ChatBubble({
  message,
  variant = "sender",
  color = "blue",
  animate = true,
  timestamp,
  status,
  className = "",
  delay = 0
}) {
  const isSender = variant === "sender";
  const colorClass = colorStyles[color][variant];
  const bubbleVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      x: isSender ? 20 : -20,
      y: 10
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
        delay
      }
    }
  };
  const Wrapper = animate ? motion10.div : "div";
  const wrapperProps = animate ? {
    initial: "hidden",
    animate: "visible",
    variants: bubbleVariants
  } : {};
  return /* @__PURE__ */ jsx11(
    Wrapper,
    {
      ...wrapperProps,
      className: `flex ${isSender ? "justify-end" : "justify-start"} ${className}`,
      children: /* @__PURE__ */ jsxs10(
        "div",
        {
          className: `
          relative max-w-[80%] px-4 py-2.5 rounded-2xl
          ${colorClass}
          ${isSender ? "rounded-br-md" : "rounded-bl-md"}
          shadow-sm
        `,
          children: [
            /* @__PURE__ */ jsx11("p", { className: "text-sm leading-relaxed whitespace-pre-wrap", children: message }),
            (timestamp || status) && /* @__PURE__ */ jsxs10("div", { className: `flex items-center gap-1 mt-1 ${isSender ? "justify-end" : "justify-start"}`, children: [
              timestamp && /* @__PURE__ */ jsx11("span", { className: `text-[10px] ${isSender ? "text-white/60" : "text-gray-400"}`, children: timestamp }),
              status && isSender && /* @__PURE__ */ jsx11(StatusIcon, { status })
            ] }),
            /* @__PURE__ */ jsx11(
              "div",
              {
                className: `
            absolute bottom-0 w-3 h-3
            ${isSender ? "-right-1" : "-left-1"}
            ${colorStyles[color][variant].split(" ")[0]}
          `,
                style: {
                  clipPath: isSender ? "polygon(0 0, 100% 0, 0 100%)" : "polygon(100% 0, 0 0, 100% 100%)"
                }
              }
            )
          ]
        }
      )
    }
  );
}
function ChatBubbleWithReactions({
  reactions = [],
  ...props
}) {
  return /* @__PURE__ */ jsxs10("div", { className: "relative", children: [
    /* @__PURE__ */ jsx11(ChatBubble, { ...props }),
    reactions.length > 0 && /* @__PURE__ */ jsx11(
      motion10.div,
      {
        initial: { opacity: 0, scale: 0.5 },
        animate: { opacity: 1, scale: 1 },
        className: `
            absolute -bottom-3 flex gap-1
            ${props.variant === "sender" ? "right-2" : "left-2"}
          `,
        children: reactions.map((reaction, i) => /* @__PURE__ */ jsxs10(
          "span",
          {
            className: "inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white dark:bg-gray-800 rounded-full text-xs shadow-sm border border-gray-100 dark:border-gray-700",
            children: [
              /* @__PURE__ */ jsx11("span", { children: reaction.emoji }),
              /* @__PURE__ */ jsx11("span", { className: "text-gray-500 text-[10px]", children: reaction.count })
            ]
          },
          i
        ))
      }
    )
  ] });
}

// ChatTyping.tsx
import { motion as motion11, AnimatePresence as AnimatePresence3 } from "framer-motion";
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
var colorMap2 = {
  gray: "bg-gray-400",
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500"
};
var sizeMap3 = {
  sm: { dot: "w-1.5 h-1.5", container: "px-3 py-2", gap: "gap-1" },
  md: { dot: "w-2 h-2", container: "px-4 py-3", gap: "gap-1.5" },
  lg: { dot: "w-2.5 h-2.5", container: "px-5 py-4", gap: "gap-2" }
};
var DotsAnimation = ({ color, size }) => {
  const dotClass = `${sizeMap3[size].dot} ${colorMap2[color]} rounded-full`;
  return /* @__PURE__ */ jsx12("div", { className: `flex items-center ${sizeMap3[size].gap}`, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx12(
    motion11.div,
    {
      className: dotClass,
      animate: {
        y: [0, -6, 0]
      },
      transition: {
        duration: 0.6,
        repeat: Infinity,
        delay: i * 0.15,
        ease: "easeInOut"
      }
    },
    i
  )) });
};
var PulseAnimation = ({ color, size }) => {
  const dotClass = `${sizeMap3[size].dot} ${colorMap2[color]} rounded-full`;
  return /* @__PURE__ */ jsx12("div", { className: `flex items-center ${sizeMap3[size].gap}`, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx12(
    motion11.div,
    {
      className: dotClass,
      animate: {
        scale: [1, 1.3, 1],
        opacity: [0.5, 1, 0.5]
      },
      transition: {
        duration: 1,
        repeat: Infinity,
        delay: i * 0.2,
        ease: "easeInOut"
      }
    },
    i
  )) });
};
var WaveAnimation = ({ color, size }) => {
  const dotClass = `${sizeMap3[size].dot} ${colorMap2[color]} rounded-full`;
  return /* @__PURE__ */ jsx12("div", { className: `flex items-center ${sizeMap3[size].gap}`, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx12(
    motion11.div,
    {
      className: dotClass,
      animate: {
        y: [0, -4, 0, 4, 0],
        scale: [1, 1.1, 1, 0.9, 1]
      },
      transition: {
        duration: 1.2,
        repeat: Infinity,
        delay: i * 0.1,
        ease: "easeInOut"
      }
    },
    i
  )) });
};
function ChatTyping({
  isTyping = true,
  variant = "dots",
  color = "gray",
  size = "md",
  showAvatar = false,
  avatarUrl,
  userName,
  className = ""
}) {
  const AnimationComponent = {
    dots: DotsAnimation,
    pulse: PulseAnimation,
    wave: WaveAnimation
  }[variant];
  return /* @__PURE__ */ jsx12(AnimatePresence3, { children: isTyping && /* @__PURE__ */ jsxs11(
    motion11.div,
    {
      initial: { opacity: 0, y: 10, scale: 0.9 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -10, scale: 0.9 },
      transition: { duration: 0.2 },
      className: `flex items-end gap-2 ${className}`,
      children: [
        showAvatar && /* @__PURE__ */ jsxs11("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ jsx12("div", { className: "w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 overflow-hidden flex-shrink-0", children: avatarUrl ? /* @__PURE__ */ jsx12("img", { src: avatarUrl, alt: userName || "User", className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsx12("div", { className: "w-full h-full flex items-center justify-center text-gray-500 text-sm font-medium", children: userName?.[0]?.toUpperCase() || "?" }) }),
          userName && /* @__PURE__ */ jsx12("span", { className: "text-[10px] text-gray-400 mt-0.5", children: userName })
        ] }),
        /* @__PURE__ */ jsx12(
          "div",
          {
            className: `
              bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-bl-md
              ${sizeMap3[size].container}
              shadow-sm
            `,
            children: /* @__PURE__ */ jsx12(AnimationComponent, { color, size })
          }
        )
      ]
    }
  ) });
}

// ChatMessage.tsx
import React from "react";
import { motion as motion12 } from "framer-motion";
import { Check as Check2, CheckCheck as CheckCheck2, Clock as Clock2 } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs12 } from "react/jsx-runtime";
var colorStyles2 = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  gray: "bg-gray-600",
  gradient: "bg-gradient-to-r from-blue-500 to-purple-600"
};
var StatusIcon2 = ({ status }) => {
  switch (status) {
    case "sending":
      return /* @__PURE__ */ jsx13(Clock2, { className: "w-3 h-3 text-white/60" });
    case "sent":
      return /* @__PURE__ */ jsx13(Check2, { className: "w-3 h-3 text-white/60" });
    case "delivered":
      return /* @__PURE__ */ jsx13(CheckCheck2, { className: "w-3 h-3 text-white/60" });
    case "read":
      return /* @__PURE__ */ jsx13(CheckCheck2, { className: "w-3 h-3 text-blue-300" });
    default:
      return null;
  }
};
function ChatMessage({
  user,
  message,
  variant = "receiver",
  timestamp,
  status,
  type = "text",
  imageUrl,
  color = "blue",
  animate = true,
  showAvatar = true,
  showName = true,
  isGrouped = false,
  delay = 0,
  className = ""
}) {
  const isSender = variant === "sender";
  if (type === "system") {
    return /* @__PURE__ */ jsx13(
      motion12.div,
      {
        initial: animate ? { opacity: 0, y: 10 } : false,
        animate: { opacity: 1, y: 0 },
        transition: { delay },
        className: `flex justify-center my-4 ${className}`,
        children: /* @__PURE__ */ jsx13("div", { className: "px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full", children: /* @__PURE__ */ jsx13("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: message }) })
      }
    );
  }
  const messageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      x: isSender ? 30 : -30
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 350,
        damping: 25,
        delay
      }
    }
  };
  return /* @__PURE__ */ jsxs12(
    motion12.div,
    {
      initial: animate ? "hidden" : false,
      animate: "visible",
      variants: messageVariants,
      className: `
        flex gap-2
        ${isSender ? "flex-row-reverse" : "flex-row"}
        ${isGrouped ? "mt-0.5" : "mt-3"}
        ${className}
      `,
      children: [
        showAvatar && !isGrouped && /* @__PURE__ */ jsxs12("div", { className: "relative flex-shrink-0", children: [
          /* @__PURE__ */ jsx13("div", { className: "w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-600 overflow-hidden", children: user.avatar ? /* @__PURE__ */ jsx13("img", { src: user.avatar, alt: user.name, className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsx13("div", { className: "w-full h-full flex items-center justify-center text-gray-500 font-medium", children: user.name[0]?.toUpperCase() }) }),
          user.isOnline && /* @__PURE__ */ jsx13("span", { className: "absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" })
        ] }),
        isGrouped && showAvatar && /* @__PURE__ */ jsx13("div", { className: "w-9 flex-shrink-0" }),
        /* @__PURE__ */ jsxs12("div", { className: `flex flex-col ${isSender ? "items-end" : "items-start"} max-w-[75%]`, children: [
          showName && !isGrouped && !isSender && /* @__PURE__ */ jsx13("span", { className: "text-xs text-gray-500 dark:text-gray-400 mb-1 ml-1", children: user.name }),
          type === "image" && imageUrl ? /* @__PURE__ */ jsxs12("div", { className: "relative rounded-2xl overflow-hidden shadow-sm", children: [
            /* @__PURE__ */ jsx13(
              "img",
              {
                src: imageUrl,
                alt: "Shared image",
                className: "max-w-xs max-h-64 object-cover"
              }
            ),
            message && /* @__PURE__ */ jsx13(
              "div",
              {
                className: `
                  absolute bottom-0 left-0 right-0 p-3
                  bg-gradient-to-t from-black/70 to-transparent
                `,
                children: /* @__PURE__ */ jsx13("p", { className: "text-sm text-white", children: message })
              }
            )
          ] }) : /* @__PURE__ */ jsxs12(
            "div",
            {
              className: `
              relative px-4 py-2.5 rounded-2xl shadow-sm
              ${isSender ? `${colorStyles2[color]} text-white ${isGrouped ? "rounded-tr-md" : "rounded-br-md"}` : `bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white ${isGrouped ? "rounded-tl-md" : "rounded-bl-md"}`}
            `,
              children: [
                /* @__PURE__ */ jsx13("p", { className: "text-sm leading-relaxed whitespace-pre-wrap", children: message }),
                (timestamp || status) && /* @__PURE__ */ jsxs12("div", { className: `flex items-center gap-1 mt-1 ${isSender ? "justify-end" : "justify-start"}`, children: [
                  timestamp && /* @__PURE__ */ jsx13("span", { className: `text-[10px] ${isSender ? "text-white/60" : "text-gray-400"}`, children: timestamp }),
                  status && isSender && /* @__PURE__ */ jsx13(StatusIcon2, { status })
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ChatConversation({
  messages,
  animate = true,
  className = ""
}) {
  const groupedMessages = messages.map((msg, i) => {
    const prevMsg = messages[i - 1];
    const isGrouped = prevMsg && prevMsg.user.name === msg.user.name && prevMsg.variant === msg.variant;
    return { ...msg, isGrouped };
  });
  return /* @__PURE__ */ jsx13("div", { className: `flex flex-col ${className}`, children: groupedMessages.map((msg, i) => /* @__PURE__ */ jsx13(
    ChatMessage,
    {
      ...msg,
      animate,
      delay: animate ? i * 0.1 : 0
    },
    msg.id
  )) });
}
function ChatInput({
  onSend,
  placeholder = "Type a message...",
  disabled = false,
  className = ""
}) {
  const [value, setValue] = React.useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim() && onSend) {
      onSend(value.trim());
      setValue("");
    }
  };
  return /* @__PURE__ */ jsxs12("form", { onSubmit: handleSubmit, className: `flex items-center gap-2 ${className}`, children: [
    /* @__PURE__ */ jsx13(
      "input",
      {
        type: "text",
        value,
        onChange: (e) => setValue(e.target.value),
        placeholder,
        disabled,
        className: "flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      }
    ),
    /* @__PURE__ */ jsx13(
      motion12.button,
      {
        type: "submit",
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
        disabled: !value.trim() || disabled,
        className: "w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed",
        children: /* @__PURE__ */ jsx13("svg", { className: "w-5 h-5", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ jsx13("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8" }) })
      }
    )
  ] });
}

// ProductCard.tsx
import { useState as useState7 } from "react";
import { motion as motion13, AnimatePresence as AnimatePresence4 } from "framer-motion";
import { ShoppingCart, Heart, Eye as Eye2, Star, Sparkles as Sparkles2, Check as Check3 } from "lucide-react";
import { Fragment as Fragment4, jsx as jsx14, jsxs as jsxs13 } from "react/jsx-runtime";
function ProductCard({
  image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  name = "Premium Wireless Headphones",
  price = 299.99,
  originalPrice = 399.99,
  rating = 4.8,
  reviews = 256,
  badge = "Best Seller",
  onAddToCart,
  onWishlist,
  onQuickView
}) {
  const [isHovered, setIsHovered] = useState7(false);
  const [isWishlisted, setIsWishlisted] = useState7(false);
  const [isAddedToCart, setIsAddedToCart] = useState7(false);
  const [mousePosition, setMousePosition] = useState7({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x, y });
  };
  const handleAddToCart = () => {
    setIsAddedToCart(true);
    onAddToCart?.();
    setTimeout(() => setIsAddedToCart(false), 2e3);
  };
  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    onWishlist?.();
  };
  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;
  return /* @__PURE__ */ jsx14(
    motion13.div,
    {
      className: "relative w-full max-w-sm mx-auto",
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      },
      onMouseMove: handleMouseMove,
      style: { perspective: 1e3 },
      children: /* @__PURE__ */ jsxs13(
        motion13.div,
        {
          className: "relative bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-xl",
          animate: {
            rotateY: isHovered ? mousePosition.x * 10 : 0,
            rotateX: isHovered ? -mousePosition.y * 10 : 0,
            scale: isHovered ? 1.02 : 1
          },
          transition: { type: "spring", stiffness: 300, damping: 20 },
          style: { transformStyle: "preserve-3d" },
          children: [
            /* @__PURE__ */ jsx14(
              motion13.div,
              {
                className: "absolute inset-0 opacity-0 rounded-3xl",
                animate: {
                  opacity: isHovered ? 0.15 : 0,
                  background: `radial-gradient(circle at ${(mousePosition.x + 0.5) * 100}% ${(mousePosition.y + 0.5) * 100}%, rgba(139, 92, 246, 0.3), transparent 50%)`
                },
                style: { zIndex: 10, pointerEvents: "none" }
              }
            ),
            /* @__PURE__ */ jsxs13("div", { className: "relative h-64 bg-gradient-to-br from-violet-100 to-purple-50 dark:from-zinc-800 dark:to-zinc-900 overflow-hidden", children: [
              badge && /* @__PURE__ */ jsx14(
                motion13.div,
                {
                  initial: { x: -100, opacity: 0 },
                  animate: { x: 0, opacity: 1 },
                  className: "absolute top-4 left-4 z-20",
                  children: /* @__PURE__ */ jsxs13("div", { className: "flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg", children: [
                    /* @__PURE__ */ jsx14(Sparkles2, { className: "w-3 h-3" }),
                    badge
                  ] })
                }
              ),
              discount > 0 && /* @__PURE__ */ jsx14(
                motion13.div,
                {
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  transition: { type: "spring", delay: 0.2 },
                  className: "absolute top-4 right-4 z-20",
                  children: /* @__PURE__ */ jsxs13("div", { className: "bg-rose-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg", children: [
                    "-",
                    discount,
                    "%"
                  ] })
                }
              ),
              /* @__PURE__ */ jsx14(
                motion13.img,
                {
                  src: image,
                  alt: name,
                  className: "w-full h-full object-cover",
                  animate: {
                    scale: isHovered ? 1.1 : 1,
                    y: isHovered ? -10 : 0
                  },
                  transition: { duration: 0.4, ease: "easeOut" }
                }
              ),
              /* @__PURE__ */ jsx14(AnimatePresence4, { children: isHovered && /* @__PURE__ */ jsxs13(
                motion13.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  className: "absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center gap-3 z-10",
                  children: [
                    /* @__PURE__ */ jsx14(
                      motion13.button,
                      {
                        initial: { scale: 0, y: 20 },
                        animate: { scale: 1, y: 0 },
                        exit: { scale: 0, y: 20 },
                        transition: { delay: 0.1 },
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        onClick: onQuickView,
                        className: "w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-xl hover:bg-violet-500 hover:text-white transition-colors",
                        children: /* @__PURE__ */ jsx14(Eye2, { className: "w-5 h-5" })
                      }
                    ),
                    /* @__PURE__ */ jsx14(
                      motion13.button,
                      {
                        initial: { scale: 0, y: 20 },
                        animate: { scale: 1, y: 0 },
                        exit: { scale: 0, y: 20 },
                        transition: { delay: 0.15 },
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        onClick: handleWishlist,
                        className: `w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-colors ${isWishlisted ? "bg-rose-500 text-white" : "bg-white dark:bg-zinc-800 hover:bg-rose-500 hover:text-white"}`,
                        children: /* @__PURE__ */ jsx14(Heart, { className: `w-5 h-5 ${isWishlisted ? "fill-current" : ""}` })
                      }
                    )
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxs13("div", { className: "p-5", children: [
              /* @__PURE__ */ jsxs13("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsx14("div", { className: "flex items-center gap-0.5", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx14(
                  Star,
                  {
                    className: `w-4 h-4 ${i < Math.floor(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300 dark:text-zinc-600"}`
                  },
                  i
                )) }),
                /* @__PURE__ */ jsxs13("span", { className: "text-sm text-gray-500 dark:text-zinc-400", children: [
                  rating,
                  " (",
                  reviews,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsx14("h3", { className: "font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2", children: name }),
              /* @__PURE__ */ jsxs13("div", { className: "flex items-center gap-2 mb-4", children: [
                /* @__PURE__ */ jsxs13("span", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: [
                  "$",
                  price.toFixed(2)
                ] }),
                originalPrice && originalPrice > price && /* @__PURE__ */ jsxs13("span", { className: "text-sm text-gray-400 line-through", children: [
                  "$",
                  originalPrice.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsx14(
                motion13.button,
                {
                  whileHover: { scale: 1.02 },
                  whileTap: { scale: 0.98 },
                  onClick: handleAddToCart,
                  disabled: isAddedToCart,
                  className: `w-full py-3.5 px-6 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${isAddedToCart ? "bg-emerald-500 text-white" : "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"}`,
                  children: /* @__PURE__ */ jsx14(AnimatePresence4, { mode: "wait", children: isAddedToCart ? /* @__PURE__ */ jsxs13(
                    motion13.div,
                    {
                      initial: { scale: 0 },
                      animate: { scale: 1 },
                      exit: { scale: 0 },
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ jsx14(Check3, { className: "w-5 h-5" }),
                        "Added to Cart"
                      ]
                    },
                    "added"
                  ) : /* @__PURE__ */ jsxs13(
                    motion13.div,
                    {
                      initial: { scale: 0 },
                      animate: { scale: 1 },
                      exit: { scale: 0 },
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ jsx14(ShoppingCart, { className: "w-5 h-5" }),
                        "Add to Cart"
                      ]
                    },
                    "add"
                  ) })
                }
              )
            ] }),
            /* @__PURE__ */ jsx14(AnimatePresence4, { children: isHovered && /* @__PURE__ */ jsx14(Fragment4, { children: [...Array(6)].map((_, i) => /* @__PURE__ */ jsx14(
              motion13.div,
              {
                className: "absolute w-2 h-2 rounded-full bg-violet-400",
                initial: {
                  opacity: 0,
                  x: "50%",
                  y: "50%"
                },
                animate: {
                  opacity: [0, 1, 0],
                  x: `${50 + (Math.random() - 0.5) * 100}%`,
                  y: `${50 + (Math.random() - 0.5) * 100}%`,
                  scale: [0, 1.5, 0]
                },
                exit: { opacity: 0 },
                transition: {
                  duration: 1.5,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 0.5
                },
                style: { pointerEvents: "none" }
              },
              i
            )) }) })
          ]
        }
      )
    }
  );
}

// AddToCartButton.tsx
import { useState as useState8 } from "react";
import { motion as motion14, AnimatePresence as AnimatePresence5 } from "framer-motion";
import { ShoppingCart as ShoppingCart2, Check as Check4, Package, Sparkles as Sparkles3 } from "lucide-react";
import { jsx as jsx15, jsxs as jsxs14 } from "react/jsx-runtime";
var variantStyles = {
  violet: {
    gradient: "from-violet-600 to-purple-600",
    hoverGradient: "hover:from-violet-700 hover:to-purple-700",
    shadow: "shadow-violet-500/30 hover:shadow-violet-500/50",
    particles: "#8B5CF6"
  },
  emerald: {
    gradient: "from-emerald-500 to-teal-600",
    hoverGradient: "hover:from-emerald-600 hover:to-teal-700",
    shadow: "shadow-emerald-500/30 hover:shadow-emerald-500/50",
    particles: "#10B981"
  },
  rose: {
    gradient: "from-rose-500 to-pink-600",
    hoverGradient: "hover:from-rose-600 hover:to-pink-700",
    shadow: "shadow-rose-500/30 hover:shadow-rose-500/50",
    particles: "#F43F5E"
  },
  amber: {
    gradient: "from-amber-500 to-orange-600",
    hoverGradient: "hover:from-amber-600 hover:to-orange-700",
    shadow: "shadow-amber-500/30 hover:shadow-amber-500/50",
    particles: "#F59E0B"
  }
};
var sizeStyles = {
  sm: "py-2.5 px-5 text-sm",
  md: "py-3.5 px-6 text-base",
  lg: "py-4 px-8 text-lg"
};
function AddToCartButton({
  onClick,
  text = "Add to Cart",
  successText = "Added!",
  price,
  variant = "violet",
  size = "md",
  disabled = false
}) {
  const [state, setState] = useState8("idle");
  const [particles, setParticles] = useState8([]);
  const styles = variantStyles[variant];
  const handleClick = async (e) => {
    if (state !== "idle" || disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1e3);
    setState("loading");
    try {
      await onClick?.();
      setState("success");
      setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("idle");
    }
  };
  return /* @__PURE__ */ jsxs14(
    motion14.button,
    {
      onClick: handleClick,
      disabled: disabled || state !== "idle",
      whileHover: state === "idle" ? { scale: 1.02 } : {},
      whileTap: state === "idle" ? { scale: 0.98 } : {},
      className: `
        relative overflow-hidden rounded-2xl font-semibold text-white
        transition-all duration-300
        ${sizeStyles[size]}
        ${state === "success" ? "bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30" : `bg-gradient-to-r ${styles.gradient} ${styles.hoverGradient} shadow-lg ${styles.shadow}`}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `,
      children: [
        /* @__PURE__ */ jsx15(
          motion14.div,
          {
            className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
            initial: { x: "-100%" },
            animate: state === "idle" ? { x: "200%" } : { x: "-100%" },
            transition: { duration: 1.5, repeat: Infinity, repeatDelay: 3 }
          }
        ),
        /* @__PURE__ */ jsx15(AnimatePresence5, { children: particles.map((particle) => /* @__PURE__ */ jsx15(
          motion14.div,
          {
            className: "absolute pointer-events-none",
            initial: {
              x: particle.x,
              y: particle.y,
              scale: 0,
              opacity: 1
            },
            animate: {
              x: particle.x + (Math.random() - 0.5) * 150,
              y: particle.y + (Math.random() - 0.5) * 150,
              scale: [0, 1, 0],
              opacity: [1, 1, 0]
            },
            exit: { opacity: 0 },
            transition: { duration: 0.8, ease: "easeOut" },
            children: /* @__PURE__ */ jsx15(Sparkles3, { className: "w-4 h-4 text-white" })
          },
          particle.id
        )) }),
        /* @__PURE__ */ jsx15("div", { className: "relative flex items-center justify-center gap-2", children: /* @__PURE__ */ jsxs14(AnimatePresence5, { mode: "wait", children: [
          state === "idle" && /* @__PURE__ */ jsxs14(
            motion14.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -20 },
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx15(
                  motion14.div,
                  {
                    animate: { rotate: [0, -10, 10, -10, 0] },
                    transition: { duration: 0.5, repeat: Infinity, repeatDelay: 3 },
                    children: /* @__PURE__ */ jsx15(ShoppingCart2, { className: "w-5 h-5" })
                  }
                ),
                /* @__PURE__ */ jsx15("span", { children: text }),
                price && /* @__PURE__ */ jsxs14("span", { className: "bg-white/20 px-2 py-0.5 rounded-lg text-sm", children: [
                  "$",
                  price.toFixed(2)
                ] })
              ]
            },
            "idle"
          ),
          state === "loading" && /* @__PURE__ */ jsxs14(
            motion14.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -20 },
              className: "flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsx15(
                  motion14.div,
                  {
                    animate: { x: [0, 10, 0] },
                    transition: { duration: 0.6, repeat: Infinity },
                    children: /* @__PURE__ */ jsx15(ShoppingCart2, { className: "w-5 h-5" })
                  }
                ),
                /* @__PURE__ */ jsx15(
                  motion14.div,
                  {
                    initial: { x: -30, opacity: 0 },
                    animate: {
                      x: [null, 0, 30],
                      opacity: [0, 1, 0],
                      y: [0, -10, 0]
                    },
                    transition: { duration: 0.8, repeat: Infinity },
                    children: /* @__PURE__ */ jsx15(Package, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsx15("span", { children: "Adding..." })
              ]
            },
            "loading"
          ),
          state === "success" && /* @__PURE__ */ jsxs14(
            motion14.div,
            {
              initial: { opacity: 0, scale: 0.5 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.5 },
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx15(
                  motion14.div,
                  {
                    initial: { scale: 0, rotate: -180 },
                    animate: { scale: 1, rotate: 0 },
                    transition: { type: "spring", stiffness: 300, damping: 15 },
                    children: /* @__PURE__ */ jsx15("div", { className: "w-6 h-6 bg-white rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx15(Check4, { className: "w-4 h-4 text-emerald-500" }) })
                  }
                ),
                /* @__PURE__ */ jsx15("span", { children: successText })
              ]
            },
            "success"
          )
        ] }) }),
        /* @__PURE__ */ jsx15(AnimatePresence5, { children: state === "success" && /* @__PURE__ */ jsx15(
          motion14.div,
          {
            initial: { scale: 0, opacity: 0.5 },
            animate: { scale: 3, opacity: 0 },
            exit: { opacity: 0 },
            transition: { duration: 0.6 },
            className: "absolute inset-0 bg-white rounded-2xl",
            style: { originX: 0.5, originY: 0.5 }
          }
        ) })
      ]
    }
  );
}

// WishlistHeart.tsx
import { useState as useState9 } from "react";
import { motion as motion15, AnimatePresence as AnimatePresence6 } from "framer-motion";
import { Heart as Heart2 } from "lucide-react";
import { jsx as jsx16, jsxs as jsxs15 } from "react/jsx-runtime";
var sizeMap4 = {
  sm: { icon: 16, container: 32, ring: 40 },
  md: { icon: 20, container: 40, ring: 52 },
  lg: { icon: 28, container: 52, ring: 68 },
  xl: { icon: 36, container: 64, ring: 84 }
};
var HeartParticle = ({ size = 12 }) => /* @__PURE__ */ jsx16("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsx16("path", { d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" }) });
function WishlistHeart({
  isActive: initialActive = false,
  onToggle,
  size = "md",
  showBackground = true,
  activeColor = "#F43F5E"
}) {
  const [isActive, setIsActive] = useState9(initialActive);
  const [isAnimating, setIsAnimating] = useState9(false);
  const [particles, setParticles] = useState9([]);
  const dimensions = sizeMap4[size];
  const handleClick = () => {
    if (isAnimating) return;
    const newState = !isActive;
    setIsActive(newState);
    onToggle?.(newState);
    if (newState) {
      setIsAnimating(true);
      setParticles(Array.from({ length: 14 }, (_, i) => i));
      setTimeout(() => {
        setParticles([]);
        setIsAnimating(false);
      }, 1e3);
    }
  };
  return /* @__PURE__ */ jsxs15(
    motion15.button,
    {
      onClick: handleClick,
      className: "relative flex items-center justify-center focus:outline-none",
      style: {
        width: dimensions.container,
        height: dimensions.container
      },
      whileHover: { scale: 1.1 },
      whileTap: { scale: 0.9 },
      children: [
        showBackground && /* @__PURE__ */ jsx16(
          motion15.div,
          {
            className: "absolute inset-0 rounded-full",
            animate: {
              backgroundColor: isActive ? `${activeColor}20` : "rgba(0, 0, 0, 0.05)"
            },
            transition: { duration: 0.3 }
          }
        ),
        /* @__PURE__ */ jsx16(AnimatePresence6, { children: isAnimating && /* @__PURE__ */ jsx16(
          motion15.div,
          {
            className: "absolute rounded-full border-2",
            style: {
              borderColor: activeColor,
              width: dimensions.ring,
              height: dimensions.ring
            },
            initial: { scale: 0.5, opacity: 1 },
            animate: { scale: 1.5, opacity: 0 },
            exit: { opacity: 0 },
            transition: { duration: 0.6, ease: "easeOut" }
          }
        ) }),
        /* @__PURE__ */ jsx16(AnimatePresence6, { children: isAnimating && /* @__PURE__ */ jsx16(
          motion15.div,
          {
            className: "absolute rounded-full border-2",
            style: {
              borderColor: activeColor,
              width: dimensions.ring,
              height: dimensions.ring
            },
            initial: { scale: 0.5, opacity: 1 },
            animate: { scale: 1.8, opacity: 0 },
            exit: { opacity: 0 },
            transition: { duration: 0.8, ease: "easeOut", delay: 0.1 }
          }
        ) }),
        /* @__PURE__ */ jsx16(AnimatePresence6, { children: particles.map((i) => {
          const angle = i * 360 / particles.length;
          const distance = dimensions.ring * 0.8;
          const randomOffset = (Math.random() - 0.5) * 20;
          return /* @__PURE__ */ jsx16(
            motion15.div,
            {
              className: "absolute",
              style: { color: activeColor },
              initial: {
                x: 0,
                y: 0,
                scale: 0,
                opacity: 1,
                rotate: 0
              },
              animate: {
                x: Math.cos(angle * Math.PI / 180) * (distance + randomOffset),
                y: Math.sin(angle * Math.PI / 180) * (distance + randomOffset),
                scale: [0, 1.2, 0],
                opacity: [1, 1, 0],
                rotate: Math.random() * 360
              },
              exit: { opacity: 0 },
              transition: {
                duration: 0.7,
                ease: "easeOut",
                delay: i * 0.02
              },
              children: /* @__PURE__ */ jsx16(HeartParticle, { size: dimensions.icon * 0.5 })
            },
            i
          );
        }) }),
        /* @__PURE__ */ jsx16(AnimatePresence6, { children: particles.slice(0, 7).map((i) => {
          const angle = i * 360 / 7 + 25;
          const distance = dimensions.ring * 0.6;
          return /* @__PURE__ */ jsx16(
            motion15.div,
            {
              className: "absolute w-1.5 h-1.5 rounded-full",
              style: { backgroundColor: activeColor },
              initial: { x: 0, y: 0, scale: 0, opacity: 1 },
              animate: {
                x: Math.cos(angle * Math.PI / 180) * distance,
                y: Math.sin(angle * Math.PI / 180) * distance,
                scale: [0, 1.5, 0],
                opacity: [1, 1, 0]
              },
              exit: { opacity: 0 },
              transition: {
                duration: 0.5,
                ease: "easeOut",
                delay: 0.1 + i * 0.03
              }
            },
            `sparkle-${i}`
          );
        }) }),
        /* @__PURE__ */ jsx16(
          motion15.div,
          {
            animate: {
              scale: isAnimating ? [1, 1.3, 0.9, 1.1, 1] : 1
            },
            transition: {
              duration: 0.5,
              times: [0, 0.2, 0.4, 0.6, 1]
            },
            children: /* @__PURE__ */ jsx16(
              Heart2,
              {
                style: {
                  width: dimensions.icon,
                  height: dimensions.icon,
                  color: isActive ? activeColor : "#9CA3AF",
                  fill: isActive ? activeColor : "transparent",
                  strokeWidth: 2
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsx16(AnimatePresence6, { children: isActive && /* @__PURE__ */ jsx16(
          motion15.div,
          {
            className: "absolute rounded-full blur-md",
            style: {
              backgroundColor: activeColor,
              width: dimensions.icon * 1.5,
              height: dimensions.icon * 1.5
            },
            initial: { opacity: 0, scale: 0.5 },
            animate: { opacity: 0.3, scale: 1 },
            exit: { opacity: 0, scale: 0.5 },
            transition: { duration: 0.3 }
          }
        ) })
      ]
    }
  );
}

// FlashSaleTimer.tsx
import { useState as useState10, useEffect as useEffect6 } from "react";
import { motion as motion16, AnimatePresence as AnimatePresence7 } from "framer-motion";
import { Zap as Zap2, Clock as Clock3, Flame, AlertTriangle } from "lucide-react";
import { jsx as jsx17, jsxs as jsxs16 } from "react/jsx-runtime";
function TimeBlock({ value, label, isUrgent }) {
  const [prevValue, setPrevValue] = useState10(value);
  const [isFlipping, setIsFlipping] = useState10(false);
  useEffect6(() => {
    if (value !== prevValue) {
      setIsFlipping(true);
      const timeout = setTimeout(() => {
        setPrevValue(value);
        setIsFlipping(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [value, prevValue]);
  const displayValue = value.toString().padStart(2, "0");
  return /* @__PURE__ */ jsxs16("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsxs16("div", { className: "relative", children: [
      isUrgent && /* @__PURE__ */ jsx17(
        motion16.div,
        {
          className: "absolute inset-0 bg-rose-500 rounded-xl blur-lg",
          animate: { opacity: [0.3, 0.6, 0.3] },
          transition: { duration: 1, repeat: Infinity }
        }
      ),
      /* @__PURE__ */ jsxs16(
        motion16.div,
        {
          className: `
            relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center
            text-2xl sm:text-3xl font-bold overflow-hidden
            ${isUrgent ? "bg-gradient-to-br from-rose-500 to-red-600 text-white" : "bg-gradient-to-br from-violet-500 to-purple-600 text-white"}
          `,
          animate: isUrgent ? { scale: [1, 1.02, 1] } : {},
          transition: { duration: 0.5, repeat: Infinity },
          children: [
            /* @__PURE__ */ jsx17(
              motion16.div,
              {
                className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
                animate: { x: ["-100%", "200%"] },
                transition: { duration: 2, repeat: Infinity, repeatDelay: 3 }
              }
            ),
            /* @__PURE__ */ jsx17("div", { className: "relative perspective-500", children: /* @__PURE__ */ jsx17(AnimatePresence7, { mode: "popLayout", children: /* @__PURE__ */ jsx17(
              motion16.span,
              {
                initial: { rotateX: -90, opacity: 0 },
                animate: { rotateX: 0, opacity: 1 },
                exit: { rotateX: 90, opacity: 0 },
                transition: { duration: 0.3 },
                className: "block",
                children: displayValue
              },
              displayValue
            ) }) }),
            /* @__PURE__ */ jsx17("div", { className: "absolute inset-x-0 top-1/2 h-px bg-black/10" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx17("span", { className: `mt-2 text-xs font-medium uppercase tracking-wider ${isUrgent ? "text-rose-500" : "text-gray-500 dark:text-gray-400"}`, children: label })
  ] });
}
function Separator({ isUrgent }) {
  return /* @__PURE__ */ jsxs16("div", { className: "flex flex-col gap-2 px-1", children: [
    /* @__PURE__ */ jsx17(
      motion16.div,
      {
        className: `w-2 h-2 rounded-full ${isUrgent ? "bg-rose-500" : "bg-violet-500"}`,
        animate: { scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] },
        transition: { duration: 1, repeat: Infinity }
      }
    ),
    /* @__PURE__ */ jsx17(
      motion16.div,
      {
        className: `w-2 h-2 rounded-full ${isUrgent ? "bg-rose-500" : "bg-violet-500"}`,
        animate: { scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] },
        transition: { duration: 1, repeat: Infinity, delay: 0.5 }
      }
    )
  ] });
}
function FlashSaleTimer({
  endTime,
  title = "Flash Sale Ends In",
  onEnd,
  variant = "default",
  showBadge = true,
  discount = 50
}) {
  const [timeLeft, setTimeLeft] = useState10({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isUrgent: false,
    isEnded: false
  });
  useEffect6(() => {
    const calculateTimeLeft = () => {
      const end = typeof endTime === "number" ? endTime : endTime.getTime();
      const difference = end - Date.now();
      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0, isUrgent: false, isEnded: true });
        onEnd?.();
        return;
      }
      const hours = Math.floor(difference / (1e3 * 60 * 60));
      const minutes = Math.floor(difference % (1e3 * 60 * 60) / (1e3 * 60));
      const seconds = Math.floor(difference % (1e3 * 60) / 1e3);
      const isUrgent = hours === 0 && minutes < 30;
      setTimeLeft({ hours, minutes, seconds, isUrgent, isEnded: false });
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1e3);
    return () => clearInterval(timer);
  }, [endTime, onEnd]);
  if (timeLeft.isEnded) {
    return /* @__PURE__ */ jsxs16(
      motion16.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: "text-center p-6 bg-gray-100 dark:bg-zinc-800 rounded-2xl",
        children: [
          /* @__PURE__ */ jsx17(AlertTriangle, { className: "w-12 h-12 mx-auto mb-3 text-amber-500" }),
          /* @__PURE__ */ jsx17("p", { className: "text-lg font-semibold text-gray-900 dark:text-white", children: "Sale Ended!" }),
          /* @__PURE__ */ jsx17("p", { className: "text-sm text-gray-500 dark:text-gray-400", children: "Check back for future deals" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs16(
    motion16.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: `
        relative overflow-hidden rounded-2xl p-6
        ${variant === "urgent" || timeLeft.isUrgent ? "bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-950/30 dark:to-red-950/30 border border-rose-200 dark:border-rose-800/50" : "bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800/50"}
      `,
      children: [
        /* @__PURE__ */ jsx17("div", { className: "absolute inset-0 overflow-hidden", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx17(
          motion16.div,
          {
            className: `absolute w-2 h-2 rounded-full ${timeLeft.isUrgent ? "bg-rose-400/30" : "bg-violet-400/30"}`,
            animate: {
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%"]
            },
            transition: {
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "reverse"
            }
          },
          i
        )) }),
        /* @__PURE__ */ jsxs16("div", { className: "relative flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxs16("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx17(
              motion16.div,
              {
                animate: timeLeft.isUrgent ? { rotate: [-10, 10, -10] } : {},
                transition: { duration: 0.3, repeat: Infinity },
                children: timeLeft.isUrgent ? /* @__PURE__ */ jsx17(Flame, { className: "w-6 h-6 text-rose-500" }) : /* @__PURE__ */ jsx17(Zap2, { className: "w-6 h-6 text-violet-500" })
              }
            ),
            /* @__PURE__ */ jsx17("h3", { className: `font-bold text-lg ${timeLeft.isUrgent ? "text-rose-600 dark:text-rose-400" : "text-violet-600 dark:text-violet-400"}`, children: title })
          ] }),
          showBadge && /* @__PURE__ */ jsx17(
            motion16.div,
            {
              initial: { scale: 0, rotate: -12 },
              animate: { scale: 1, rotate: -12 },
              transition: { type: "spring", delay: 0.2 },
              className: `
              px-3 py-1 rounded-full font-bold text-sm text-white
              ${timeLeft.isUrgent ? "bg-gradient-to-r from-rose-500 to-red-500" : "bg-gradient-to-r from-violet-500 to-purple-500"}
            `,
              children: /* @__PURE__ */ jsxs16(
                motion16.span,
                {
                  animate: { scale: [1, 1.1, 1] },
                  transition: { duration: 0.5, repeat: Infinity },
                  children: [
                    discount,
                    "% OFF"
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxs16("div", { className: "relative flex items-center justify-center gap-2 sm:gap-4", children: [
          /* @__PURE__ */ jsx17(TimeBlock, { value: timeLeft.hours, label: "Hours", isUrgent: timeLeft.isUrgent }),
          /* @__PURE__ */ jsx17(Separator, { isUrgent: timeLeft.isUrgent }),
          /* @__PURE__ */ jsx17(TimeBlock, { value: timeLeft.minutes, label: "Minutes", isUrgent: timeLeft.isUrgent }),
          /* @__PURE__ */ jsx17(Separator, { isUrgent: timeLeft.isUrgent }),
          /* @__PURE__ */ jsx17(TimeBlock, { value: timeLeft.seconds, label: "Seconds", isUrgent: timeLeft.isUrgent })
        ] }),
        /* @__PURE__ */ jsx17(AnimatePresence7, { children: timeLeft.isUrgent && /* @__PURE__ */ jsxs16(
          motion16.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            className: "mt-4 flex items-center justify-center gap-2 text-rose-600 dark:text-rose-400",
            children: [
              /* @__PURE__ */ jsx17(
                motion16.div,
                {
                  animate: { scale: [1, 1.2, 1] },
                  transition: { duration: 0.5, repeat: Infinity },
                  children: /* @__PURE__ */ jsx17(Clock3, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsx17("span", { className: "text-sm font-medium", children: "Hurry! Sale ending soon!" })
            ]
          }
        ) })
      ]
    }
  );
}

// CartNotification.tsx
import { useState as useState11, useEffect as useEffect7 } from "react";
import { motion as motion17, AnimatePresence as AnimatePresence8 } from "framer-motion";
import { ShoppingCart as ShoppingCart3, Check as Check5, Package as Package2, X, Sparkles as Sparkles4 } from "lucide-react";
import { Fragment as Fragment5, jsx as jsx18, jsxs as jsxs17 } from "react/jsx-runtime";
var positionStyles = {
  "top-right": "top-4 right-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2"
};
function CartNotification({
  isVisible,
  productImage = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop",
  productName = "Product Added",
  productPrice = 99.99,
  cartCount = 1,
  autoHideDuration = 4e3,
  onDismiss,
  onViewCart,
  position = "top-right"
}) {
  const [showSuccess, setShowSuccess] = useState11(false);
  const [flyingProduct, setFlyingProduct] = useState11(false);
  useEffect7(() => {
    if (isVisible) {
      setFlyingProduct(true);
      const flyTimer = setTimeout(() => {
        setFlyingProduct(false);
        setShowSuccess(true);
      }, 600);
      const hideTimer = autoHideDuration > 0 ? setTimeout(() => {
        onDismiss?.();
      }, autoHideDuration) : null;
      return () => {
        clearTimeout(flyTimer);
        if (hideTimer) clearTimeout(hideTimer);
      };
    } else {
      setShowSuccess(false);
      setFlyingProduct(false);
    }
  }, [isVisible, autoHideDuration, onDismiss]);
  return /* @__PURE__ */ jsx18(AnimatePresence8, { children: isVisible && /* @__PURE__ */ jsxs17(Fragment5, { children: [
    /* @__PURE__ */ jsx18(AnimatePresence8, { children: flyingProduct && /* @__PURE__ */ jsx18(
      motion17.div,
      {
        className: "fixed z-[100] pointer-events-none",
        initial: {
          top: "50%",
          left: "50%",
          scale: 1,
          opacity: 1
        },
        animate: {
          top: "2rem",
          right: "2rem",
          left: "auto",
          scale: 0.3,
          opacity: 0.8
        },
        exit: { opacity: 0 },
        transition: { duration: 0.6, ease: [0.32, 0, 0.67, 0] },
        children: /* @__PURE__ */ jsxs17("div", { className: "relative", children: [
          /* @__PURE__ */ jsx18(
            "img",
            {
              src: productImage,
              alt: "",
              className: "w-20 h-20 object-cover rounded-xl shadow-2xl"
            }
          ),
          [...Array(3)].map((_, i) => /* @__PURE__ */ jsx18(
            motion17.div,
            {
              className: "absolute inset-0 rounded-xl bg-violet-500",
              initial: { opacity: 0.3, scale: 1 },
              animate: { opacity: 0, scale: 1.5 },
              transition: { duration: 0.4, delay: i * 0.1 }
            },
            i
          ))
        ] })
      }
    ) }),
    /* @__PURE__ */ jsx18(
      motion17.div,
      {
        className: `fixed ${positionStyles[position]} z-50`,
        initial: { opacity: 0, y: -20, scale: 0.9 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -20, scale: 0.9 },
        transition: { type: "spring", damping: 20, stiffness: 300 },
        children: /* @__PURE__ */ jsxs17("div", { className: "relative bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-800 overflow-hidden min-w-[320px]", children: [
          /* @__PURE__ */ jsx18(
            motion17.div,
            {
              className: "absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent",
              initial: { x: "-100%" },
              animate: { x: "200%" },
              transition: { duration: 1, delay: 0.5 }
            }
          ),
          /* @__PURE__ */ jsx18(
            "button",
            {
              onClick: onDismiss,
              className: "absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors z-10",
              children: /* @__PURE__ */ jsx18(X, { className: "w-4 h-4 text-gray-400" })
            }
          ),
          /* @__PURE__ */ jsxs17("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxs17("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsx18(AnimatePresence8, { mode: "wait", children: showSuccess ? /* @__PURE__ */ jsx18(
                motion17.div,
                {
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  className: "w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center",
                  children: /* @__PURE__ */ jsx18(Check5, { className: "w-4 h-4 text-white" })
                },
                "success"
              ) : /* @__PURE__ */ jsx18(
                motion17.div,
                {
                  animate: { rotate: 360 },
                  transition: { duration: 1, repeat: Infinity, ease: "linear" },
                  children: /* @__PURE__ */ jsx18(Package2, { className: "w-6 h-6 text-violet-500" })
                },
                "loading"
              ) }),
              /* @__PURE__ */ jsx18("span", { className: "font-semibold text-gray-900 dark:text-white", children: showSuccess ? "Added to Cart!" : "Adding to Cart..." })
            ] }),
            /* @__PURE__ */ jsxs17("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxs17(
                motion17.div,
                {
                  className: "relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0",
                  initial: { scale: 0.8, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  transition: { delay: 0.3 },
                  children: [
                    /* @__PURE__ */ jsx18(
                      "img",
                      {
                        src: productImage,
                        alt: productName,
                        className: "w-full h-full object-cover"
                      }
                    ),
                    showSuccess && /* @__PURE__ */ jsx18(
                      motion17.div,
                      {
                        initial: { scale: 0 },
                        animate: { scale: 1 },
                        className: "absolute inset-0 bg-emerald-500/20 flex items-center justify-center",
                        children: /* @__PURE__ */ jsx18(Sparkles4, { className: "w-6 h-6 text-emerald-500" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxs17("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsx18("p", { className: "font-medium text-gray-900 dark:text-white truncate", children: productName }),
                /* @__PURE__ */ jsxs17("p", { className: "text-lg font-bold text-violet-600 dark:text-violet-400", children: [
                  "$",
                  productPrice.toFixed(2)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs17(
              motion17.button,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.5 },
                onClick: onViewCart,
                className: "mt-4 w-full py-2.5 px-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40",
                children: [
                  /* @__PURE__ */ jsx18(ShoppingCart3, { className: "w-4 h-4" }),
                  "View Cart",
                  /* @__PURE__ */ jsx18(
                    motion17.span,
                    {
                      initial: { scale: 1.5 },
                      animate: { scale: 1 },
                      className: "bg-white/20 px-2 py-0.5 rounded-md text-sm",
                      children: cartCount
                    },
                    cartCount
                  )
                ]
              }
            )
          ] }),
          autoHideDuration > 0 && /* @__PURE__ */ jsx18(
            motion17.div,
            {
              className: "h-1 bg-gradient-to-r from-violet-500 to-purple-500",
              initial: { width: "100%" },
              animate: { width: "0%" },
              transition: { duration: autoHideDuration / 1e3, ease: "linear" }
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsx18(AnimatePresence8, { children: showSuccess && /* @__PURE__ */ jsx18(
      motion17.div,
      {
        className: "fixed top-4 right-4 z-40",
        initial: { scale: 1 },
        animate: { scale: [1, 1.3, 1] },
        transition: { duration: 0.3, delay: 0.2 }
      }
    ) })
  ] }) });
}
function CartNotificationDemo() {
  const [isVisible, setIsVisible] = useState11(false);
  const [cartCount, setCartCount] = useState11(0);
  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
    setIsVisible(true);
  };
  return /* @__PURE__ */ jsxs17("div", { className: "relative min-h-[300px] flex items-center justify-center", children: [
    /* @__PURE__ */ jsxs17(
      motion17.button,
      {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
        onClick: handleAddToCart,
        className: "px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsx18(ShoppingCart3, { className: "w-5 h-5" }),
          "Add to Cart"
        ]
      }
    ),
    /* @__PURE__ */ jsx18(
      CartNotification,
      {
        isVisible,
        cartCount,
        onDismiss: () => setIsVisible(false),
        onViewCart: () => {
          setIsVisible(false);
          alert("Navigate to cart!");
        }
      }
    )
  ] });
}

// src/index.tsx
var index_default = AiCreating;
export {
  AddToCartButton,
  AiCreating,
  AiCreating2,
  CartNotification,
  CartNotificationDemo,
  ChatBubble,
  ChatBubbleWithReactions,
  ChatConversation,
  ChatInput,
  ChatMessage,
  ChatTyping,
  CircularProgress,
  CodeTyping,
  DataProcessing,
  FlashSaleTimer,
  FloatingLogin,
  LoadingDots,
  ProductCard,
  ProgressBar,
  PulseCircle,
  Shimmer,
  ShimmerCard,
  ShimmerPage,
  ShimmerTable,
  Skeleton,
  SkeletonAvatar,
  SkeletonCard,
  SkeletonImage,
  SkeletonList,
  SkeletonText,
  StepProgress,
  WishlistHeart,
  index_default as default
};
