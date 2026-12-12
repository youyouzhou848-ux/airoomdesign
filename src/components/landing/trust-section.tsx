// 信任标识组件
import React from 'react';
import { Video, Zap, Shield } from 'lucide-react';

interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function TrustBadge({ icon, title, description }: TrustBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
        {icon}
      </div>
      <div className="text-center">
        <div className="text-lg font-bold text-white mb-1">
          {title}
        </div>
        <div className="text-sm text-gray-400">{description}</div>
      </div>
    </div>
  );
}

export function TrustSection() {
  return (
    <div className="w-full py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-white mb-3">
            Why creators choose NanoVideo
          </h2>
          <p className="text-gray-400">
            Next-gen AI video generation powered by Sora 2, Veo 3.1 and more
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TrustBadge
            icon={<Video className="w-6 h-6 text-white" />}
            title="Multi-Model, One Platform"
            description="Outperforms Sora 2, Kling 3, and Runway Gen-4 in quality benchmarks"
          />
          <TrustBadge
            icon={<Zap className="w-6 h-6 text-white" />}
            title="Lightning Fast Generation"
            description="Create stunning videos in seconds with native audio & multi-shot scenes"
          />
          <TrustBadge
            icon={<Shield className="w-6 h-6 text-white" />}
            title="25 Free Credits to Start"
            description="No credit card required. Generate your first video on the house"
          />
        </div>

        {/* SEO-friendly text content for search engines */}
        <div className="mt-12 max-w-3xl mx-auto text-center">
          <p className="text-sm text-gray-400 leading-relaxed">
            NanoVideo is an independent AI video platform integrating leading third-party models
            including Sora 2, Veo 3.1, and Seedance. Create professional videos from text or images
            with up to 1080p resolution, native audio, and multi-shot storytelling. Perfect for
            product launches, social media content, music videos, and educational tutorials.
            Start free with 25 credits — no credit card required.
          </p>
        </div>
      </div>
    </div>
  );
}
