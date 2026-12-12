"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Play } from "lucide-react";

import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { authClient } from "@/lib/auth/client";
import { useSigninModal } from "@/hooks/use-signin-modal";

interface ShowCase {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  prompt: string;
  category: string;
  videoUrl: string;
}

const showcaseData: ShowCase[] = [
  {
    id: "1",
    title: "Cinematic Mountain Flyover",
    description: "Breathtaking drone-like aerial shot over misty mountain peaks at golden hour with dramatic cloud lighting.",
    thumbnail: "/videos/examples/cinematic-mountain-poster.jpg",
    prompt: "A cinematic drone shot slowly flying over misty mountain peaks at golden hour, rays of sunlight cutting through clouds, dramatic landscape",
    category: "Cinematic",
    videoUrl: "/videos/examples/cinematic-mountain.mp4",
  },
  {
    id: "2",
    title: "Neon City Nightlife",
    description: "Vibrant nighttime city scene with neon reflections on wet streets and dynamic light trails from passing cars.",
    thumbnail: "/videos/examples/urban-night-poster.jpg",
    prompt: "Timelapse of a bustling city at night, neon lights reflecting on wet streets, cars leaving red and white light trails, energy and motion",
    category: "Urban",
    videoUrl: "/videos/examples/urban-night.mp4",
  },
  {
    id: "3",
    title: "Serene Ocean Waves",
    description: "Peaceful ocean sunset scene with gentle waves rolling onto a sandy beach, warm golden and pink hues.",
    thumbnail: "/videos/examples/ocean-sunset-poster.jpg",
    prompt: "Calm ocean waves gently rolling onto a sandy beach at sunset, warm golden and pink hues reflecting on the water surface, peaceful and serene",
    category: "Nature",
    videoUrl: "/videos/examples/ocean-sunset.mp4",
  },
  {
    id: "4",
    title: "Lavender Field Dream",
    description: "Dreamy slow-motion walk through a lavender field with soft breeze and warm summer light.",
    thumbnail: "/videos/examples/nature-flowers-poster.jpg",
    prompt: "A woman walking through a field of lavender flowers in slow motion, soft breeze moving her hair and dress, warm summer light, dreamy atmosphere",
    category: "Nature",
    videoUrl: "/videos/examples/nature-flowers.mp4",
  },
  {
    id: "5",
    title: "Cyberpunk Character",
    description: "Futuristic cyberpunk-styled character with neon-lit environment and dynamic atmospheric effects.",
    thumbnail: "/videos/showcase/cyberpunk-girl-poster.jpg",
    prompt: "A cyberpunk girl with neon-lit hair standing in a futuristic city street at night, rain drops, holographic reflections, cinematic lighting",
    category: "Creative",
    videoUrl: "/videos/showcase/cyberpunk-girl.mp4",
  },
  {
    id: "6",
    title: "Underwater Coral Reef",
    description: "Stunning underwater footage of tropical coral reef with schools of colorful fish in crystal-clear water.",
    thumbnail: "/videos/showcase/ocean-underwater-poster.jpg",
    prompt: "Underwater scene of a vibrant coral reef, schools of colorful tropical fish swimming, sunlight filtering through crystal clear turquoise water",
    category: "Nature",
    videoUrl: "/videos/showcase/ocean-underwater.mp4",
  },
  {
    id: "7",
    title: "Abstract Fluid Art",
    description: "Mesmerizing abstract fluid art with vibrant neon colors morphing and blending in slow motion.",
    thumbnail: "/videos/examples/abstract-art-poster.jpg",
    prompt: "Abstract swirling liquid paint in vibrant neon colors morphing and blending in slow motion, psychedelic fluid art, 4K quality",
    category: "Creative",
    videoUrl: "/videos/examples/abstract-art.mp4",
  },
  {
    id: "8",
    title: "Golden Hour Landscape",
    description: "Stunning golden hour landscape with warm light casting long shadows across a peaceful countryside.",
    thumbnail: "/videos/showcase/golden-hour-field-poster.jpg",
    prompt: "Golden hour over a vast wheat field, warm sunlight casting long shadows, gentle wind creating waves in the grain, cinematic wide shot",
    category: "Cinematic",
    videoUrl: "/videos/showcase/golden-hour-field.mp4",
  },
];

function AutoPlayVideo({ item }: { item: ShowCase }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const locale = useLocale();
  const signInModal = useSigninModal();
  const { data: session } = authClient.useSession();

  // True lazy-loading: only attach video src when approaching viewport (saves ~9MB on initial load)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Play/pause based on visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasEntered) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, hasEntered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#111119]/80 backdrop-blur-sm hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20 transition-all duration-300"
    >
      <div ref={containerRef} className="relative overflow-hidden bg-black/60">
        <video
          ref={videoRef}
          src={hasEntered ? item.videoUrl : undefined}
          poster={item.thumbnail}
          className="w-full object-cover aspect-video"
          preload="none"
          muted
          loop
          playsInline
        />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121A] via-transparent to-transparent opacity-70" />

        {/* Duration badge */}
        <span className="absolute top-3 right-3 text-white/80 text-xs font-medium bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
          AI Generated
        </span>
      </div>

      {/* Content below video */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-xs font-medium text-purple-300 border border-purple-500/20">
            {item.category}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white mb-1">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Prompt preview */}
        <div className="bg-black/30 rounded-lg p-3 mb-3 border border-white/5">
          <p className="text-gray-400 text-xs italic line-clamp-2">
            "{item.prompt}"
          </p>
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full"
          onClick={() => {
            try {
              sessionStorage.setItem("videofly_pending_prompt", item.prompt);
            } catch {
              // ignore storage errors
            }
            if (!session?.user) {
              signInModal.onOpen();
              return;
            }
            window.location.href = `/${locale}/text-to-video?prompt=${encodeURIComponent(item.prompt)}`;
          }}
        >
          <ShimmerButton
            shimmerColor="#ffffff"
            shimmerSize="0.05em"
            shimmerDuration="3s"
            borderRadius="8px"
            background="linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
            className="w-full py-2 px-4 text-sm font-medium"
          >
            <span className="flex items-center justify-center gap-2">
              <Play className="h-3.5 w-3.5" />
              Try Similar
            </span>
          </ShimmerButton>
        </motion.button>
      </div>
    </motion.div>
  );
}

export function ShowcaseSection() {
  const t = useTranslations("Showcase");
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", "Cinematic", "Urban", "Nature", "Creative"];
  const filteredItems =
    activeCategory === "All"
      ? showcaseData
      : showcaseData.filter((item) => item.category === activeCategory);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#0A0A0F]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section title */}
        <BlurFade inView>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t("title")}
            </h2>
            <p className="text-lg text-gray-400">
              {t("description")}
            </p>
          </motion.div>
        </BlurFade>

        {/* Pollo-style category filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? "px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition-all"
                  : "px-4 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-all"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video grid: 4 columns on desktop, 2 on tablet */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <AutoPlayVideo key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <BlurFade delay={0.3} inView>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-gray-400 mb-6 text-lg">
              {t("bottomCTA.text")}
            </p>
            <a href={`/${locale}/text-to-video`} className="inline-block">
              <ShimmerButton
                shimmerColor="#ffffff"
                shimmerSize="0.05em"
                shimmerDuration="3s"
                borderRadius="100px"
                background="linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
                className="px-8 py-3 text-base font-medium shadow-lg shadow-[#8B5CF6]/25"
              >
                {t("bottomCTA.button")}
              </ShimmerButton>
            </a>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  );
}
