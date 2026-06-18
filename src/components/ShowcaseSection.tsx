import React, { useState } from "react";
import { SHOWCASE_GALLERY } from "../data";
import { Sparkles, Camera, Heart, Eye, ArrowRight } from "lucide-react";

export function ShowcaseSection() {
  const [likesState, setLikesState] = useState<{ [id: string]: number }>({});
  const [hasLiked, setHasLiked] = useState<{ [id: string]: boolean }>({});

  const handleLike = (id: string, initialLikes: number) => {
    if (hasLiked[id]) {
      setLikesState((prev) => ({ ...prev, [id]: (likesState[id] !== undefined ? likesState[id] : initialLikes) - 1 }));
      setHasLiked((prev) => ({ ...prev, [id]: false }));
    } else {
      setLikesState((prev) => ({ ...prev, [id]: (likesState[id] !== undefined ? likesState[id] : initialLikes) + 1 }));
      setHasLiked((prev) => ({ ...prev, [id]: true }));
    }
  };

  return (
    <section id="fashion-showcase" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-pink-50 border border-pink-100 rounded-full px-3 py-1 text-xs font-semibold text-brand-pink tracking-widest uppercase mb-3">
            <Camera className="h-3.5 w-3.5" />
            <span>@vasuprada_bn_fashion</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Our Instagram & Studio Gallery
          </h2>
          <p className="text-stone-500 text-sm mt-2">
            Browse real-time lifestyle designs, behind-the-scenes block dyeing, and style layouts shared by our happy worldwide customers.
          </p>
          <div className="h-[2px] w-12 bg-indigo-200 mx-auto mt-4" />
        </div>

        {/* Pinterest Style Masonry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOWCASE_GALLERY.map((item) => {
            const currentLikes = likesState[item.id] !== undefined ? likesState[item.id] : item.likes;
            const liked = !!hasLiked[item.id];

            return (
              <div
                key={item.id}
                className="group relative bg-stone-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                id={`gallery-item-${item.id}`}
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover dark tint */}
                  <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 z-10" />

                  {/* Absolute Top corner hover tag */}
                  <span className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md text-stone-900 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                    {item.category}
                  </span>

                  {/* Inner hover elements */}
                  <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-25 flex flex-col space-y-3">
                    <p className="text-xs sm:text-sm font-serif font-semibold text-white leading-snug drop-shadow-md">
                      {item.title}
                    </p>

                    <div className="flex justify-between items-center pt-2 border-t border-white/20">
                      <span className="text-[10px] text-stone-200 font-semibold tracking-wider">
                        @bn_fashion Jaipur Feed
                      </span>
                      
                      <button
                        onClick={() => handleLike(item.id, item.likes)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold cursor-pointer transition-all ${
                          liked
                            ? "bg-brand-pink text-white"
                            : "bg-white/90 hover:bg-white text-stone-900 shadow-sm"
                        }`}
                        id={`gallery-like-${item.id}`}
                      >
                        <Heart className={`h-3 w-3 ${liked ? "fill-white" : "text-brand-pink fill-brand-pink"}`} />
                        <span>{currentLikes}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Instagram Feed Metrics Banner */}
        <div className="mt-12 bg-brand-cream/60 border border-brand-peach/40 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white rounded-full flex items-center justify-center shadow-md">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-900">Follow Our Active Fashion Outlet Feed</p>
              <p className="text-xs text-stone-500">Over 711+ posts highlighting sarees, fabric blockings, and real-time sangeet collections.</p>
            </div>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-stone-950 hover:bg-stone-850 text-white text-xs font-bold px-6 py-3 rounded-full transition-all hover:shadow-md flex items-center gap-1 cursor-pointer"
            id="instagram-promo-btn"
          >
            <span>Follow @bn_fashion</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
