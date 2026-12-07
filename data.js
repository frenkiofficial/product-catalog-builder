// Built by @frenkiofficial — https://github.com/frenkiofficial

// Sample catalog for Luna Boutique, a small fashion shop.
// Prices are in US dollars. compareAt is the "was" price shown
// struck through on the card; when it is higher than price the
// card shows a discount badge.
var CATALOG_DATA = {
  shopName: "Luna Boutique",
  shopTagline: "Everyday pieces, honestly priced.",
  categories: ["Dresses", "Tops", "Bottoms", "Accessories"],
  products: [
    { id: "dress-01", name: "Floral Midi Dress", category: "Dresses", price: 68, compareAt: 89, stock: 14, rating: 4.8, sizes: ["S", "M", "L", "XL"], featured: true, description: "A breezy floral midi dress in soft rayon with a smocked waist and tie-back detail. Easy to dress up or down, and it has pockets." },
    { id: "dress-02", name: "Linen Wrap Dress", category: "Dresses", price: 74, compareAt: 95, stock: 4, rating: 4.6, sizes: ["XS", "S", "M", "L"], featured: true, description: "Breathable linen wrap dress with a true wrap waist and knee-length skirt. Cut for warm days and long lunches." },
    { id: "dress-03", name: "Satin Slip Dress", category: "Dresses", price: 59, compareAt: 59, stock: 9, rating: 4.5, sizes: ["S", "M", "L"], featured: false, description: "A clean satin slip dress with adjustable straps and a bias cut that drapes without clinging. Layer it or wear it on its own." },
    { id: "top-01", name: "Cotton Poplin Shirt", category: "Tops", price: 42, compareAt: 55, stock: 22, rating: 4.7, sizes: ["XS", "S", "M", "L", "XL"], featured: false, description: "Crisp cotton poplin shirt with a relaxed fit, drop shoulder and one chest pocket. The workhorse of the rail." },
    { id: "top-02", name: "Ribbed Knit Top", category: "Tops", price: 36, compareAt: 48, stock: 3, rating: 4.4, sizes: ["S", "M", "L"], featured: false, description: "Soft ribbed knit top with a square neckline and short sleeves. Holds its shape wash after wash." },
    { id: "top-03", name: "Puff Sleeve Blouse", category: "Tops", price: 54, compareAt: 69, stock: 11, rating: 4.9, sizes: ["XS", "S", "M", "L"], featured: true, description: "A romantic puff sleeve blouse in lightweight cotton voile with a gathered neckline. The bestseller of the season." },
    { id: "bottom-01", name: "High-Waist Wide-Leg Trousers", category: "Bottoms", price: 62, compareAt: 78, stock: 8, rating: 4.6, sizes: ["XS", "S", "M", "L", "XL"], featured: false, description: "High-waist wide-leg trousers with a clean front and side pockets. Tailored enough for the office, soft enough for the weekend." },
    { id: "bottom-02", name: "Pleated Midi Skirt", category: "Bottoms", price: 48, compareAt: 60, stock: 2, rating: 4.8, sizes: ["S", "M", "L"], featured: false, description: "A swishy pleated midi skirt with an elastic waistband and a soft A-line fall. Moves beautifully when you walk." },
    { id: "bottom-03", name: "Straight-Leg Jeans", category: "Bottoms", price: 58, compareAt: 58, stock: 16, rating: 4.3, sizes: ["XS", "S", "M", "L", "XL"], featured: false, description: "Classic straight-leg jeans in mid-wash denim with a touch of stretch. No rips, no fuss, just a good fit." },
    { id: "acc-01", name: "Leather Tote Bag", category: "Accessories", price: 89, compareAt: 120, stock: 6, rating: 4.9, sizes: ["One size"], featured: true, description: "A full-grain leather tote that fits a laptop, a book and a water bottle, with an inner zip pocket and magnetic closure." },
    { id: "acc-02", name: "Silk Scarf", category: "Accessories", price: 28, compareAt: 39, stock: 25, rating: 4.7, sizes: ["One size"], featured: false, description: "A lightweight silk scarf in a hand-drawn botanical print. Wear it as a neck scarf, hair tie or bag charm." },
    { id: "acc-03", name: "Gold Hoop Earrings", category: "Accessories", price: 22, compareAt: 32, stock: 0, rating: 4.5, sizes: ["One size"], featured: false, description: "Everyday gold hoop earrings in tarnish-resistant stainless steel. Light enough to forget you are wearing them." }
  ]
};
