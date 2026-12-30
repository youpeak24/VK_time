/** Investment Opportunity section, shown on the home page and on /investment. */
import React from 'react';
import { CalendarClock, Building2, Headset, Phone, PieChart, Users } from 'lucide-react';
import { Reveal } from '../common/Reveal';

/** The investment terms. Edit or add entries here; both places update together. */
const terms = [
  {
    Icon: CalendarClock,
    label: 'Time Frame',
    value: 'Fixed investment period',
    copy: 'The investment runs for a fixed period.',
  },
  {
    Icon: PieChart,
    label: 'Profit Sharing',
    value: '50:50',
    copy: 'Profits are shared equally between you and the company.',
  },
  {
    Icon: Users,
    label: 'Employee Management',
    value: 'Staff provided',
    copy: 'We provide the employees, and the company manages their salaries.',
  },
  {
    Icon: Building2,
    label: 'Office Infrastructure',
    value: 'Office provided',
    copy: 'Office facilities are provided under the franchise model.',
  },
  {
    Icon: Headset,
    label: 'Technical Support',
    value: 'Support included',
    copy: 'Technical assistance and support are provided.',
  },
];

interface InvestmentOpportunityProps {
  eyebrow?: string;
  title?: string;
}

export const InvestmentOpportunity: React.FC<InvestmentOpportunityProps> = ({
  eyebrow = 'Franchise Partnership',
  title = 'Investment Opportunity',
}) => (
  <section aria-labelledby="investment-heading" className="py-24 border-t border-platinum">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <Reveal className="lg:col-span-5 space-y-8">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-ultra text-gold-dark font-medium">{eyebrow}</span>
          <h2 id="investment-heading" className="font-serif-luxury text-3xl sm:text-5xl text-charcoal">
            {title}
          </h2>
          <p className="text-sm text-graphite font-light leading-relaxed">
            Invest in a VK TIME franchise. We provide the office, the team and the technical support, and share the
            profits with you.
          </p>
        </div>

        <div className="border-y border-platinum py-6 space-y-1">
          <p className="text-xs text-graphite">Investment Amount</p>
          <p className="font-serif-luxury lining-nums text-5xl sm:text-6xl text-charcoal">₹20 Lakhs</p>
          <p className="text-xs text-graphite">Fixed</p>
        </div>

        <a
          href="tel:+919087615708"
          className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-charcoal text-pure text-xs uppercase tracking-widest hover:bg-gold transition-colors duration-300"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          Call +91 90876 15708
        </a>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-7">
        <dl className="bg-pure/95 border border-platinum rounded-sm shadow-subtle divide-y divide-platinum">
          {terms.map(({ Icon, label, value, copy }) => (
            <div key={label} className="grid grid-cols-1 sm:grid-cols-[11rem_minmax(0,1fr)] gap-2 sm:gap-6 p-6">
              <dt className="flex items-center sm:items-start gap-3 text-xs text-graphite sm:pt-1.5">
                <Icon className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                {label}
              </dt>
              <dd className="space-y-1">
                <p className="font-serif-luxury lining-nums text-2xl text-charcoal">{value}</p>
                <p className="text-xs text-graphite font-light leading-relaxed">{copy}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

export default InvestmentOpportunity;
