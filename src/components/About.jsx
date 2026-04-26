import { motion } from 'framer-motion';
import { Award, Heart, Leaf } from 'lucide-react';

const values = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'We source only the finest single-origin beans from sustainable farms.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every drink is crafted with attention to detail and care.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Committed to eco-friendly practices from bean to cup.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full bg-amber-200 rounded-2xl" />
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop"
                alt="Coffee shop interior"
                className="relative rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-amber-700 bg-amber-100 rounded-full">
              Our Story
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              A Journey of{' '}
              <span className="text-amber-600">Passion</span> & Craft
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 2018, Velvet Bean began as a small dream in a cozy corner of the city.
              Our founder, a former architect turned coffee enthusiast, wanted to create a space
              where exceptional coffee meets warm hospitality.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Today, we continue to honor that vision—sourcing the finest beans, roasting them
              with precision, and serving each cup with the same dedication that inspired it all.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-3 bg-amber-100 rounded-full mb-3">
                    <value.icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{value.title}</h4>
                  <p className="text-sm text-gray-500">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}