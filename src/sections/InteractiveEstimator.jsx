import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import GlassCard from '../components/GlassCard';

const InteractiveEstimator = () => {
  const [audienceSize, setAudienceSize] = useState(50000);
  const [engagementRate, setEngagementRate] = useState(5);

  // Calculate score: 0-100
  const calculateScore = () => {
    const audienceScore = Math.min(50, (audienceSize / 100000) * 50);
    const engagementScore = Math.min(50, (engagementRate / 10) * 50);
    return Math.round(audienceScore + engagementScore);
  };

  const score = calculateScore();

  const getScoreLabel = () => {
    if (score <= 35) return 'Low Signal';
    if (score <= 65) return 'Worth Reviewing';
    return 'Strong Audit Candidate';
  };

  const getScoreColor = () => {
    if (score <= 35) return 'text-red-400';
    if (score <= 65) return 'text-yellow-400';
    return 'text-mf-blue';
  };

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-96 h-96 bg-gradient-to-l from-mf-blue to-transparent opacity-5 blur-3xl rounded-full"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <SectionHeader
          title="Estimate Your Untapped Audience Value"
          subtitle="Use this directional score to see whether your audience may contain monetization leakage worth auditing."
          centered
        />

        {/* Estimator Card */}
        <GlassCard className="mt-16 mb-8">
          {/* Audience Size Slider */}
          <div className="mb-12">
            <label className="block text-mf-text font-semibold mb-4">
              Audience Size: <span className="text-mf-orange">{audienceSize.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="5000"
              max="100000"
              step="1000"
              value={audienceSize}
              onChange={(e) => setAudienceSize(parseInt(e.target.value))}
              className="w-full h-2 bg-mf-bg-deep rounded-lg appearance-none cursor-pointer accent-mf-orange"
            />
            <div className="flex justify-between text-xs text-mf-text-muted mt-2">
              <span>5k</span>
              <span>100k</span>
            </div>
          </div>

          {/* Engagement Rate Slider */}
          <div className="mb-12">
            <label className="block text-mf-text font-semibold mb-4">
              Estimated Engagement Rate: <span className="text-mf-blue">{engagementRate}%</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              step="0.5"
              value={engagementRate}
              onChange={(e) => setEngagementRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-mf-bg-deep rounded-lg appearance-none cursor-pointer accent-mf-blue"
            />
            <div className="flex justify-between text-xs text-mf-text-muted mt-2">
              <span>1%</span>
              <span>10%</span>
            </div>
          </div>

          {/* Score Display */}
          <div className="text-center py-8 border-t border-white border-opacity-10">
            <p className="text-mf-text-muted text-sm mb-3">Untapped Value Score</p>
            <div className={`text-6xl font-black mb-3 ${getScoreColor()}`}>{score}</div>
            <p className="text-lg font-semibold text-mf-text">{getScoreLabel()}</p>
          </div>
        </GlassCard>

        {/* Disclaimer */}
        <p className="text-xs text-mf-text-muted text-center mb-8">
          Directional estimate only. MonetizeForge does not issue financial income guarantees. Individual
          profile conversions vary.
        </p>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => handleScroll('apply')}
            className="px-8 py-4 bg-gradient-brand text-white font-semibold rounded-lg hover:shadow-glow-orange hover:scale-105 transition-all duration-300"
          >
            Apply for the Found Money Audit to verify your true monetization gaps
          </button>
        </div>
      </div>
    </section>
  );
};

export default InteractiveEstimator;
