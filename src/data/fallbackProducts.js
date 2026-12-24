// Backup product data.
// BharatBazaar sells only electronics, so all backup products are
// electronics. Products normally come from DummyJSON API. If the API
// does not work, these products are used so the website does not look
// empty. I kept the same format as the API response.

function imagesFor(seed) {
  // Picsum is used for sample product images.
  return [
    `https://picsum.photos/seed/${seed}-a/700/700`,
    `https://picsum.photos/seed/${seed}-b/700/700`,
    `https://picsum.photos/seed/${seed}-c/700/700`,
  ];
}

function product(id, title, brand, category, price, discount, rating, stock, description) {
  const seed = `bharatbazaar-${id}`;
  const images = imagesFor(seed);
  return {
    id,
    title,
    brand,
    category,
    price, // USD, converted to INR in utils/format.js
    discountPercentage: discount,
    rating,
    stock,
    description,
    thumbnail: images[0],
    images,
    reviews: [
      {
        reviewerName: "Priya Sharma",
        rating: Math.min(5, Math.round(rating)),
        comment: "Product quality is good. Delivery was fast and packing was also good.",
        date: "2026-11-18T10:30:00.000Z",
      },
      {
        reviewerName: "Rahul Verma",
        rating: Math.max(3, Math.round(rating) - 1),
        comment: "Good value for money. Would recommend it to friends and family.",
        date: "2026-12-02T14:15:00.000Z",
      },
    ],
  };
}

export const fallbackProducts = [
  // Smartphones
  product(901, "Nova X5 Smartphone 128GB", "Nova", "smartphones", 499, 18, 4.6, 42,
    "A 6.7-inch display, 50MP camera and 5000mAh battery. Good for daily use, photos and videos."),
  product(902, "Nova Lite Smartphone 64GB", "Nova", "smartphones", 249, 15, 4.3, 60,
    "A simple budget phone with a big screen, clear camera and full day battery backup."),
  product(903, "PixelView 8 Smartphone 256GB", "PixelView", "smartphones", 699, 10, 4.7, 25,
    "A fast phone with a bright display, good camera and smooth performance for games and apps."),
  product(904, "Galaxy Style A55 Smartphone", "Galaxy Style", "smartphones", 379, 20, 4.4, 38,
    "A mid-range phone with 5G support, fast charging and a clear AMOLED display."),
  product(905, "Moto Power Smartphone 128GB", "Moto Power", "smartphones", 199, 12, 4.2, 75,
    "A value for money phone with a big battery and clean, simple software."),

  // Laptops
  product(906, "AeroBook Pro 14 Laptop", "AeroBook", "laptops", 1099, 12, 4.8, 18,
    "A light laptop with fast SSD storage and a clear display. Good for work and study."),
  product(907, "StudyBook 15 Laptop", "StudyBook", "laptops", 549, 18, 4.4, 30,
    "A budget laptop for classes, coding practice, online meetings and daily work."),
  product(908, "GameZone 16 Gaming Laptop", "GameZone", "laptops", 1299, 15, 4.7, 12,
    "A powerful laptop with a fast graphics card and cooling fans for gaming."),
  product(909, "SlimNote 13 Laptop", "SlimNote", "laptops", 799, 10, 4.5, 20,
    "A thin and light laptop that is easy to carry in a college or office bag."),

  // Tablets
  product(910, "TabPro 11 Tablet 128GB", "TabPro", "tablets", 399, 16, 4.6, 28,
    "An 11-inch tablet for online classes, reading, videos and light note taking."),
  product(911, "ReadTab 10 Tablet 64GB", "ReadTab", "tablets", 229, 20, 4.3, 45,
    "A simple tablet with a clear screen and long battery for study and entertainment."),
  product(912, "DrawTab Pro Tablet with Pen", "DrawTab", "tablets", 599, 14, 4.7, 16,
    "A tablet with a pen for drawing, handwritten notes and design practice."),

  // Mobile accessories
  product(913, "EchoPods Wireless Earbuds", "EchoSound", "mobile-accessories", 79, 25, 4.4, 120,
    "Wireless earbuds with good bass, clear calls and up to 30 hours total playtime."),
  product(914, "EchoSound Noise Cancelling Headphones", "EchoSound", "mobile-accessories", 149, 27, 4.7, 49,
    "Over-ear headphones with noise cancellation and up to 40 hours battery life."),
  product(915, "PulseFit Smart Watch", "PulseFit", "mobile-accessories", 199, 20, 4.5, 65,
    "A smart watch to track steps, heart rate, sleep and daily workouts."),
  product(916, "KeyForge Mechanical Keyboard", "KeyForge", "mobile-accessories", 109, 19, 4.6, 57,
    "A mechanical keyboard with soft keys and backlight. Good for coding and gaming."),
  product(917, "ClickPro Wireless Mouse", "ClickPro", "mobile-accessories", 25, 30, 4.3, 150,
    "A simple wireless mouse with smooth clicking and long battery life."),
  product(918, "VoltPack 20000mAh Power Bank", "VoltPack", "mobile-accessories", 29, 22, 4.5, 200,
    "A 20000mAh power bank with fast charging for phones and earbuds."),
];
