'use client';

import React from 'react';

interface SoftwareApplicationProps {
  name: string;
  description: string;
  url: string;
  rating?: number;
  ratingCount?: number;
  price?: string;
  priceCurrency?: string;
}

export default function SoftwareApplicationSchema({
  name,
  description,
  url,
  rating = 4.8,
  ratingCount = 1250,
  price = '0',
  priceCurrency = 'USD'
}: SoftwareApplicationProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: name,
    description: description,
    url: url,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: price,
      priceCurrency: priceCurrency
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating,
      ratingCount: ratingCount
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
