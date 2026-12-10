/* MUNIL COAT – central site data. Edit prices, contacts and colours here only. */
const MUNIL = {
  company: {
    name: "Multi-Users Nigeria Limited", brand: "MUNIL COAT", slogan: "Creativity with Passion.",
    // Registration number confirmed by the company contact for this website revision.
    rc: "1390196", staff: 50,
    whatsapp: "2348039686833", whatsappDisplay: "08039686833",
    phones: [{ tel: "+2348039686833", show: "+234 803 968 6833" }, { tel: "+2349031678363", show: "+234 903 167 8363" }],
    emails: ["munilcoat@yahoo.com", "archiabdul4rill@yahoo.com", "architect4uu@gmail.com"]
  },
  // Prices in Naira, per size (and per quality where applicable). Confirmed by company; keep exactly.
  products: [
    { id: "munil-matt", name: "MUNIL Best Coat Matt", category: "Matt", image: "images/matt.jpeg", finish: "Matt",
      qualities: ["Standard", "Premium"],
      prices: { "4 Litres": { Standard: 15000, Premium: 19000 }, "20 Litres": { Standard: 60000, Premium: 80000 } },
      description: "A smooth, non-reflective finish ideal for interior walls and ceilings. Durable and easy to maintain." },
    { id: "munil-satin", name: "MUNIL Best Coat Satin", category: "Satin", image: "images/satin.jpeg", finish: "Satin / Semi Gloss",
      qualities: ["Standard", "Premium"],
      prices: { "4 Litres": { Standard: 15000, Premium: 19000 }, "20 Litres": { Standard: 70000, Premium: 80000 } },
      description: "Semi-gloss paint with a soft sheen that is washable and durable. Suited to high-traffic interior areas." },
    { id: "munil-emulsion", name: "MUNIL Emulsion", category: "Emulsion", image: "images/emulsion.jpg", finish: "Emulsion",
      prices: { "4 Litres": 3500, "20 Litres": 12000 },
      description: "MUNIL Emulsion in 4-litre and 20-litre packs. Contact our team for recommended applications and colour availability." },
    { id: "munil-white", name: "MUNIL Brilliant White", category: "Brilliant White", image: "images/brilliant-white.jpeg", finish: "Emulsion",
      fixedColour: "Brilliant White",
      prices: { "4 Litres": 10000, "20 Litres": 30000 },
      description: "A clean, bright white finish for interior walls and ceilings, with excellent opacity and coverage." },
    { id: "munil-gravitex", name: "MUNIL Gravitex", category: "Gravitex", image: "images/GRAVITEX.webp", finish: "Textured finish",
      prices: { "20 Litres": 50000 },   // 20-litre only – do not add 4 L unless the company confirms
      description: "MUNIL Gravitex is a decorative textured coating designed to add character and visual depth to suitable wall surfaces. Available in 20-litre packs; contact our team for application guidance and availability." },
    { id: "munil-screeding", name: "MUNIL Screeding Paint", category: "Screeding Paint", image: "images/screeding.png", finish: "Screeding finish", prices: { "18 Litres": 6000 },
      description: "MUNIL Screeding Paint is supplied in an 18-litre pack at ₦6,000, providing a practical option for preparing and finishing suitable wall surfaces." }
  ],
  // Suggested colours only – subject to availability, not confirmed stock.
  colourFamilies: [
    { family: "Whites", colours: [["Brilliant White", "#ffffff"], ["Snow White", "#f7f7f5"], ["Ivory", "#f3ecd8"]] },
    { family: "Neutrals", colours: [["Cream", "#efe3c2"], ["Beige", "#d8c3a0"], ["Sand", "#c9b28a"], ["Ash", "#b3b0aa"]] },
    { family: "Greys", colours: [["Light Grey", "#d5d8dc"], ["Silver Grey", "#a8adb3"], ["Charcoal", "#4a4f55"]] },
    { family: "Greens", colours: [["Mint", "#bfe5cf"], ["Sage", "#9db39a"], ["Olive", "#6b7b3a"]] },
    { family: "Blues", colours: [["Sky Blue", "#8ec5ea"], ["Royal Blue", "#2a4fb0"], ["Navy", "#14284b"]] },
    { family: "Warm Colours", colours: [["Peach", "#f6b99b"], ["Terracotta", "#c8643c"], ["Mustard", "#d9a520"]] },
    { family: "Other Colours", colours: [["Pink", "#ef9bb4"], ["Burgundy", "#7a1f35"], ["Purple", "#6c3f93"], ["Brown", "#6e4a33"]] }
  ],
  // Addresses exactly as printed in the company profile.
  branches: [
    { city: "Kaduna", name: "Old Panteka (No. 1745)", address: "No. 1745 Mallam Madori Road, Old Panteka, Kaduna" },
    { city: "Kaduna", name: "Old Panteka (No. 1700)", address: "No. 1700 Mallam Madori Road, Old Panteka, Kaduna" },
    { city: "Kaduna", name: "Unity Plaza", address: "Shop 1 & 2 Unity Plaza, Nnamdi Azikiwe Express Way, Kaduna" },
    { city: "Kaduna", name: "Damax Plaza", address: "Shop 4, Damax Plaza, Umaru Yar’adua Way, Dan Bushiyya, Millenium City, Kaduna" },
    { city: "Kano", name: "Maria Plaza", address: "Shop 54, Upper Floor, Maria Plaza, adjacent to Sahad Store, Zoo Road, Kano" }
  ],
  leadership: [
    { name: "Arc. Abdulmajeed Muazu", role: "Group Managing Director & business pioneer",
      bio: "As Group Managing Director, Arc. Abdulmajeed Muazu guides the company’s direction across its paint, design, decoration and construction interests. The company profile highlights his professional involvement in interior and exterior decoration." },
    { name: "Mr. Jamilu Salisu", role: "Director / Partner", bio: "A director and partner contributing to the company’s leadership and business activities." },
    { name: "Mrs. Rukayyatu Muazu", role: "Director / Partner", bio: "A director and partner supporting the company’s leadership and business activities." },
    { name: "Muhammad Muazu", role: "Partner", bio: "Named in the company profile as a partner within the wider MUNIL COAT business." }
  ],
  services: [
    ["🏭", "Paint Manufacturing", "A focused range of decorative paint products, including Matt, Satin, Emulsion, Brilliant White and Gravitex, developed for customers seeking dependable finishes for their spaces."],
    ["🪑", "Furniture Making", "Furniture-making is part of the company’s wider offering, bringing practical function and considered design into residential and commercial spaces."],
    ["📐", "Architectural Services", "Architectural thinking and design visualisation help clients explore spaces, shape ideas and communicate a project’s intended character before work begins."],
    ["🏗️", "Building Construction", "The company’s stated business scope includes construction and general contracting. Discuss your project requirements with the team to establish an appropriate scope of work."],
    ["🛋️", "Interior Decoration", "Transform interior spaces with decorative features such as POP ceilings, wall cladding, wallpaper, 3D wall treatments and floor finishes represented in the company profile."],
    ["🏠", "Exterior Decoration", "Give building exteriors a considered finish through painting and decorative treatments for residential and commercial properties."],
    ["🎨", "Painting Services", "Bring colour and finish together with painting services for residential and commercial spaces. Share your surface type and project size for guidance and a quotation."],
    ["📋", "General Contracting", "Multi-Users Nigeria Limited includes general contracting among its stated business activities. Contact the company to discuss the requirements and scope of your project."]
  ],
  galleryCategories: { all: "All", prod: "Paint & Production", ext: "Exterior", arch: "Architecture & Designs", int: "Interiors", ceil: "POP Ceilings", wall: "Walls & Floors", furn: "Furniture & Kitchens", land: "Landscaping" },
  faqs: [
    ["Are the prices final?", "Prices shown are the current list prices supplied by MUNIL COAT in Nigerian Naira. Please confirm the final price, availability and delivery with our team before payment."],
    ["Can I pay online?", "No. This website does not take online payments. Your order is sent as a WhatsApp enquiry and our team confirms payment arrangements with you."],
    ["Are all colours always available?", "No. Colours shown are suggestions, subject to availability. Not every product is available in every colour. Use the custom-colour option to ask about a specific shade."],
    ["Which sizes are available?", "Matt, Satin, Emulsion and Brilliant White come in 4-litre and 20-litre packs. Gravitex is currently 20 litres only, while Screeding Paint is supplied in an 18-litre pack."],
    ["Do you supply in bulk or to distributors?", "Yes, bulk enquiries and distributor applications are welcome. Use the Request a Quote or Become a Distributor forms."],
    ["Do you offer painting and construction services?", "Yes. See Our Services, and use Request a Quote to describe your project."]
  ]
};
MUNIL.fmt = n => "₦" + Number(n).toLocaleString("en-NG");
MUNIL.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
MUNIL.mapLink = a => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(a);
MUNIL.wa = text => `https://wa.me/${MUNIL.company.whatsapp}?text=${encodeURIComponent(text)}`;
// price helper: unit price for a product/size/quality (null if not found)
MUNIL.price = (p, size, quality) => {
  const s = p.prices[size]; if (s == null) return null;
  return typeof s === "number" ? s : (s[quality] ?? null);
};
MUNIL.minPrice = p => Math.min(...Object.values(p.prices).flatMap(s => typeof s === "number" ? [s] : Object.values(s)));
