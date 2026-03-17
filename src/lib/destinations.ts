export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  image: string;
  tagline: string;
  description: string;
  longDescription: string;
  highlights: string[];
  bestTime: string;
  avgStay: string;
  currency: string;
  language: string;
  timezone: string;
  budgetLevel: "budget" | "moderate" | "luxury";
  mustSee: string[];
  foodHighlights: string[];
  tags: string[];
}

export const destinations: Record<string, Destination> = {
  bali: {
    id: "bali", name: "Bali", country: "Indonesia", continent: "Asia",
    image: "/bali_resort_lush.png", tagline: "Island of the Gods",
    description: "A tropical paradise of lush rice terraces, ancient temples, and world-class surf breaks.",
    longDescription: "Bali is Indonesia's most celebrated island, an extraordinary blend of dramatic landscapes and ancient culture. Verdant rice terraces cascade down volcanic hillsides, sacred temples perch on clifftops above crashing waves, and luxury resorts nestle in jungle retreats. The island pulses with a deeply spiritual energy — every corner holds an offering, a ceremony, or a moment of breathtaking beauty. From the surf breaks of Uluwatu to the artist's enclave of Ubud and the pristine beaches of Seminyak, Bali rewards every type of traveller.",
    highlights: ["UNESCO-listed Tegallalang Rice Terraces", "Sacred Monkey Forest Sanctuary in Ubud", "Oceanfront Uluwatu Temple at sunset", "World-class surf at Kuta and Canggu", "Traditional Kecak fire dance performances"],
    bestTime: "April – October (dry season)", avgStay: "7 – 14 days",
    currency: "Indonesian Rupiah (IDR)", language: "Bahasa Indonesia", timezone: "GMT+8", budgetLevel: "moderate",
    mustSee: ["Ubud Monkey Forest", "Tegallalang Terraces", "Uluwatu Temple", "Tanah Lot"],
    foodHighlights: ["Nasi Goreng", "Satay", "Babi Guling", "Jamu herbal drinks"],
    tags: ["beach", "culture", "surf", "temples", "wellness"],
  },
  santorini: {
    id: "santorini", name: "Santorini", country: "Greece", continent: "Europe",
    image: "/santorini_view_blue_sea.png", tagline: "Where the Aegean Meets the Sky",
    description: "A volcanic island of whitewashed villages, blue-domed churches, and unforgettable sunsets.",
    longDescription: "Formed by one of history's largest volcanic eruptions, Santorini is a crescent-shaped masterpiece perched on the rim of a collapsed caldera. The island's iconic whitewashed Cycladic architecture — blue-domed churches cascading down sheer cliffs into the cobalt Aegean — has made it the most photographed destination in the Mediterranean. Oia's legendary sunsets paint the sky in shades of amber and rose, while the island's volcanic beaches range from deep red to black. World-class wineries, ancient Minoan ruins at Akrotiri, and extraordinary seafood restaurants complete this dream destination.",
    highlights: ["Iconic sunset views from Oia village", "Caldera boat tours to volcanic hot springs", "Ancient Minoan ruins at Akrotiri", "Unique black and red volcanic beaches", "Award-winning Assyrtiko wines"],
    bestTime: "May – October", avgStay: "5 – 7 days",
    currency: "Euro (EUR)", language: "Greek", timezone: "GMT+3", budgetLevel: "luxury",
    mustSee: ["Oia Sunset", "Akrotiri Ruins", "Red Beach", "Fira Town"],
    foodHighlights: ["Fresh seafood", "Fava dip", "Tomatokeftedes", "Local Assyrtiko wine"],
    tags: ["romance", "views", "islands", "wine", "history"],
  },
  kyoto: {
    id: "kyoto", name: "Kyoto", country: "Japan", continent: "Asia",
    image: "/kyoto_temple_autumn.png", tagline: "Japan's Timeless Imperial City",
    description: "Ancient temples, golden pavilions, and geisha districts preserved across seventeen centuries.",
    longDescription: "Kyoto served as Japan's imperial capital for over a thousand years, and its extraordinary wealth of cultural heritage reflects that legacy. The city cradles more than 1,600 Buddhist temples and 400 Shinto shrines, including 17 UNESCO World Heritage Sites. Ancient geisha districts like Gion come alive at dusk with the soft patter of wooden geta sandals; thousands of vermillion torii gates march through forested hillsides at Fushimi Inari; the golden Kinkaku-ji pavilion shimmers across its reflecting pond. Kyoto is Japan's soul city — a place where the past remains vividly, beautifully alive.",
    highlights: ["Golden Kinkaku-ji Temple (Golden Pavilion)", "15,000 torii gates at Fushimi Inari Shrine", "Traditional geisha district of Gion", "Arashiyama Bamboo Grove at dawn", "Spring cherry blossoms along the Philosopher's Path"],
    bestTime: "March – May (cherry blossoms), Oct – Nov (autumn foliage)", avgStay: "4 – 7 days",
    currency: "Japanese Yen (JPY)", language: "Japanese", timezone: "GMT+9", budgetLevel: "moderate",
    mustSee: ["Fushimi Inari", "Kinkaku-ji", "Arashiyama", "Gion District"],
    foodHighlights: ["Kaiseki multi-course dining", "Matcha desserts", "Tofu cuisine", "Ramen"],
    tags: ["culture", "temples", "history", "cherry-blossoms", "nature"],
  },
  "cape-town": {
    id: "cape-town", name: "Cape Town", country: "South Africa", continent: "Africa",
    image: "/cape_town_mountain_ocean.png", tagline: "Where the Mountain Meets the Ocean",
    description: "A world-class city of dramatic scenery, diverse culture, and world-renowned wines.",
    longDescription: "Framed by the flat summit of Table Mountain on one side and two great oceans on the other, Cape Town is one of the world's most spectacularly situated cities. The Mother City blends African, European, and Cape Malay influences into a vibrant culture expressed through its food, architecture, and art. Boulders Beach shelters an accessible African penguin colony; the Cape Winelands produce some of the world's finest wines just an hour from the city; and the Cape of Good Hope marks one of Earth's most dramatic confluences of land and sea.",
    highlights: ["Table Mountain cable car with 360° panoramic views", "African penguin colony at Boulders Beach", "Cape of Good Hope Nature Reserve", "Cape Winelands day trip (Stellenbosch, Franschhoek)", "Colourful Bo-Kaap neighbourhood"],
    bestTime: "October – April (summer)", avgStay: "5 – 10 days",
    currency: "South African Rand (ZAR)", language: "English, Afrikaans, Xhosa", timezone: "GMT+2", budgetLevel: "moderate",
    mustSee: ["Table Mountain", "Cape of Good Hope", "Boulders Beach", "Robben Island"],
    foodHighlights: ["Braai (BBQ)", "Biltong", "Bobotie", "Cape Malay curry", "Local wines"],
    tags: ["nature", "wine", "adventure", "culture", "wildlife"],
  },
  maldives: {
    id: "maldives", name: "Maldives", country: "Maldives", continent: "Asia",
    image: "/maldives_overwater_villa_luxury.png", tagline: "The Last Paradise on Earth",
    description: "Overwater bungalows, crystal lagoons, and some of the world's finest coral reefs.",
    longDescription: "The Maldives is a scattering of 1,192 coral islands arranged in 26 atolls across the Indian Ocean, sitting so low that the highest point in the entire country is just 2.4 metres above sea level. This near-mythical destination is defined by extraordinary natural beauty: lagoons of impossible turquoise, house reefs teeming with manta rays and whale sharks, and the silence of an ocean horizon stretching uninterrupted to the curve of the Earth. Overwater villas perched on stilts above the lagoon have made the Maldives the world's premier luxury escape.",
    highlights: ["Overwater villas with glass-floor panels above the lagoon", "World-class snorkelling and diving with manta rays", "Bioluminescent plankton beaches", "Sunset dolphin cruises", "Private sandbank picnics and seaplane transfers"],
    bestTime: "November – April (dry season)", avgStay: "7 – 10 days",
    currency: "Maldivian Rufiyaa (MVR) – USD widely accepted", language: "Dhivehi, English", timezone: "GMT+5", budgetLevel: "luxury",
    mustSee: ["House reefs", "Manta point dives", "Male capital island", "Subsix underwater restaurant"],
    foodHighlights: ["Fresh tuna sashimi", "Mas huni breakfast", "Lobster and seafood", "Tropical fruit"],
    tags: ["luxury", "beach", "diving", "honeymoon", "ocean"],
  },
  paris: {
    id: "paris", name: "Paris", country: "France", continent: "Europe",
    image: "/paris_eiffel_night.png", tagline: "The City of Light",
    description: "Unrivalled art, haute cuisine, classic architecture, and the most iconic tower on Earth.",
    longDescription: "Paris has been the world's cultural capital for centuries, and it wears that title with effortless elegance. Strolling the banks of the Seine past Notre-Dame; ascending the wrought-iron lattice of the Eiffel Tower as the city fans out below; sitting in a marble-tiled Montmartre café with an espresso and a croissant — these are moments that have launched a thousand love affairs with travel. The Louvre holds over 380,000 works of art, the fashion houses of the Marais set global trends, and the meals in neighbourhood bistros rank among the world's finest.",
    highlights: ["Eiffel Tower at dusk and illuminated after dark", "Louvre Museum — home to the Mona Lisa", "Notre-Dame Cathedral (under restoration)", "Palace of Versailles and its formal gardens", "World-class cuisine and patisseries"],
    bestTime: "April – June, September – October", avgStay: "4 – 7 days",
    currency: "Euro (EUR)", language: "French", timezone: "GMT+1", budgetLevel: "luxury",
    mustSee: ["Eiffel Tower", "Louvre", "Montmartre", "Versailles", "Centre Pompidou"],
    foodHighlights: ["Croissants & pastries", "French onion soup", "Steak frites", "Cheese platters", "Macarons"],
    tags: ["romance", "art", "food", "fashion", "history"],
  },
  dubai: {
    id: "dubai", name: "Dubai", country: "United Arab Emirates", continent: "Asia",
    image: "/dubai_skyline_golden.png", tagline: "Where Ambition Meets the Desert",
    description: "A city of record-breaking architecture, tax-free luxury shopping, and desert adventures.",
    longDescription: "Dubai has transformed itself in a single generation from a small pearl-fishing village into one of the world's most visionary cities. The skyline is a testament to human ambition — the Burj Khalifa pierces the clouds at 828 metres; the Palm Jumeirah is a man-made island visible from space; and the Museum of the Future is described as 'the most beautiful building on Earth.' Yet beneath the spectacle, Dubai retains its desert soul — traditional souks still trade in gold and spices, and just beyond the city limits, red dunes stretch to the horizon.",
    highlights: ["Burj Khalifa observation deck (world's tallest building)", "Desert safari with dune bashing and Bedouin dinner", "Dubai Mall and indoor ski slope", "Traditional Gold and Spice Souks in Deira", "Luxury beach clubs and marina nightlife"],
    bestTime: "November – March (cooler season)", avgStay: "4 – 6 days",
    currency: "UAE Dirham (AED)", language: "Arabic, English", timezone: "GMT+4", budgetLevel: "luxury",
    mustSee: ["Burj Khalifa", "Palm Jumeirah", "Dubai Frame", "Gold Souk", "Desert Safari"],
    foodHighlights: ["Shawarma", "Al Harees", "Camel milk chocolate", "Emirati Machboos", "International fine dining"],
    tags: ["luxury", "shopping", "architecture", "desert", "adventure"],
  },
  "new-york": {
    id: "new-york", name: "New York City", country: "United States", continent: "Americas",
    image: "/new_york_skyline.png", tagline: "The City That Never Sleeps",
    description: "The world's most electrifying metropolis — culture, cuisine, and energy without equal.",
    longDescription: "New York City is many cities at once: the soaring skyscrapers of Midtown; the brownstones and jazz clubs of Harlem; the art galleries and street food of Brooklyn; the quiet literary walk through Central Park. The city moves at a pace all its own — a 24-hour assault of stimulus and possibility where ambition is the common currency. The Metropolitan Museum of Art holds one of the world's greatest collections; Broadway stages the finest theatre on Earth; and the food scene encompasses every cuisine from every country.",
    highlights: ["Statue of Liberty and Ellis Island ferry", "Central Park — 843 acres in the heart of Manhattan", "Top of the Rock or Empire State Building views", "Brooklyn Bridge walk at sunset", "Broadway theatre and Times Square"],
    bestTime: "April – June, September – November", avgStay: "5 – 7 days",
    currency: "US Dollar (USD)", language: "English", timezone: "GMT-5", budgetLevel: "moderate",
    mustSee: ["Statue of Liberty", "Central Park", "MoMA", "Brooklyn Bridge", "High Line"],
    foodHighlights: ["NY-style pizza", "Bagels with lox", "Deli pastrami sandwich", "Cheesecake", "Diverse ethnic cuisines"],
    tags: ["urban", "art", "food", "theatre", "iconic"],
  },
  barcelona: {
    id: "barcelona", name: "Barcelona", country: "Spain", continent: "Europe",
    image: "/barcelona_sagrada_familia.png", tagline: "Gaudí's City by the Sea",
    description: "Modernist architecture, Mediterranean beaches, and a nightlife scene that defines Europe.",
    longDescription: "Barcelona is a city of extraordinary contrasts that somehow manages to be harmonious. Gaudí's fantastical architecture — the still-unfinished Sagrada Família, the Park Güell, Casa Batlló — makes walking the streets feel like moving through a dreamscape. The Barceloneta beach stretches along the sparkling Mediterranean; the Gothic Quarter preserves a medieval labyrinth of narrow lanes; and Las Ramblas is one of the world's great urban promenades. As afternoon surrenders to evening, the city's legendary food scene — pintxos bars, vermouth hour, avant-garde restaurants — comes fully alive.",
    highlights: ["Sagrada Família — Gaudí's unfinished masterpiece", "Park Güell colourful mosaic gardens", "Gothic Quarter medieval streets", "Barceloneta beach and waterfront", "Camp Nou — FC Barcelona stadium tour"],
    bestTime: "May – June, September – October", avgStay: "4 – 6 days",
    currency: "Euro (EUR)", language: "Spanish, Catalan", timezone: "GMT+1", budgetLevel: "moderate",
    mustSee: ["Sagrada Família", "Park Güell", "La Boqueria", "Gothic Quarter", "Montjuïc"],
    foodHighlights: ["Tapas and pintxos", "Pan con tomate", "Paella", "Jamón Ibérico", "Cava"],
    tags: ["architecture", "beach", "food", "art", "nightlife"],
  },
  sydney: {
    id: "sydney", name: "Sydney", country: "Australia", continent: "Oceania",
    image: "/sydney_opera_harbour.png", tagline: "Harbour City of the World",
    description: "A harbour of extraordinary beauty, iconic architecture, and outdoor-obsessed culture.",
    longDescription: "Sydney wraps itself around one of the world's most beautiful natural harbours with the confidence of a city that knows exactly how spectacular it is. The Sydney Opera House — with its billowing white shells — is the world's most photographed building; the Harbour Bridge is one of the world's great engineering achievements; and Bondi Beach is an icon of the Australian cultural identity. Beyond the postcard images, Sydney rewards exploration: the Blue Mountains rise just 90 minutes west; the Northern Beaches offer a more laid-back coastal life; and the city's food scene is genuinely world-class.",
    highlights: ["Sydney Opera House guided tours", "Harbour Bridge climb at sunrise", "Bondi Beach to Coogee coastal walk", "Blue Mountains National Park day trip", "The Rocks historic waterfront precinct"],
    bestTime: "September – November, March – May", avgStay: "5 – 10 days",
    currency: "Australian Dollar (AUD)", language: "English", timezone: "GMT+10", budgetLevel: "moderate",
    mustSee: ["Opera House", "Harbour Bridge", "Bondi Beach", "Blue Mountains", "Taronga Zoo"],
    foodHighlights: ["Flat white coffee", "Tim Tams", "Pavlova", "Barramundi", "Fresh seafood"],
    tags: ["harbour", "beaches", "wildlife", "outdoor", "culture"],
  },
  // ── New Destinations ─────────────────────────────────────────────────────────
  tokyo: {
    id: "tokyo", name: "Tokyo", country: "Japan", continent: "Asia",
    image: "/tokyo_mount_fuji.png", tagline: "The Future, Flawlessly Delivered",
    description: "The world's most efficient, innovative, and deliciously overwhelming metropolis.",
    longDescription: "Tokyo is a city that seems to exist slightly ahead of the rest of the world — impossibly organised, endlessly inventive, and yet profoundly rooted in centuries of tradition. Neon-lit Shibuya and Shinjuku buzz through the night while serene temples and moss-covered gardens offer quiet retreat at dawn. The city holds more Michelin-starred restaurants than any other on Earth; its teamLab borderless installations redefine what art can be; and its train system carries 40 million passengers daily with a rare perfection. Tokyo is the future — and it's immaculate.",
    highlights: ["Shibuya Scramble Crossing — world's busiest intersection", "teamLab Planets digital art museum", "Senso-ji Temple in Asakusa at dawn", "Tsukiji Outer Market and sushi breakfast", "Mount Fuji day trip (Fuji Five Lakes)"],
    bestTime: "March – May (cherry blossoms), Sept – Nov (autumn colours)", avgStay: "7 – 10 days",
    currency: "Japanese Yen (JPY)", language: "Japanese", timezone: "GMT+9", budgetLevel: "moderate",
    mustSee: ["Shibuya Crossing", "Senso-ji Temple", "Akihabara", "Harajuku", "teamLab"],
    foodHighlights: ["World's best sushi omakase", "Ramen in Shinjuku", "Wagyu beef", "Tempura", "Mochi ice cream"],
    tags: ["urban", "food", "technology", "culture", "futuristic"],
  },
  rome: {
    id: "rome", name: "Rome", country: "Italy", continent: "Europe",
    image: "/rome_colosseum.png", tagline: "The Eternal City",
    description: "Three thousand years of art, empire, and passione in the most romantic capital on Earth.",
    longDescription: "Rome defies superlatives. The Colosseum, completed in AD 80, still dominates its surroundings with imperial authority; the Sistine Chapel ceiling depicts the hand of God with breathless intimacy; and the Trevi Fountain receives 3,000 coins tossed by wishful visitors every day. Yet the genius of Rome is not merely its monuments — it is the way those monuments are woven into the ordinary fabric of daily life. A coffee bar stands beside a 2,000-year-old arch; laundry hangs between medieval windows; and the best cacio e pepe you will ever eat is served in a restaurant your hotel recommended.",
    highlights: ["Colosseum and Roman Forum — the heart of ancient Rome", "Vatican Museums and Sistine Chapel", "Trevi Fountain and the Spanish Steps", "Pantheon — the best-preserved Roman building", "Trastevere neighbourhood at night"],
    bestTime: "April – June, September – October", avgStay: "4 – 6 days",
    currency: "Euro (EUR)", language: "Italian", timezone: "GMT+1", budgetLevel: "moderate",
    mustSee: ["Colosseum", "Vatican", "Trevi Fountain", "Pantheon", "Borghese Gallery"],
    foodHighlights: ["Cacio e pepe pasta", "Supplì rice balls", "Gelato", "Carbonara", "Aperol Spritz"],
    tags: ["history", "art", "food", "romance", "architecture"],
  },
  phuket: {
    id: "phuket", name: "Phuket", country: "Thailand", continent: "Asia",
    image: "/phuket_phi_phi.png", tagline: "Pearl of the Andaman",
    description: "Emerald bays, limestone karsts, and the most celebrated beach destination in Southeast Asia.",
    longDescription: "Phuket is Thailand's largest island and its most internationally renowned beach destination, and for good reason. The surrounding Andaman Sea contains some of the world's most dramatic scenery: towering limestone karsts rise vertically from turquoise water at Phang Nga Bay; the Phi Phi Islands shimmer with almost surreal clarity; and Phuket's own beaches — Patong, Kata, Karon, and the quieter north — offer everything from party central to complete seclusion. Beyond the beaches, the island's Old Town reveals a charming Sino-Portuguese architectural heritage, and the surrounding ocean offers endless diving adventures.",
    highlights: ["Phi Phi Islands day trip by speedboat", "Phang Nga Bay sea kayaking (James Bond Island)", "Phuket Old Town Sino-Portuguese architecture", "Similan Islands diving (Oct-May only)", "Big Buddha viewpoint across the island"],
    bestTime: "November – April (dry season)", avgStay: "5 – 10 days",
    currency: "Thai Baht (THB)", language: "Thai", timezone: "GMT+7", budgetLevel: "budget",
    mustSee: ["Phi Phi Islands", "Phang Nga Bay", "Old Town", "Big Buddha", "Similan Islands"],
    foodHighlights: ["Pad Thai", "Massaman curry", "Tom Yum Goong", "Mango sticky rice", "Fresh seafood BBQ"],
    tags: ["beach", "islands", "diving", "nightlife", "budget"],
  },
  prague: {
    id: "prague", name: "Prague", country: "Czech Republic", continent: "Europe",
    image: "/prague_old_town.png", tagline: "The City of a Hundred Spires",
    description: "Europe's most perfectly preserved medieval city — fairy-tale architecture and world-class beer.",
    longDescription: "Prague is Europe's great time-capsule city — so remarkably intact that wandering its Gothic and Baroque streets feels less like tourism and more like time travel. The Old Town Square's Astronomical Clock has been tracking the hours since 1410; Prague Castle complex, the largest ancient castle in the world by area, crowns the left bank of the Vltava; and Charles Bridge, lined with 30 Baroque statues, connects the city's two historic halves. The Czech Republic is the world's largest per-capita beer consumer, and Prague's pub culture — affordable, convivial, and rooted in centuries of craft brewing — is an attraction in its own right.",
    highlights: ["Prague Astronomical Clock in Old Town Square", "Prague Castle and St. Vitus Cathedral", "Charles Bridge at sunrise (before the crowds)", "Josefov — Europe's best-preserved Jewish quarter", "Traditional Czech pilsner in old-school pubs"],
    bestTime: "April – June, September – October", avgStay: "3 – 5 days",
    currency: "Czech Koruna (CZK)", language: "Czech", timezone: "GMT+1", budgetLevel: "budget",
    mustSee: ["Old Town Square", "Prague Castle", "Charles Bridge", "Josefov", "Vinohrady neighbourhood"],
    foodHighlights: ["Svíčková beef with cream sauce", "Trdelník pastry", "Czech pilsner beer", "Pork knuckle", "Svíčková"],
    tags: ["history", "architecture", "beer", "culture", "budget"],
  },
  istanbul: {
    id: "istanbul", name: "Istanbul", country: "Turkey", continent: "Europe/Asia",
    image: "/istanbul_mosque.png", tagline: "Where Two Continents Embrace",
    description: "The only city on two continents — where Byzantine mosaics meet Ottoman grandeur and a coffee-shop on every corner.",
    longDescription: "Istanbul is one of the world's great cities — not merely a city of monuments, though its monuments are extraordinary, but a living, breathing, endlessly complex metropolis of 16 million spread across two continents. The Blue Mosque and the Hagia Sophia face each other across a square that has been the spiritual centre of successive empires for 1,600 years. The Grand Bazaar, the world's oldest covered market, sells everything from carpets to spices to gold. And the Bosphorus, that narrow strait that divides Europe from Asia, can be crossed in six minutes by ferry — one of the world's great short journeys.",
    highlights: ["Hagia Sophia — 1,500 years of religious history", "Blue Mosque (Sultan Ahmed Mosque)", "Topkapı Palace — treasury of the Ottoman Empire", "Grand Bazaar — the world's oldest covered market", "Bosphorus strait cruise at sunset"],
    bestTime: "April – May, September – November", avgStay: "4 – 6 days",
    currency: "Turkish Lira (TRY)", language: "Turkish", timezone: "GMT+3", budgetLevel: "moderate",
    mustSee: ["Hagia Sophia", "Blue Mosque", "Grand Bazaar", "Topkapı Palace", "Bosphorus"],
    foodHighlights: ["Kebab and köfte", "Baklava", "Turkish tea (çay)", "Mezze platters", "Simit bread rings"],
    tags: ["history", "culture", "food", "architecture", "crossroads"],
  },
  marrakech: {
    id: "marrakech", name: "Marrakech", country: "Morocco", continent: "Africa",
    image: "/marrakech_medina.png", tagline: "A Feast for Every Sense",
    description: "A labyrinthine medina of souks, palaces, and riads — the most intoxicating city in Africa.",
    longDescription: "Marrakech assaults all five senses simultaneously and unapologetically. The medina — a UNESCO World Heritage Site — is a medieval maze of 9,000 streets where spice merchants, leather tanners, water sellers, and snake charmers share ancient alleyways unchanged for centuries. Djemaa el-Fna square transforms from a market by day into one of the world's great open-air theatre performances after dark, with acrobats, storytellers, and food stalls sending smoke and music into the night sky. Escape into the cool, geometric perfection of a riad courtyard, or day-trip to the Atlas Mountains or the Sahara.",
    highlights: ["Djemaa el-Fna square — UNESCO-listed cultural spectacle", "Souks of the medina — spices, leather, and textiles", "Bahia Palace and Saadian Tombs", "Majorelle Garden and Yves Saint Laurent Museum", "Atlas Mountains and Sahara Desert day trips"],
    bestTime: "March – May, September – November", avgStay: "4 – 6 days",
    currency: "Moroccan Dirham (MAD)", language: "Arabic, Darija, French", timezone: "GMT+1", budgetLevel: "budget",
    mustSee: ["Djemaa el-Fna", "Bahia Palace", "Majorelle Garden", "Medina souks", "Saadian Tombs"],
    foodHighlights: ["Lamb tagine", "Couscous", "Pastilla pigeon pie", "Mint tea ceremony", "Harira soup"],
    tags: ["culture", "markets", "architecture", "desert", "sensory"],
  },
  rio: {
    id: "rio", name: "Rio de Janeiro", country: "Brazil", continent: "Americas",
    image: "/rio_christ_redeemer.png", tagline: "The Marvellous City",
    description: "Carnival, Christ the Redeemer, and the world's most spectacular urban setting.",
    longDescription: "Rio de Janeiro is set in one of the most dramatic natural amphitheatres on Earth — granite mountains plunge directly into the sea, carving out acclaimed beaches at Copacabana and Ipanema, while the iconic Christ the Redeemer statue watches over everything from his Corcovado perch with outstretched arms. The city lives with an intensity and a joy — the Carioca way of life — that few cities can match. Samba rhythms drift from open windows at night; impromptu football games break out on the beach at noon; and the pre-Lenten Carnival transforms the city into the biggest, most colourful party on the planet.",
    highlights: ["Christ the Redeemer statue on Corcovado mountain", "Sugarloaf Mountain cable car with panoramic views", "Copacabana and Ipanema beach walking", "Favela community tourism (Santa Marta, Vidigal)", "Samba school rehearsals and Carnival experience"],
    bestTime: "December – March (Carnival season), May – September (dry season)", avgStay: "5 – 8 days",
    currency: "Brazilian Real (BRL)", language: "Portuguese", timezone: "GMT-3", budgetLevel: "moderate",
    mustSee: ["Christ the Redeemer", "Sugarloaf Mountain", "Copacabana", "Ipanema", "Lapa Arches"],
    foodHighlights: ["Churrasco BBQ", "Feijoada black bean stew", "Açaí bowls", "Caipirinhas", "Pão de queijo"],
    tags: ["carnival", "beaches", "views", "nightlife", "nature"],
  },
  amsterdam: {
    id: "amsterdam", name: "Amsterdam", country: "Netherlands", continent: "Europe",
    image: "/amsterdam_canals.png", tagline: "Venice of the North",
    description: "A city of canals, bicycles, and world-class museums — liberal, laid-back, and utterly charming.",
    longDescription: "Amsterdam is a city that rewards the aimless wanderer. Its 165 canals, crossed by 1,500 bridges and lined by 17th-century merchant townhouses, create a UNESCO-protected cityscape of perfect intimacy — narrow, tall buildings leaning slightly towards the water, their stepped gables reflected in the quiet canals below. The Anne Frank House provides one of history's most affecting encounters; the Rijksmuseum holds Rembrandt and Vermeer masterpieces; and the Van Gogh Museum traces the entire arc of his blazing, tragic genius. In between the culture, Amsterdam's café culture — bruin kroegen, or brown cafés — pours some of the world's finest Heineken and jenever gin.",
    highlights: ["Anne Frank House — profoundly moving historical site", "Rijksmuseum — Rembrandt's Night Watch", "Van Gogh Museum — the world's largest collection", "Canal cruise through the UNESCO-listed canal ring", "Vondelpark and the Jordaan neighbourhood"],
    bestTime: "April – May (tulips), June – August (warmest)", avgStay: "3 – 5 days",
    currency: "Euro (EUR)", language: "Dutch, English widely spoken", timezone: "GMT+1", budgetLevel: "moderate",
    mustSee: ["Anne Frank House", "Rijksmuseum", "Van Gogh Museum", "Canal Ring", "Keukenhof Gardens"],
    foodHighlights: ["Dutch stroopwafels", "Raw herring (haringbroodje)", "Bitterballen", "Dutch cheese", "Poffertjes"],
    tags: ["canals", "art", "history", "cycling", "liberal"],
  },
  "amalfi-coast": {
    id: "amalfi-coast", name: "Amalfi Coast", country: "Italy", continent: "Europe",
    image: "/amalfi_coast_italy.png", tagline: "The Jewel of the Tyrrhenian",
    description: "Dramatic cliffs, colorful hillside villages, and the turquoise waters of the Mediterranean.",
    longDescription: "The Amalfi Coast is a 50-kilometer stretch of coastline along the southern edge of Italy's Sorrentine Peninsula. It's a popular holiday destination, with sheer cliffs and a rugged shoreline dotted with small beaches and pastel-colored fishing villages. The coastal road between the port city of Salerno and clifftop Sorrento winds past grand villas, terraced vineyards and cliffside lemon groves.",
    highlights: ["Scenic drive along the SS163 coastal road", "Visit Positano's vertical village", "Explore the historic Amalfi Cathedral", "Ravello's mountaintop gardens", "Boat trip to the Emerald Grotto"],
    bestTime: "May – September", avgStay: "5 – 7 days",
    currency: "Euro (EUR)", language: "Italian", timezone: "GMT+1", budgetLevel: "luxury",
    mustSee: ["Positano", "Amalfi Town", "Ravello", "Fiordo di Furore"],
    foodHighlights: ["Limoncello", "Scialatielli ai frutti di mare", "Delizia al Limone", "Fresh buffalo mozzarella"],
    tags: ["coastal", "luxury", "romantic", "food"],
  },
  "swiss-alps": {
    id: "swiss-alps", name: "Swiss Alps", country: "Switzerland", continent: "Europe",
    image: "/swiss_alps_snow.png", tagline: "The Peak of Adventure",
    description: "Snow-capped peaks, crystal-clear lakes, and world-class ski resorts in the heart of Europe.",
    longDescription: "The Swiss Alps are a majestic mountain range that covers roughly 60% of Switzerland's territory. Known for its world-class skiing, hiking, and mountaineering, the region offers some of the most breathtaking scenery on Earth. From the iconic Matterhorn to the vast Jungfraujoch, the Swiss Alps are a year-round destination for nature lovers and luxury seekers alike.",
    highlights: ["Skiing in Zermatt or St. Moritz", "Jungfraujoch – Top of Europe", "Glacier Express scenic train ride", "Hiking in the Lauterbrunnen Valley", "Interlaken lake activities"],
    bestTime: "December – March (skiing), June – September (hiking)", avgStay: "4 – 8 days",
    currency: "Swiss Franc (CHF)", language: "German, French, Italian, Romansh", timezone: "GMT+1", budgetLevel: "luxury",
    mustSee: ["Matterhorn", "Jungfraujoch", "Lucerne", "Interlaken"],
    foodHighlights: ["Cheese Fondue", "Raclette", "Rösti", "Swiss Chocolate"],
    tags: ["mountains", "skiing", "nature", "luxury"],
  },
  "bora-bora": {
    id: "bora-bora", name: "Bora Bora", country: "French Polynesia", continent: "Oceania",
    image: "/bora_bora_paradise.png", tagline: "The World's Most Beautiful Lagoon",
    description: "Luxurious overwater bungalows, turquoise lagoons, and the dramatic peak of Mount Otemanu.",
    longDescription: "Bora Bora is a small South Pacific island northwest of Tahiti in French Polynesia. Surrounded by sand-fringed motus (islets) and a turquoise lagoon protected by a coral reef, it’s known for its scuba diving. It's also a popular luxury resort destination where some guest bungalows are perched over the water on stilts.",
    highlights: ["Stay in an overwater bungalow", "Shark and ray snorkeling safaris", "Private beach picnics on a motu", "4x4 Jeep island safaris", "Sunset sailing on the lagoon"],
    bestTime: "May – October (dry season)", avgStay: "5 – 10 days",
    currency: "CFP Franc (XPF)", language: "French, Tahitian", timezone: "GMT-10", budgetLevel: "luxury",
    mustSee: ["Mount Otemanu", "Matira Beach", "Coral Gardens", "Vaitape"],
    foodHighlights: ["Poisson Cru", "Mahi Mahi in vanilla sauce", "Tropical fruits", "Fresh coconut water"],
    tags: ["beach", "islands", "luxury", "honeymoon"],
  },
};

// ─── Utility: find destination by name/query ──────────────────────────────────
export function findDestination(query: string): Destination | null {
  if (!query) return null;
  const lower = query.toLowerCase().trim();

  // Exact key match
  if (destinations[lower]) return destinations[lower];

  // Partial name / country / id match
  for (const dest of Object.values(destinations)) {
    if (
      dest.name.toLowerCase().includes(lower) ||
      lower.includes(dest.name.toLowerCase()) ||
      dest.country.toLowerCase().includes(lower) ||
      lower.includes(dest.id)
    ) {
      return dest;
    }
  }
  return null;
}

export function findDestinationsByTag(tag: string): Destination[] {
  if (!tag) return [];
  const lower = tag.toLowerCase().trim();
  return Object.values(destinations).filter(d => 
    d.tags.some(t => t.toLowerCase() === lower)
  );
}

export function getRandomDestination(): Destination {
  const all = Object.values(destinations);
  return all[Math.floor(Math.random() * all.length)];
}
