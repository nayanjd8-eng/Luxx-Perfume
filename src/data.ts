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
  { name: "Inspired By Tom Ford Black Orchid", gender: "Unisex", occasion: "Special Event", mood: "Mysterious", imageFilename: "tom-ford-black-orchid.jpg" },
  { name: "Inspired By Gucci Flora Gorgeous Orchid", gender: "Women", occasion: "Date Night", mood: "Elegant", imageFilename: "gucci-flora-orchid.jpg" },
  { name: "Inspired By Gucci Flora Gorgeous Gardenia", gender: "Women", occasion: "Everyday", mood: "Romantic", imageFilename: "gucci-flora-gardenia.jpg" },
  { name: "Inspired By Purple Oud", gender: "Unisex", occasion: "Date Night", mood: "Mysterious", imageFilename: "purple-oud.jpg" },
  { name: "Inspired By Lattafa Khamrah Qahwa", gender: "Unisex", occasion: "Evening", mood: "Mysterious", imageFilename: "lattafa-khamrah-qahwa.jpg" },
  { name: "Inspired By Creed Aventus", gender: "Men", occasion: "Special Event", mood: "Elegant", imageFilename: "creed-aventus.jpg" },
  { name: "Inspired By Dior Sauvage", gender: "Men", occasion: "Everyday", mood: "Bold", imageFilename: "dior-sauvage.jpg" },
  { name: "Inspired By White Oud", gender: "Unisex", occasion: "Evening", mood: "Mysterious", imageFilename: "white-oud.jpg" },
  { name: "Inspired By David Off Cool Water", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "david-off-cool-water.jpg" },
  { name: "Inspired By Versace Eros", gender: "Men", occasion: "Date Night", mood: "Romantic", imageFilename: "versace-eros.jpg" },
  { name: "Inspired By Azzaro Most Wanted", gender: "Men", occasion: "Date Night", mood: "Bold", imageFilename: "azzaro-most-wanted.jpg" },
  { name: "Inspired By Carolina Her era Good Girl", gender: "Women", occasion: "Evening", mood: "Bold", imageFilename: "carolina-herrera-good-girl.jpg" },
  { name: "Inspired By Victoria's Bomb Shell", gender: "Women", occasion: "Date Night", mood: "Romantic", imageFilename: "victorias-bomb-shell.jpg" },
  { name: "Inspired By Baccarat Rouge 540", gender: "Unisex", occasion: "Special Event", mood: "Elegant", imageFilename: "baccarat-rouge.jpg" },
  { name: "Inspired By Yves Saint Laurent Y", gender: "Men", occasion: "Everyday", mood: "Fresh", imageFilename: "ysl-y.jpg" },
  { name: "Inspired By Blue de chanel", gender: "Men", occasion: "Evening", mood: "Elegant", imageFilename: "bleu-de-chanel.jpg" },
  { name: "Inspired By Le Labo Santal 33", gender: "Unisex", occasion: "Everyday", mood: "Mysterious", imageFilename: "santal-33.jpg" },
  { name: "Inspired By Jo Malone Wood Sage & Sea Salt", gender: "Unisex", occasion: "Everyday", mood: "Fresh", imageFilename: "wood-sage.jpg" },
  { name: "Inspired By Maison Margiela By the Fireplace", gender: "Unisex", occasion: "Date Night", mood: "Mysterious", imageFilename: "by-the-fireplace.jpg" },
  { name: "Inspired By Tom Ford Tobacco Vanille", gender: "Unisex", occasion: "Evening", mood: "Bold", imageFilename: "tobacco-vanille.jpg" },
  { name: "Inspired By Chanel Coco Mademoiselle", gender: "Women", occasion: "Special Event", mood: "Elegant", imageFilename: "coco-mademoiselle.jpg" },
  { name: "Inspired By YSL Black Opium", gender: "Women", occasion: "Date Night", mood: "Mysterious", imageFilename: "black-opium.jpg" },
  { name: "Inspired By Tom Ford Ombré Leather", gender: "Unisex", occasion: "Evening", mood: "Bold", imageFilename: "ombre-leather.jpg" },
  { name: "Inspired By Parfums de Marly Delina", gender: "Women", occasion: "Date Night", mood: "Romantic", imageFilename: "delina.jpg" },
  { name: "Inspired By Kilian Love, Don't Be Shy", gender: "Women", occasion: "Special Event", mood: "Romantic", imageFilename: "love-dont-be-shy.jpg" },
  { name: "Inspired By Acqua di Giò Profumo", gender: "Men", occasion: "Evening", mood: "Fresh", imageFilename: "acqua-di-gio.jpg" },
  { name: "Inspired By Dior J'adore", gender: "Women", occasion: "Everyday", mood: "Elegant", imageFilename: "jadore.jpg" },
  { name: "Inspired By Prada L'Homme", gender: "Men", occasion: "Work", mood: "Elegant", imageFilename: "prada-lhomme.jpg" },
  { name: "Inspired By Tom Ford Lost Cherry", gender: "Unisex", occasion: "Date Night", mood: "Bold", imageFilename: "lost-cherry.jpg" },
  { name: "Inspired By Maison Francis Kurkdjian Grand Soir", gender: "Unisex", occasion: "Special Event", mood: "Mysterious", imageFilename: "grand-soir.jpg" }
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
