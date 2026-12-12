'use client';

import React from 'react';

interface OrganizationProps {
  name: string;
  url: string;
  logo: string;
  description?: string;
  sameAs?: string[];
}

export default function OrganizationSchema({
  name,
  url,
  logo,
  description,
  sameAs = []
}: OrganizationProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: name,
    url: url,
    logo: logo,
    description: description,
    sameAs: sameAs
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
