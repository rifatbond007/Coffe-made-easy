import { motion } from 'framer-motion';
import { Coffee, Wine, Leaf } from 'lucide-react';

const menuItems = [
  {
    category: 'Espresso Drinks',
    icon: Coffee,
    items: [
      { name: 'Velvet Espresso', description: 'Double shot of our signature blend', price: '$3.50' },
      { name: 'Americano', description: 'Espresso with hot water', price: '$3.50' },
      { name: 'Cappuccino', description: 'Equal parts espresso, steamed milk, foam', price: '$4.50' },
      { name: 'Latte', description: 'Espresso with creamy steamed milk', price: '$4.50' },
      { name: 'Mocha', description: 'Espresso with chocolate and steamed milk', price: '$5.00' },
      { name: 'Flat White', description: 'Double shot with velvety microfoam', price: '$4.50' },
    ],
  },
  {
    category: 'Signature Blends',
    icon: Wine,
    items: [
      { name: 'Velvet Reserve', description: 'Single-origin Ethiopian beans', price: '$5.50' },
      { name: 'Midnight Roast', description: 'Dark roast with chocolate notes', price: '$4.00' },
      { name: 'Sunrise Blend', description: 'Light roast with fruity undertones', price: '$4.00' },
      { name: 'Honey Lavender', description: 'Smooth latte with floral notes', price: '$5.50' },
    ],
  },
  {
    category: 'Non-Coffee',
    icon: Leaf,
    items: [
      { name: 'Matcha Latte', description: 'Ceremonial grade matcha', price: '$5.00' },
      { name: 'Chai Latte', description: 'Spiced black tea with milk', price: '$4.50' },
      { name: 'Hot Chocolate', description: 'Rich Belgian chocolate', price: '$4.00' },
      { name: 'Golden Milk', description: 'Turmeric with oat milk', price: '$4.50' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Each cup is crafted with precision and care using ethically sourced beans
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid lg:grid-cols-3 gap-10"
        >
          {menuItems.map((category) => (
            <motion.div
              key={category.category}
              variants={itemVariants}
              className="bg-stone-50 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <category.icon className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{category.category}</h3>
              </div>

              <div className="space-y-5">
                {category.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <span className="text-amber-600 font-semibold whitespace-nowrap">{item.price}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}