import { motion } from 'framer-motion';
import { donationCampaigns, donationTiers } from '../../data/donations';

export default function DonationSection() {
  return (
    <section id="donate" className="section-padding bg-gradient-to-b from-orange-50 to-cream dark:from-stone-900 dark:to-stone-800">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
            Make a Difference
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-paw-brown dark:text-orange-100 mt-2">
            Support Our Shelter
          </h2>
          <p className="text-stone-500 dark:text-stone-400 mt-2 max-w-xl mx-auto">
            Your donation provides food, medical care, and safe shelter for animals in need.
          </p>
        </motion.div>

        {/* Campaign cards with progress bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {donationCampaigns.map((campaign, i) => {
            const percent = Math.round((campaign.raised / campaign.goal) * 100);
            return (
              <motion.div
                key={campaign.id}
                className="glass-card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl gradient-orange flex items-center justify-center text-white text-2xl shrink-0">
                    <i className={`bi ${campaign.icon}`} />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-display font-bold text-lg text-paw-brown dark:text-orange-100">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
                      {campaign.description}
                    </p>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-semibold text-orange-600">
                          ${campaign.raised.toLocaleString()} raised
                        </span>
                        <span className="text-stone-500">
                          Goal: ${campaign.goal.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-3 bg-orange-100 dark:bg-stone-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full gradient-orange rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                      <p className="text-xs text-stone-400 mt-1">{percent}% funded</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Donation tiers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {donationTiers.map((tier, i) => (
            <motion.button
              key={tier.amount}
              type="button"
              className="glass-card p-5 text-center hover:border-orange-400 transition-colors group"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => alert(`Thank you for considering a $${tier.amount} donation! 🐾`)}
            >
              <p className="text-3xl font-display font-bold text-orange-500 group-hover:scale-110 transition-transform">
                ${tier.amount}
              </p>
              <p className="font-semibold text-paw-brown dark:text-orange-200 mt-1">{tier.label}</p>
              <p className="text-xs text-stone-500 mt-2">{tier.perks}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
