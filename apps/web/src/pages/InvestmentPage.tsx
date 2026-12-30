import React from 'react';
import { PageHero } from '../components/common/PageHero';
import { InvestmentOpportunity } from '../components/home/InvestmentOpportunity';

export const InvestmentPage: React.FC = () => (
  <div className="w-full text-charcoal">
    <PageHero
      eyebrow="Franchise Partnership"
      title="Investment Opportunity"
      description="A fixed ₹20 Lakhs investment with 50:50 profit sharing, backed by our office, team and technical support."
      image="/images/scenes/occasion-boardroom.svg"
    />
    <InvestmentOpportunity eyebrow="What You Get" title="Investment Terms" />
  </div>
);

export default InvestmentPage;
