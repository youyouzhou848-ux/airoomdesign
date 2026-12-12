'use client';

import React from 'react';

interface WebSiteProps {
  name: string;
  url: string;
  searchUrl?: string;
}

export default function WebSiteSchema({
  name,
  url,
  searchUrl
}: WebSiteProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: name,
    url: url,
    ...(searchUrl && {
      potentialAction: {
        '@type': 'SearchAction',
        target: searchUrl,
        'query-input': 'required name=search_term_string'
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
