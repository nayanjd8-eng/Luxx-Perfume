export type ProductSize = '8ml' | '50ml' | '100ml';

export type GenderCategory = 'Men' | 'Women' | 'Unisex' | 'All';
export type OccasionCategory = 'Everyday' | 'Evening' | 'Date Night' | 'Work' | 'Special Event';
export type MoodCategory = 'Fresh' | 'Mysterious' | 'Romantic' | 'Bold' | 'Elegant';

export interface Product {
  id: string;
  name: string;
  type: 'perfume' | 'discovery_set';
  description: string;
  notes: string[];
  prices: Record<ProductSize, number | null>;
  image: string;
  gender?: GenderCategory;
  occasion?: OccasionCategory;
  mood?: MoodCategory;
}

const PERFUME_PRICES: Record<ProductSize, number | null> = {
  '8ml': null,
  '50ml': 900,
  '100ml': 1700,
};

const perfumeData: Array<{ name: string; gender: GenderCategory; occasion: OccasionCategory; mood: MoodCategory; imageFilename: string }> = [
  { name: "Inspired By D'avid Off Cool Water", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "david-off-cool-water.jpg" },
  { name: "Inspired By White Oud", gender: "Unisex", occasion: "Evening", mood: "Mysterious", imageFilename: "white-oud.jpg" },
  { name: "Inspired By Dior Sauvage", gender: "Men", occasion: "Everyday", mood: "Bold", imageFilename: "dior-sauvage.jpg" },
  { name: "Inspired By Creed Aventus", gender: "Men", occasion: "Special Event", mood: "Elegant", imageFilename: "creed-aventus.jpg" },
  { name: "Inspired By Lattafa Khamrah Qahwa", gender: "Unisex", occasion: "Evening", mood: "Mysterious", imageFilename: "lattafa-khamrah-qahwa.jpg" },
  { name: "Inspired By Purple Oud", gender: "Unisex", occasion: "Date Night", mood: "Mysterious", imageFilename: "purple-oud.jpg" },
  { name: "Inspired By Gucci Flora Gorgeous Gardenia", gender: "Women", occasion: "Everyday", mood: "Romantic", imageFilename: "gucci-flora-gardenia.jpg" },
  { name: "Inspired By Gucci Flora Gorgeous Orchid", gender: "Women", occasion: "Date Night", mood: "Elegant", imageFilename: "gucci-flora-orchid.jpg" },
  { name: "Inspired By Tom Ford Black Orchid", gender: "Unisex", occasion: "Special Event", mood: "Mysterious", imageFilename: "tom-ford-black-orchid.jpg" },
  { name: "Inspired By Tom Ford Ombre Leather", gender: "Unisex", occasion: "Evening", mood: "Bold", imageFilename: "ombre-leather.jpg" },
  { name: "Inspired By Baccarat Rouge 540", gender: "Unisex", occasion: "Special Event", mood: "Elegant", imageFilename: "baccarat-rouge.jpg" },
  { name: "Inspired By Paco Rabanne Men Invictus", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "invictus.jpg" },
  { name: "Inspired By Victoria's Secret Bombshell", gender: "Women", occasion: "Date Night", mood: "Romantic", imageFilename: "bombshell.jpg" },
  { name: "Inspired By Good Girl Carolina Herrera", gender: "Women", occasion: "Evening", mood: "Bold", imageFilename: "good-girl.jpg" },
  { name: "Inspired By Azzaro Most Wanted", gender: "Men", occasion: "Date Night", mood: "Bold", imageFilename: "azzaro-most-wanted.jpg" },
  { name: "Inspired By Imperial Valley Gissah", gender: "Unisex", occasion: "Special Event", mood: "Elegant", imageFilename: "imperial-valley.jpg" },
  { name: "Inspired By One & Only", gender: "Women", occasion: "Date Night", mood: "Romantic", imageFilename: "one-and-only.jpg" },
  { name: "Inspired By Raees", gender: "Men", occasion: "Evening", mood: "Bold", imageFilename: "raees.jpg" },
  { name: "Inspired By Blue De Chanel", gender: "Men", occasion: "Evening", mood: "Elegant", imageFilename: "bleu-de-chanel.jpg" },
  { name: "Inspired By Stronger With U", gender: "Men", occasion: "Date Night", mood: "Romantic", imageFilename: "stronger-with-u.jpg" },
  { name: "Inspired By Diptyque Tam Dao", gender: "Unisex", occasion: "Everyday", mood: "Elegant", imageFilename: "tam-dao.jpg" },
  { name: "Inspired By Dunhill Icon Absolute", gender: "Men", occasion: "Special Event", mood: "Bold", imageFilename: "dunhill-icon.jpg" },
  { name: "Inspired By Flower Bomb", gender: "Women", occasion: "Date Night", mood: "Romantic", imageFilename: "flowerbomb.jpg" },
  { name: "Inspired By Hawas Ice", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "hawas-ice.jpg" },
  { name: "Inspired By Hawas Black", gender: "Men", occasion: "Evening", mood: "Mysterious", imageFilename: "hawas-black.jpg" },
  { name: "Inspired By Hawas Fire", gender: "Men", occasion: "Date Night", mood: "Bold", imageFilename: "hawas-fire.jpg" },
  { name: "Inspired By Rasasi Hawas Pour Homme", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "hawas.jpg" },
  { name: "Inspired By Versace Eros", gender: "Men", occasion: "Date Night", mood: "Romantic", imageFilename: "versace-eros.jpg" },
  { name: "Inspired By YSL Black Opium", gender: "Women", occasion: "Date Night", mood: "Mysterious", imageFilename: "black-opium.jpg" },
  { name: "Inspired By Fusion d'Issey", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "fusion-dissey.jpg" }
];

import img1 from './assets/images/regenerated_image_1783509914930.png';
import img2 from './assets/images/regenerated_image_1783509919242.png';
import img3 from './assets/images/regenerated_image_1783509922493.png';

const perfumeImages = [
  img3,
];

export const products: Product[] = [
  {
    id: 'discovery-5',
    name: 'Discovery Set - 5 Perfumes',
    type: 'discovery_set',
    description: 'A curated selection of 5 inspired perfumes, 8ml each. Perfect for finding your signature scent.',
    notes: ['Various'],
    prices: { '8ml': 730, '50ml': null, '100ml': null },
    image: img1,
    gender: 'All'
  },
  {
    id: 'discovery-30',
    name: 'The Complete Library - 30 Perfumes',
    type: 'discovery_set',
    description: 'Experience our entire collection. 30 inspired perfumes, 8ml each. The ultimate olfactory journey.',
    notes: ['Various'],
    prices: { '8ml': 3000, '50ml': null, '100ml': null },
    image: img2,
    gender: 'All'
  },
  ...perfumeData.map((data, index) => ({
    id: `perfume-${index + 1}`,
    name: data.name,
    type: 'perfume' as const,
    description: `A premium inspired creation capturing the essence of luxury. Hand-blended for exceptional longevity. Long lasting 10-12 hours +.`,
    notes: ['Top: Bergamot', 'Heart: Rose, Jasmine', 'Base: Amber, Musk'], // Placeholder notes
    prices: PERFUME_PRICES,
    image: perfumeImages[index] || 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800',
    gender: data.gender,
    occasion: data.occasion,
    mood: data.mood
  }))
];
