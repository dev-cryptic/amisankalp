import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import SectionHero from "../../components/SectionHero";
import { API_CAMPAIGN } from "../../components/lib/api";

function ResourceCenter() {
  const [blogs, setBlogs] = useState([]);
  const [videos, setVideos] = useState([]);
  const [stories, setStories] = useState([]);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const load = async (type, setter) => {
      try {
        const response = await fetch(`${API_CAMPAIGN}/api/content/${type}`);

        if (!response.ok) {
          throw new Error(
            `Unable to load ${type}. Server responded with ${response.status}`
          );
        }

        const data = await response.json();

        // Supports either an array response or { items: [...] }
        setter(Array.isArray(data) ? data : data.items || []);
      } catch (error) {
        console.error(`Failed to load ${type}:`, error);
        setter([]);
      }
    };

    load("blog", setBlogs);
    load("video", setVideos);
    load("impact-story", setStories);
    load("photo", setPhotos);
  }, []);

  useEffect(() => {
    const title = "Resource Center | Amisankalp Social Foundation";
    const description =
      "Explore reports, stories, insights and resources from Amisankalp Social Foundation.";

    document.title = title;

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `${window.location.origin}/resource-center`
    );
  }, []);

  return (
    <main className="w-full">
      {/* HERO */}
      <SectionHero
        eyebrow="Resource Center"
        title="Knowledge. Stories."
        subtitle=""
        description="Explore our resources, reports, stories and insights that drive change and inspire action."
        image="Resource-center/Resources-center-hero.jpg"
        imagePosition="center"
        theme="navy"
        accentColor="teal"
        showAccent={true}
      />

      {/* BLOGS SECTION */}
      <section
        id="blogs"
        className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-teal">
              Blogs
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Ideas &amp; Insights
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Explore our latest thoughts, insights and perspectives on social
              development and community impact.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(6,43,70,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(6,43,70,0.10)]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {item.mediaUrl ? (
                    <img
                      src={item.mediaUrl}
                      alt={item.title || "Blog"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-100" />
                  )}
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium text-brand-teal">
                    {item.publishedAt
                      ? new Date(item.publishedAt).toLocaleDateString()
                      : item.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal"
                    >
                      Read More <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}

            {blogs.length === 0 && (
              <p className="col-span-full text-sm text-gray-500">
                No blogs available yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* FILMS & VIDEOS SECTION */}
      <section
        id="films-videos"
        className="w-full bg-[#f6fafb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-teal">
              Films &amp; Videos
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              See the Impact
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Watch films and videos that bring our programmes, people and
              stories to life.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(6,43,70,0.06)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  {item.mediaUrl ? (
                    <video
                      src={item.mediaUrl}
                      preload="metadata"
                      muted
                      playsInline
                      controls
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-100" />
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-teal">
                    {item.category || "Video"}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>
                  )}

                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal"
                    >
                      Watch Video <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}

            {videos.length === 0 && (
              <p className="col-span-full text-sm text-gray-500">
                No videos available yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* IMPACT STORIES SECTION */}
      <section
        id="stories"
        className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-teal">
              Stories
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Voices of Change
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Real stories from people and communities connected to our work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(6,43,70,0.06)]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {item.mediaUrl ? (
                    <img
                      src={item.mediaUrl}
                      alt={item.title || "Impact story"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-100" />
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-teal">
                    {item.category || "Impact Story"}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal"
                    >
                      Read Story <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}

            {stories.length === 0 && (
              <p className="col-span-full text-sm text-gray-500">
                No stories available yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-teal">
              Our Gallery
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Moments That Matter
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              A glimpse into our journey, our communities, and the moments that
              inspire change.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {photos.map((item, index) => (
              <div
                key={item._id}
                className={`group overflow-hidden rounded-2xl bg-gray-100 ${
                  index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                {item.mediaUrl ? (
                  <img
                    src={item.mediaUrl}
                    alt={item.title || "Gallery photo"}
                    className={`h-full w-full object-cover ${
                      index === 0 ? "min-h-[320px]" : "h-64 lg:h-full"
                    }`}
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center bg-gray-100">
                    <p className="text-xs text-gray-500">{item.title}</p>
                  </div>
                )}
              </div>
            ))}

            {photos.length === 0 && (
              <p className="col-span-full text-sm text-gray-500">
                No gallery photos available yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ResourceCenter;