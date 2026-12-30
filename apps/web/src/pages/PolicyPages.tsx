import React from 'react';

export const PolicyPage: React.FC<{ title: string; subtitle: string; content: string[] }> = ({ title, subtitle, content }) => {
  return (
    <div className="w-full min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-pure p-8 sm:p-12 border border-platinum rounded-sm space-y-6">
        <span className="text-[10px] uppercase tracking-ultra text-gold font-medium">{subtitle}</span>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl text-charcoal">{title}</h1>
        <div className="space-y-4 text-xs sm:text-sm text-graphite font-light leading-relaxed border-t border-platinum pt-6">
          {content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage = () => (
  <PolicyPage
    title="Privacy Policy"
    subtitle="Your Information"
    content={[
      'This website only shows watch illustrations. We do not sell products, take orders, take payments or deliver anything.',
      'If you send us a message through the contact form or subscribe to the newsletter, we use your details only to reply to you and never sell, rent or trade them.',
      'You may ask us to delete any details you have shared with us at any time by contacting us.',
    ]}
  />
);

export const TermsPage = () => (
  <PolicyPage
    title="Terms of Use"
    subtitle="About This Website"
    content={[
      'This website only shows watch illustrations. Nothing here is for sale, and there are no orders, prices or delivery.',
      'All visuals are demo only. The actual product may vary.',
      'Unauthorized reproduction of the VK monogram, trademarks, or horological literature is strictly prohibited.',
    ]}
  />
);
