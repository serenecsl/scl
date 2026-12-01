export const camps = ['Bedok Camp', 'Kranji Camp', 'Nee Soon Camp']
export const meals = ['Breakfast', 'Lunch', 'Dinner']

const dish = (id, name, description, nutrition, tags) => ({ id, name, description, nutrition, tags })

export const dishes = {
  chicken: dish('chicken', 'Hainanese Chicken Rice', 'Tender poached chicken with fragrant rice, cucumber and chilli sauce.', [520, 29, 61, 18], ['High Protein']),
  laksa: dish('laksa', 'Singapore Laksa', 'Rice noodles in a coconut broth with prawns and bean sprouts.', [560, 23, 58, 26], ['High Protein']),
  noodles: dish('noodles', 'Bee Hoon Goreng', 'Stir-fried rice vermicelli with vegetables and sambal.', [425, 12, 65, 13], ['Vegetarian']),
  porridge: dish('porridge', 'Chicken Porridge', 'Comforting rice porridge with spring onion and fried shallots.', [320, 20, 39, 8], ['High Protein', 'Lower Fat']),
  toast: dish('toast', 'Kaya Toast Set', 'Kaya toast, soft-boiled eggs and a cup of kopi.', [410, 14, 62, 12], ['Vegetarian']),
  eggs: dish('eggs', 'Egg & Chicken Sausage', 'Egg, chicken sausage and baked beans.', [480, 26, 41, 22], ['High Protein']),
  nasi: dish('nasi', 'Nasi Lemak', 'Coconut rice, fried chicken, egg, peanuts and sambal.', [610, 28, 66, 26], ['High Protein']),
  fish: dish('fish', 'Sliced Fish Bee Hoon', 'Clear fish broth with rice noodles and leafy greens.', [370, 24, 44, 10], ['High Protein', 'Lower Fat']),
  rendang: dish('rendang', 'Beef Rendang', 'Slow-cooked spiced beef with steamed rice and green beans.', [590, 31, 58, 25], ['High Protein']),
}

export const menus = {
  'Bedok Camp': [['porridge', 'toast', 'eggs'], ['chicken', 'laksa', 'noodles'], ['nasi', 'fish', 'rendang']],
  'Kranji Camp': [['toast', 'nasi', 'porridge'], ['fish', 'chicken', 'rendang'], ['noodles', 'laksa', 'nasi']],
  'Nee Soon Camp': [['eggs', 'porridge', 'toast'], ['nasi', 'noodles', 'chicken'], ['rendang', 'fish', 'laksa']],
}

export const ballot = ['chicken', 'laksa', 'noodles']
export const feedbackTags = ['Tasty', 'Good Portion', 'Variety', 'Healthier Option', 'Others']

export const sampleStats = [
  { votes: [48, 32, 20], ratings: [1, 2, 6, 19, 36], trend: [8, 13, 10, 16, 17] },
  { votes: [30, 38, 14], ratings: [0, 2, 6, 13, 25], trend: [5, 8, 7, 10, 16] },
  { votes: [37, 16, 25], ratings: [1, 1, 5, 15, 28], trend: [6, 9, 8, 12, 15] },
]
