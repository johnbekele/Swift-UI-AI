'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Zap } from 'lucide-react';
const iconMap = {
  sparkles: Sparkles,
  brain: Brain,
  zap: Zap,
};

function AiCreating2({
  isLoading,
  onComplete,
  message = "Creating your plan...",
  subMessage = "AI is analyzing your goals and building a personalized plan",
  primaryColor = "#6366F1",
  backgroundColor = "#0f172a",
  textColor = "#ffffff",
  contained = false,
  statusMessages = [
    { icon: 'sparkles', text: 'Analyzing your goals' },
    { icon: 'brain', text: 'Designing daily structure' },
    { icon: 'zap', text: 'Generating action items' },
  ],
}) {

  const containerClass = contained
    ? "relative w-full h-full min-h-[400px] rounded-xl flex items-center justify-center overflow-hidden"
    : "fixed inset-0 z-[70] flex items-center justify-center";

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={containerClass}
          style={{ backgroundColor }}
        >
          <div className="text-center max-w-md px-6">
            {/* Animated AI Brain */}
            <div className="relative w-32 h-32 mx-auto mb-8">
              {/* Outer rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: `2px solid ${primaryColor}30` }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />

              {/* Middle pulsing ring */}
              <motion.div
                className="absolute inset-2 rounded-full"
                style={{ border: `2px solid ${primaryColor}80` }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Inner ring with gradient */}
              <motion.div
                className="absolute inset-4 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor}40, ${primaryColor}10)`
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />

              {/* Center icon */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Brain className="w-12 h-12" style={{ color: primaryColor }} />
              </motion.div>

              {/* Floating particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                    backgroundColor: primaryColor,
                  }}
                  animate={{
                    x: [0, Math.cos(i * 60 * Math.PI / 180) * 60],
                    y: [0, Math.sin(i * 60 * Math.PI / 180) * 60],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>

            {/* Text */}
            <motion.h3
              className="text-2xl font-bold mb-3"
              style={{ color: textColor }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {message}
            </motion.h3>

            <motion.p
              className="text-sm mb-6"
              style={{ color: `${textColor}99` }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {subMessage}
            </motion.p>

            {/* Progress dots */}
            <div className="flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: primaryColor }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>

            {/* Status messages */}
            <motion.div
              className="mt-8 space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {statusMessages.map((status, index) => {
                const Icon = iconMap[status.icon];
                return (
                  <motion.div
                    key={index}
                    className="flex items-center justify-center gap-2 text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: [0, 1, 1, 0.5], x: 0 }}
                    transition={{
                      delay: index * 2,
                      duration: 4,
                      repeat: Infinity,
                      repeatDelay: (statusMessages.length - 1) * 2 + 4
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: primaryColor }} />
                    <span style={{ color: `${textColor}99` }}>{status.text}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


export default AiCreating2;