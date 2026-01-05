
// Add React import to define the React namespace for React.ReactNode
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string[];
  benefit: string;
  icon: React.ReactNode;
}

export interface BenefitProps {
  text: string;
}
