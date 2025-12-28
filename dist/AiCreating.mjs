'use client';
import { useEffect, useState } from 'react';
/**
 * AiCreating - AI Assistant Processing Animation
 * Shows AI helping user with their tasks/requests
 * Relatable user scenario: AI reading, processing, delivering results
 */

function AiCreating({ isLoading, onComplete, size = 'md' }) {
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    if (isLoading) {
      setStage('reading');
      const t1 = setTimeout(() => setStage('processing'), 1800);
      const t2 = setTimeout(() => setStage('delivering'), 3600);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    } else if (stage !== 'idle' && stage !== 'reading') {
      setStage('complete');
      const t = setTimeout(() => {
        onComplete?.();
        setStage('idle');
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [isLoading]);

  const stageText = {
    idle: '',
    reading: 'Reading your request',
    processing: 'Working on it',
    delivering: 'Almost there',
    complete: 'Done!'
  };

  return (
    <div className={`ai-creating-wrapper size-${size}`}>
      <div className={`ai-creating-container stage-${stage}`}>

        {/* Animated Background Particles */}
        <div className="particles">
          <span></span><span></span><span></span>
          <span></span><span></span><span></span>
        </div>

        {/* Main Content */}
        <div className="ai-scene">

          {/* AI Robot Character */}
          <div className={`ai-robot ${stage}`}>
            <div className="robot-head">
              <div className="robot-face">
                <div className="robot-eyes">
                  <div className="eye left">
                    <div className="pupil"></div>
                  </div>
                  <div className="eye right">
                    <div className="pupil"></div>
                  </div>
                </div>
                <div className="robot-mouth"></div>
              </div>
              <div className="antenna">
                <div className="antenna-ball"></div>
              </div>
            </div>
            <div className="robot-body">
              <div className="chest-light"></div>
            </div>
          </div>

          {/* User Request Card - Reading Stage */}
          {(stage === 'reading' || stage === 'processing') && (
            <div className={`request-card ${stage}`}>
              <div className="card-icon">📝</div>
              <div className="card-lines">
                <span className="line"></span>
                <span className="line short"></span>
              </div>
            </div>
          )}

          {/* Processing Gears - Processing Stage */}
          {stage === 'processing' && (
            <div className="processing-visual">
              <div className="gear gear-1">⚙️</div>
              <div className="gear gear-2">⚙️</div>
              <div className="sparkles">
                <span>✨</span><span>✨</span><span>✨</span>
              </div>
            </div>
          )}

          {/* Result Card - Delivering Stage */}
          {(stage === 'delivering' || stage === 'complete') && (
            <div className={`result-card ${stage}`}>
              <div className="result-icon">{stage === 'complete' ? '✅' : '📄'}</div>
              <div className="result-lines">
                <span className="line"></span>
                <span className="line"></span>
                <span className="line short"></span>
              </div>
            </div>
          )}

          {/* Status Text */}
          {stage !== 'idle' && (
            <div className="status-area">
              <span className={`status-text ${stage}`}>{stageText[stage]}</span>
              {stage !== 'complete' && (
                <span className="dots">
                  <span>.</span><span>.</span><span>.</span>
                </span>
              )}
            </div>
          )}

          {/* Progress Indicator */}
          <div className="progress-track">
            <div className={`progress-bar stage-${stage}`}></div>
            <div className="progress-steps">
              <div className={`step ${stage !== 'idle' ? 'active' : ''}`}></div>
              <div className={`step ${stage === 'processing' || stage === 'delivering' || stage === 'complete' ? 'active' : ''}`}></div>
              <div className={`step ${stage === 'delivering' || stage === 'complete' ? 'active' : ''}`}></div>
              <div className={`step ${stage === 'complete' ? 'active' : ''}`}></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AiCreating;