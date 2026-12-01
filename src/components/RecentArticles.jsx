import React from 'react';

export default function RecentArticles() {
  const articles = [
    {
      tag: 'Inspiration',
      title: '8 Creative Ways to Repurpose Your Webinar Content',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    },
    {
      tag: 'Inspiration',
      title: 'Why Webinars Are the #1 Lead Generation Marketing Strategy, You May Not Be Thinking About',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    },
    {
      tag: 'Inspiration',
      title: 'How to Drive Qualified Pipeline and Enable Sales After Your Webinar Wraps',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section id="blog" className="bg-[#FFFFFF] text-gray-900 py-24 sm:py-32 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl font-normal text-gray-950 tracking-tight">
            Recent articles
          </h2>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {articles.map((art, idx) => (
            <div key={idx} className="space-y-4 group cursor-pointer">
              {/* Image banner with rounded-3xl */}
              <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-gray-100 border border-gray-200/80 shadow-sm">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Tag */}
              <div className="pt-1">
                <span className="px-3 py-1 rounded-full text-[10px] font-semibold text-gray-700 bg-gray-100 border border-gray-200">
                  {art.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-medium text-gray-900 group-hover:text-[#4E6DF7] transition-colors leading-snug">
                {art.title}
              </h3>

              {/* Link */}
              <div className="pt-1">
                <span className="text-xs font-semibold text-[#4E6DF7] group-hover:underline">
                  Read
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Button: "Read the blog" */}
        <div className="mt-16 text-center">
          <button className="px-7 py-2.5 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all shadow-md shadow-[#4E6DF7]/25">
            Read the blog
          </button>
        </div>

      </div>
    </section>
  );
}
