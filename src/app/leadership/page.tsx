import React from 'react';
import Image from 'next/image';
import { getLeaders } from '@/lib/db';
import { Mail } from 'lucide-react';

export const revalidate = 0;

export default async function LeadershipPage() {
  const allLeaders = await getLeaders();

  const categories = [
    { key: 'State', title: 'State Leadership' },
    { key: 'District', title: 'District Leadership' },
    { key: 'Local', title: 'Local Unit Leadership' },
  ];

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl space-y-xl">
      {/* Page Header */}
      <div className="text-center">
        <span className="text-primary font-mono text-label-sm uppercase tracking-widest font-bold">
          OUR DIRECTORY
        </span>
        <h1 className="font-display text-headline-lg font-black mt-xs mb-sm">
          Leadership Team
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="space-y-xl">
        {categories.map((cat) => {
          const leaders = allLeaders.filter((l) => l.category === cat.key);
          if (leaders.length === 0) return null;

          return (
            <div key={cat.key} className="space-y-lg">
              <h2 className="font-display text-headline-md font-bold text-on-surface border-b-2 border-primary/20 pb-xs inline-block">
                {cat.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-md">
                {leaders.map((leader) => (
                  <div
                    key={leader.id}
                    className="bg-white dark:bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col p-md items-center text-center group"
                  >
                    <div className="w-36 h-36 rounded-full overflow-hidden relative mb-md border-2 border-primary/20 group-hover:border-primary transition-colors duration-300">
                      {leader.profile_image_url ? (
                        <Image
                          src={leader.profile_image_url}
                          alt={leader.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary/10 flex items-center justify-center font-display text-3xl font-bold text-primary">
                          {leader.name[0]}
                        </div>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-on-surface">
                      {leader.name}
                    </h3>
                    <span className="font-mono text-[10px] text-primary uppercase font-bold bg-primary/10 px-sm py-base rounded-full mt-xs mb-sm">
                      {leader.designation}
                    </span>

                    {leader.biography && (
                      <p className="text-on-surface-variant dark:text-gray-400 text-xs line-clamp-3 mb-md flex-grow">
                        {leader.biography}
                      </p>
                    )}

                    {/* Socials & Contact */}
                    <div className="flex gap-sm items-center mt-auto pt-sm border-t border-outline-variant/10 w-full justify-center">
                      {leader.email && (
                        <a
                          href={`mailto:${leader.email}`}
                          className="text-on-surface-variant hover:text-primary transition-colors"
                          aria-label="Email"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                      {leader.facebook_url && (
                        <a
                          href={leader.facebook_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-on-surface-variant hover:text-primary transition-colors"
                          aria-label="Facebook"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                          </svg>
                        </a>
                      )}
                      {leader.twitter_url && (
                        <a
                          href={leader.twitter_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-on-surface-variant hover:text-primary transition-colors"
                          aria-label="Twitter"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                          </svg>
                        </a>
                      )}
                      {leader.instagram_url && (
                        <a
                          href={leader.instagram_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-on-surface-variant hover:text-primary transition-colors"
                          aria-label="Instagram"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {allLeaders.length === 0 && (
          <div className="text-center py-xl bg-surface-container-low rounded-xl border border-outline-variant/30">
            <p className="text-on-surface-variant">No leaders directories found. Add them in the Admin Panel.</p>
          </div>
        )}
      </div>
    </div>
  );
}
