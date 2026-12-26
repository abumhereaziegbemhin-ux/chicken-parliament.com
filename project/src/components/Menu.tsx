import { useEffect, useState } from 'react';
import { supabase, type MenuItem } from '@/lib/supabase';
import { formatNaira } from '@/lib/format';
import { Plus, Loader2, Flame, Leaf, Wheat, ShieldCheck, Info, ChevronDown, AlertTriangle } from 'lucide-react';

type MenuProps = {
  onAddToCart: (item: MenuItem) => void;
};

const categories = ['All', 'Dressed Chicken', 'Eggs', 'Combo Packs'];

const dietaryTagConfig: Record<string, { label: string; icon: typeof Flame; className: string }> = {
  'halal': { label: 'Halal', icon: ShieldCheck, className: 'bg-green-100 text-green-700 border-green-200' },
  'spicy': { label: 'Spicy', icon: Flame, className: 'bg-red-100 text-red-700 border-red-200' },
  'vegetarian': { label: 'Vegetarian', icon: Leaf, className: 'bg-green-100 text-green-700 border-green-200' },
  'vegan': { label: 'Vegan', icon: Leaf, className: 'bg-green-100 text-green-700 border-green-200' },
  'gluten-free': { label: 'Gluten-Free', icon: Wheat, className: 'bg-blue-100 text-blue-700 border-blue-200' },
  'high-protein': { label: 'High Protein', icon: ShieldCheck, className: 'bg-amber-100 text-amber-700 border-amber-200' },
  'family-pack': { label: 'Family Pack', icon: Info, className: 'bg-purple-100 text-purple-700 border-purple-200' },
  'raw': { label: 'Raw — Cook Before Eating', icon: AlertTriangle, className: 'bg-orange-100 text-orange-700 border-orange-200' },
};

const allergenLabels: Record<string, string> = {
  'gluten': 'Gluten',
  'dairy': 'Dairy',
  'eggs': 'Eggs',
  'soy': 'Soy',
  'peanuts': 'Peanuts',
  'sesame': 'Sesame',
};

export default function Menu({ onAddToCart }: MenuProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMenu() {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_available', true)
        .order('category', { ascending: true })
        .order('name', { ascending: true });

      if (error) {
        setError('Could not load the menu. Please try again later.');
        setLoading(false);
        return;
      }
      setItems(data || []);
      setLoading(false);
    }
    fetchMenu();
  }, []);

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter((i) => i.category === activeCategory);

  if (loading) {
    return (
      <section id="menu" className="py-20 bg-stone-50 min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
          <p className="text-stone-500 font-medium">Loading our delicious menu...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="menu" className="py-20 bg-stone-50 min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-medium text-center px-4">{error}</p>
      </section>
    );
  }

  return (
    <section id="menu" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-amber-600 font-bold text-sm uppercase tracking-widest">Our Menu</span>
          <h2 className="text-4xl sm:text-5xl font-black text-stone-900 mt-2 mb-4">
            Fresh Dressed Chicken & Farm Eggs
          </h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            Order fresh dressed chicken and farm eggs online. Locally sourced in Benin, delivered fresh to your doorstep. All prices include cleaning and dressing.
          </p>
        </div>

        {/* Compliance notice */}
        <div className="max-w-3xl mx-auto mb-10 bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-bold mb-1">Food Information & Allergen Compliance</p>
            <p className="text-blue-700">
              Each menu item displays calorie information, dietary tags, allergen warnings, and a full ingredient list. Tap the info button on any item to view full details. If you have a food allergy, please contact us at +234 704 083 5797 before ordering.
            </p>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                activeCategory === cat
                  ? 'bg-stone-900 text-amber-400 shadow-lg scale-105'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const hasAllergens = item.allergens.length > 0 && !item.allergens.includes('none');
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-stone-100"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  )}
                  {item.is_featured && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-stone-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Popular
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur text-white text-xs font-medium px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  {item.calories !== null && (
                    <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur text-stone-700 text-xs font-bold px-2.5 py-1 rounded-full shadow">
                      {item.calories} kcal
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-lg text-stone-900 mb-1">{item.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Dietary tags */}
                  {item.dietary_tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.dietary_tags.map((tag) => {
                        const config = dietaryTagConfig[tag];
                        if (!config) return null;
                        const Icon = config.icon;
                        return (
                          <span
                            key={tag}
                            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border ${config.className}`}
                          >
                            <Icon className="w-3 h-3" />
                            {config.label}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Allergen warning (compact) */}
                  {hasAllergens && (
                    <div className="flex items-center gap-1.5 mb-3 text-xs text-orange-600">
                      <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Contains: {item.allergens.map(a => allergenLabels[a] || a).join(', ')}</span>
                    </div>
                  )}

                  {/* Expandable compliance info */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex items-center gap-1.5 text-stone-400 hover:text-amber-600 transition-colors text-xs font-medium mb-3"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Nutrition & Ingredients
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="bg-stone-50 rounded-xl p-3 mb-3 text-xs space-y-2 animate-[fadeIn_0.2s_ease-out]">
                      {item.calories !== null && (
                        <div className="flex justify-between">
                          <span className="text-stone-500">Calories</span>
                          <span className="font-bold text-stone-900">{item.calories} kcal</span>
                        </div>
                      )}
                      {item.allergens.length > 0 && (
                        <div className="flex justify-between gap-2">
                          <span className="text-stone-500 flex-shrink-0">Allergens</span>
                          <span className={`font-medium text-right ${hasAllergens ? 'text-orange-600' : 'text-green-600'}`}>
                            {item.allergens.includes('none') ? 'None' : item.allergens.map(a => allergenLabels[a] || a).join(', ')}
                          </span>
                        </div>
                      )}
                      {item.dietary_tags.length > 0 && (
                        <div className="flex justify-between gap-2">
                          <span className="text-stone-500 flex-shrink-0">Dietary</span>
                          <span className="font-medium text-stone-900 text-right capitalize">
                            {item.dietary_tags.join(', ').replace(/-/g, ' ')}
                          </span>
                        </div>
                      )}
                      {item.ingredients && (
                        <div className="pt-2 border-t border-stone-200">
                          <span className="text-stone-500 block mb-1">Ingredients</span>
                          <p className="text-stone-700 leading-relaxed">{item.ingredients}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-amber-600">
                      {formatNaira(item.price)}
                    </span>
                    <button
                      onClick={() => onAddToCart(item)}
                      className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-md hover:shadow-lg hover:scale-105"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-stone-400 text-lg py-12">
            No items in this category right now.
          </p>
        )}
      </div>
    </section>
  );
}
