/*
# Seed Menu Items for E-Chicken

This migration seeds the database with initial menu items for the E-Chicken restaurant.

## Items Added

### Grills (6 items):
1. Poulet DG - 5000 XAF - Whole grilled chicken DG style with special spices
2. Demi Poulet - 3500 XAF - Half grilled chicken, juicy and tender
3. Poulet Braise - 4000 XAF - Traditional braised chicken with rich sauce
4. Poulet Rosti - 4500 XAF - Roasted chicken with crispy skin
5. Brochette Poulet - 2500 XAF - Grilled chicken skewers (per piece)
6. Ailes de Poulet - 3000 XAF - Grilled chicken wings (6 pieces)

### Drinks (6 items):
1. Coca Cola - 1000 XAF - Classic Coca Cola
2. Fanta Orange - 1000 XAF - Fanta Orange
3. Sprite - 1000 XAF - Sprite
4. Fresh Juice (Orange) - 1500 XAF - Freshly squeezed orange juice
5. Fresh Juice (Pineapple) - 1500 XAF - Freshly squeezed pineapple juice
6. Mineral Water - 700 XAF - Bottled water
*/

INSERT INTO menu_items (name, description, price, category, sub_category, image_url, spice_level, prep_time, is_available, is_special, discount, tags) VALUES
-- Grills
(
  'Poulet DG',
  'Whole grilled chicken prepared DG style with special spices and herbs. Served with plantains and vegetables. A signature dish!',
  5000,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/2339721/pexels-photo-2339721.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Medium',
  '30 min',
  true,
  true,
  0,
  ARRAY['popular', 'signature', 'grilled']
),
(
  'Demi Poulet',
  'Half grilled chicken, juicy and tender. Perfect for a quick satisfying meal. Marinated with our special blend.',
  3500,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/7242164/pexels-photo-7242164.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mild',
  '20 min',
  true,
  false,
  0,
  ARRAY['half', 'chicken', 'classic']
),
(
  'Poulet Braise',
  'Traditional braised chicken with rich, flavorful tomato-based sauce. Cooked slowly for maximum flavor.',
  4000,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/5437822/pexels-photo-5437822.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Spicy',
  '25 min',
  true,
  false,
  10,
  ARRAY['braised', 'traditional', 'spicy']
),
(
  'Poulet Rosti',
  'Perfectly roasted chicken with crispy golden skin. Seasoned with herbs and served hot.',
  4500,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/6759530/pexels-photo-6759530.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Mild',
  '35 min',
  true,
  false,
  0,
  ARRAY['roasted', 'crispy', 'herbs']
),
(
  'Brochette Poulet',
  'Grilled chicken skewers marinated in spices. Price per piece. Minimum order of 2.',
  2500,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/3236832/pexels-photo-3236832.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Spicy',
  '15 min',
  true,
  true,
  0,
  ARRAY['skewers', 'grilled', 'popular']
),
(
  'Ailes de Poulet',
  'Grilled chicken wings with your choice of sauce. 6 pieces per serving. Perfect as a snack or appetizer.',
  3000,
  'Chicken',
  'GRILL',
  'https://images.pexels.com/photos/15276072/pexels-photo-15276072.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Extra Hot',
  '18 min',
  true,
  false,
  0,
  ARRAY['wings', 'spicy', 'snack']
),
-- Drinks
(
  'Coca Cola',
  'Classic Coca Cola, served ice cold. The perfect refreshment for any meal.',
  1000,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/1178095/pexels-photo-1178095.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  false,
  0,
  ARRAY['soda', 'cold', 'refreshment']
),
(
  'Fanta Orange',
  'Refreshing Fanta Orange, served ice cold. Sweet and citrusy.',
  1000,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/1743446/pexels-photo-1743446.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  false,
  0,
  ARRAY['soda', 'orange', 'cold']
),
(
  'Sprite',
  'Crisp and refreshing Sprite. Lemon-lime flavor, served cold.',
  1000,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/10000587/pexels-photo-10000587.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  false,
  0,
  ARRAY['soda', 'lemon', 'cold']
),
(
  'Fresh Juice - Orange',
  'Freshly squeezed orange juice. Made from premium oranges. Natural and healthy.',
  1500,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  true,
  0,
  ARRAY['fresh', 'healthy', 'natural']
),
(
  'Fresh Juice - Pineapple',
  'Freshly squeezed pineapple juice. Sweet and tropical. Made fresh daily.',
  1500,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/96969/pexels-photo-96969.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  false,
  0,
  ARRAY['fresh', 'tropical', 'healthy']
),
(
  'Mineral Water',
  'Pure mineral water. 50cl bottle. Stay hydrated!',
  700,
  'Drinks',
  'DRINK',
  'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=400',
  NULL,
  NULL,
  true,
  false,
  0,
  ARRAY['water', 'mineral', 'pure']
);

-- Select the inserted data to confirm
SELECT name, price, sub_category, is_special FROM menu_items ORDER BY sub_category, name;