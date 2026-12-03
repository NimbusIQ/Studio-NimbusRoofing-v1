import React from 'react';
import { SOCIAL_POSTS, SocialPost } from '../data/roofingData';
import { 
  Instagram, Facebook, Twitter, Heart, MessageCircle, 
  Share2, ExternalLink, Sparkles, Camera, MapPin
} from 'lucide-react';

export default function SocialMediaGallery() {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram className="w-4 h-4 text-pink-400" />;
      case 'facebook': return <Facebook className="w-4 h-4 text-blue-400" />;
      case 'meta': return <Camera className="w-4 h-4 text-purple-400" />;
      case 'x': return <Twitter className="w-4 h-4 text-zinc-300" />;
      default: return <Instagram className="w-4 h-4 text-pink-400" />;
    }
  };

  return (
    <section id="social" className="py-24 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>Real Job Site Social Feed</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              Live Job Site Media. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
                Follow The Craft.
              </span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Real-time daily updates, shingle transformation reels, drone aerial videos, and behind-the-scenes roofing builds across Collin County.
            </p>
          </div>

          {/* Social Quick Links */}
          <div className="flex items-center space-x-2 shrink-0">
            <a
              href="https://www.instagram.com/nimbusroofing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600/20 to-purple-600/20 border border-pink-500/30 text-pink-300 hover:text-white hover:from-pink-600 hover:to-purple-600 text-xs font-bold flex items-center space-x-2 transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>@nimbusroofing</span>
            </a>
            <a
              href="https://www.facebook.com/nimbusroofing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:text-white hover:bg-blue-600 text-xs font-bold flex items-center space-x-2 transition-all"
            >
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        {/* Social Feed Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_POSTS.map((post) => (
            <div
              key={post.id}
              className="rounded-3xl bg-zinc-900/70 border border-zinc-800 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-xl group"
            >
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between border-b border-zinc-800/60 bg-zinc-950/40">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center p-0.5 shadow-sm">
                    <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center">
                      <span className="font-mono text-[10px] font-bold text-white">N</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <span>Nimbus Roofing</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono flex items-center space-x-1">
                      <MapPin className="w-2.5 h-2.5 text-zinc-500" />
                      <span>{post.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    {getPlatformIcon(post.platform)}
                  </div>
                </div>
              </div>

              {/* Media Image */}
              <div className="relative aspect-square bg-zinc-950 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-zinc-900/90 backdrop-blur-md border border-zinc-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <span>View Full Post on {post.platform.toUpperCase()}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Post Body & Actions */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1 text-pink-400 font-semibold">
                        <Heart className="w-3.5 h-3.5 fill-pink-400" />
                        <span>{post.likes}</span>
                      </span>
                      <span className="flex items-center space-x-1 text-zinc-400">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{post.comments}</span>
                      </span>
                    </div>
                    <span>{post.date}</span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                    {post.caption}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/80">
                  {post.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono text-blue-400 hover:underline cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
