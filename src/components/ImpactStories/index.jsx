import { useEffect, useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { API_CAMPAIGN } from "../../components/lib/api";

function ImpactStories() {
  const [activeStory, setActiveStory] = useState(null);
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const loadVideos = async () => {
      try {
        const response = await fetch(`${API_CAMPAIGN}/api/content/video`);

        if (!response.ok) {
          throw new Error(`Unable to load videos (${response.status})`);
        }

        const data = await response.json();
        const items = Array.isArray(data) ? data : data.items || [];

        setStories(
          items
            .filter((item) => item.mediaUrl)
            .map((item) => ({
              ...item,
              video: item.mediaUrl,
              image: item.thumbnailUrl || "",
              category: item.category || "Video",
              title: item.title || "Impact Video",
            }))
        );
      } catch (error) {
        console.error("Failed to load videos:", error);
        setStories([]);
      }
    };

    loadVideos();
  }, []);

  // Close the player with Escape and prevent background scrolling.
  useEffect(() => {
    if (!activeStory) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveStory(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeStory]);

  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-teal/15 bg-brand-teal/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-teal sm:px-4 sm:py-2 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange sm:h-2 sm:w-2" />
              Stories in Motion
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Real Stories.
              <span className="text-brand-teal"> Real Impact.</span>
            </h2>

            <p className="mt-4 max-w-[650px] text-sm leading-7 text-gray-500 sm:text-base sm:leading-7">
              Discover the people, communities and moments behind the change we
              are creating together.
            </p>
          </div>

          <a
            href="/media/videos"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-brand-navy/15 bg-white px-5 py-3 text-sm font-semibold text-brand-navy shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-teal hover:bg-brand-teal hover:text-white hover:shadow-lg"
          >
            View All Videos
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Video cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {stories.map((story, index) => (
            <button
              type="button"
              key={story._id || story.video || `${story.title}-${index}`}
              onClick={() => setActiveStory(story)}
              aria-label={`Play ${story.title}`}
              className="group relative block w-full overflow-hidden rounded-2xl bg-brand-navy text-left shadow-[0_8px_30px_rgba(6,43,70,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(6,43,70,0.18)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                <video
                  src={story.video}
                  poster={story.image || undefined}
                  preload="metadata"
                  muted
                  playsInline
                  className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Category */}
                <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                  {story.category}
                </div>

                {/* Play button */}
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/90 text-brand-navy shadow-[0_8px_25px_rgba(0,0,0,0.20)] transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white">
                  <Play size={17} fill="currentColor" className="ml-0.5" />
                </div>

                {/* Duration or label */}
                <div className="absolute right-4 top-4 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                  {story.duration || "Video"}
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="max-w-[280px] text-lg font-bold leading-6 text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-[17px]">
                    {story.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}

          {stories.length === 0 && (
            <p className="col-span-full text-sm text-gray-500">
              No videos available yet.
            </p>
          )}
        </div>
      </div>

      {/* Video popup player */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
          onClick={() => setActiveStory(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[1100px]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close video"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-brand-orange"
            >
              <X size={20} />
            </button>

            {/* Player */}
            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
              <video
                key={activeStory.video}
                src={activeStory.video}
                poster={activeStory.image || undefined}
                controls
                autoPlay
                playsInline
                className="aspect-video max-h-[80vh] w-full bg-black"
              />
            </div>

            {/* Video title */}
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-orange-light sm:text-xs">
                {activeStory.category}
              </p>

              <h3 className="mt-1 text-lg font-bold text-white sm:text-2xl">
                {activeStory.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ImpactStories;