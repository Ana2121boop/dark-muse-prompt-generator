export type Category = {
  id: string;
  label: string;
  emoji: string;
  options: Option[];
};

export type Option = {
  id: string;
  label: string;
  value: string;
};

// Nano Banan uses Gemini Pro image generation under the hood.
// Gemini Pro responds best to:
// - Full natural language sentences (NOT comma tag lists)
// - Detailed scene descriptions
// - "A photo of..." style openers
// - Explicit lighting/mood/lens/camera details in sentence form
// - Realistic human descriptions with skin, hair detail

export const SHOT_TYPES: Category = {
  id: "shot_type",
  label: "Shot Type",
  emoji: "📸",
  options: [
    {
      id: "mirror_selfie",
      label: "Mirror Selfie",
      value:
        "a full-body mirror selfie she took herself, phone visible in frame, slightly tilted casual angle, authentic and candid feeling",
    },
    {
      id: "arm_selfie",
      label: "Arm Selfie",
      value:
        "a classic arm-extended selfie shot from slightly above, face and upper body visible, intimate and close-up perspective",
    },
    {
      id: "bed_selfie",
      label: "Lazy Bed Selfie",
      value:
        "a lying-down bed selfie shot from above, she is looking up at the camera with heavy sleepy eyes, pillows and messy sheets surrounding her",
    },
    {
      id: "close_portrait",
      label: "Tight Close-Up Portrait",
      value:
        "an extreme close-up portrait photo focused tightly on her face, sharp eyes in focus, background softly blurred into beautiful bokeh",
    },
    {
      id: "half_body",
      label: "Half-Body Editorial",
      value:
        "a half-body editorial portrait from the waist up, clean and composed framing, professionally shot",
    },
    {
      id: "full_body",
      label: "Full Body Editorial",
      value:
        "a full-body editorial fashion photograph with intentional framing, showing her entire look from head to toe",
    },
    {
      id: "candid_lifestyle",
      label: "Candid Lifestyle",
      value:
        "a candid unposed lifestyle photo catching a natural authentic moment, she does not appear to be looking directly at the camera",
    },
    {
      id: "pov",
      label: "POV / Immersive",
      value:
        "a POV-style photo from the viewer's perspective, she is looking directly into the lens as if making eye contact with the viewer",
    },
    {
      id: "over_shoulder",
      label: "Over-Shoulder Look Back",
      value:
        "a shot from behind her shoulder, she is looking back over her shoulder toward the camera with a coy expression",
    },
    {
      id: "floor_shot",
      label: "Floor / Ground Level",
      value:
        "she is lying on the floor or ground, the camera shoots from a very low dramatic angle looking up slightly at her",
    },
    {
      id: "window_portrait",
      label: "Window Light Portrait",
      value:
        "she is sitting or standing near a large window, soft natural side light falls across one side of her face creating gentle shadows",
    },
    {
      id: "getting_ready",
      label: "Getting Ready / GRWM",
      value:
        "a get-ready-with-me style candid shot, caught mid makeup routine or styling herself, mirror reflection may be partially visible",
    },
  ],
};

export const VIBES: Category = {
  id: "vibe",
  label: "Aesthetic / Vibe",
  emoji: "🖤",
  options: [
    {
      id: "cozy_goth",
      label: "Cozy Goth",
      value:
        "with a cozy goth aesthetic — the overall mood is dark and moody but also warm, soft, and inviting, like a gothic fairytale bedroom",
    },
    {
      id: "dark_academia",
      label: "Dark Academia",
      value:
        "with a dark academia aesthetic — dusty old books, warm amber lamplight, intellectual and melancholic atmosphere, timeless and literary",
    },
    {
      id: "alt_grunge",
      label: "Alt Grunge",
      value:
        "with an alt grunge aesthetic — raw edgy energy, distressed textures, underground cool-girl attitude, effortlessly rebellious",
    },
    {
      id: "soft_goth",
      label: "Soft Goth",
      value:
        "with a soft goth aesthetic — pastel tones meet darkness, romantic and delicate yet undeniably gothic, feminine and mysterious simultaneously",
    },
    {
      id: "vampire_chic",
      label: "Vampire Chic",
      value:
        "with a vampire chic editorial aesthetic — aristocratic gothic glamour, pale porcelain skin emphasized, timeless dark elegance, rich deep tones",
    },
    {
      id: "witch_core",
      label: "Witch Core",
      value:
        "with a witchcore aesthetic — mystical and occult energy, surrounded by the feeling of ritual and magic, herbs and crystals and candlelight",
    },
    {
      id: "coquette_goth",
      label: "Coquette Goth",
      value:
        "with a coquette goth aesthetic — ultra feminine darkness, black lace and ribbon details, doe-eyed and enigmatic, seductive innocence",
    },
    {
      id: "cyber_goth_2026",
      label: "Cyber Goth 2026",
      value:
        "with a cyber goth 2026 aesthetic — futuristic dark fashion, neon accents on all-black, chrome and metallic details, glitchy digital influences",
    },
    {
      id: "alt_model_editorial",
      label: "Alt Model Editorial",
      value:
        "with a professional alt model editorial aesthetic — high fashion meets alternative underground culture, magazine-worthy composition and direction",
    },
    {
      id: "lazy_goth",
      label: "Lazy Goth Day",
      value:
        "with a lazy goth day aesthetic — effortlessly undone, authentic and relatable chaos, the beauty of not trying too hard, very online personality",
    },
    {
      id: "night_angel",
      label: "Night Angel",
      value:
        "with a night angel aesthetic — ethereal darkness, her skin glows against the night, otherworldly and hauntingly beautiful",
    },
    {
      id: "blush_goth_2026",
      label: "Blush Goth 2026",
      value:
        "with the blush goth 2026 trend — rosy warm tones contrasting against gothic dark elements, trending social media aesthetic that blends softness with darkness",
    },
  ],
};

export const LOCATIONS: Category = {
  id: "location",
  label: "Location / Setting",
  emoji: "📍",
  options: [
    {
      id: "bedroom_cozy",
      label: "Cozy Goth Bedroom",
      value:
        "in a beautifully decorated dark goth bedroom with black curtains, fairy lights, dozens of candles, gothic decor on the shelves, and a plush dark velvet bed",
    },
    {
      id: "bathroom_moody",
      label: "Moody Bathroom",
      value:
        "in a moody atmospheric bathroom with dramatic overhead lighting, cool tiled walls, steamy mirrors, indie sleaze bathroom energy",
    },
    {
      id: "dark_cafe",
      label: "Dark Gothic Café",
      value:
        "inside a dimly lit gothic café with dark wood interior, old ornate chandeliers casting warm light, red velvet booth seating, candles on the table",
    },
    {
      id: "vintage_bookshop",
      label: "Vintage Bookshop",
      value:
        "inside a dusty vintage bookshop surrounded by floor-to-ceiling shelves of old books, warm amber lamplight filtering through the stacks",
    },
    {
      id: "misty_forest",
      label: "Misty Forest",
      value:
        "in a misty atmospheric forest at dusk, soft fog rolling between dark ancient trees, the light is dim and ethereal and otherworldly",
    },
    {
      id: "urban_street_night",
      label: "Urban Street at Night",
      value:
        "on a wet urban city street at night after rain, neon sign reflections shimmering on the pavement, dark city backdrop behind her",
    },
    {
      id: "rooftop_night",
      label: "Rooftop at Night",
      value:
        "on a rooftop at night with the city lights glowing far below her, a moody dark sky above, wind gently moving through her hair",
    },
    {
      id: "old_church",
      label: "Old Church / Gothic Architecture",
      value:
        "in the courtyard of an ancient gothic church, dramatic stone architecture surrounding her, overgrown ivy on the walls, timeless and haunting setting",
    },
    {
      id: "home_kitchen",
      label: "Aesthetic Home Kitchen",
      value:
        "in a dark moody home kitchen with dark cabinet finishes, making tea or coffee as part of a morning ritual, domestic goth energy",
    },
    {
      id: "train_window",
      label: "Train / Travel",
      value:
        "sitting on a train leaning against the rain-streaked window, blurred moving landscape outside, contemplative and introspective traveler mood",
    },
    {
      id: "studio_minimal",
      label: "Photography Studio",
      value:
        "in a professional photography studio against a seamless black backdrop, dramatic studio lighting, clean editorial environment",
    },
    {
      id: "art_gallery",
      label: "Dark Art Gallery",
      value:
        "inside a moody modern art gallery with high ceilings, surrounded by large dark paintings on white walls, polished concrete floors, cool blue overhead lights",
    },
  ],
};

export const OUTFITS: Category = {
  id: "outfit",
  label: "Outfit",
  emoji: "👗",
  options: [
    {
      id: "oversized_knit",
      label: "Oversized Black Knit",
      value:
        "wearing an oversized soft black knit sweater that falls off one shoulder, no pants visible, cozy and effortlessly beautiful",
    },
    {
      id: "corset_alt",
      label: "Corset & Sheer Layers",
      value:
        "wearing a structured black lace corset layered over a sheer blouse, alternative model sophistication with a dark edge",
    },
    {
      id: "band_tee_grunge",
      label: "Band Tee Grunge",
      value:
        "wearing a vintage oversized black band t-shirt knotted at the waist, paired with fishnet tights and chunky platform boots",
    },
    {
      id: "all_black",
      label: "All Black Everything",
      value:
        "wearing a perfectly coordinated all-black outfit, every piece intentionally chosen, sleek gothic editorial fashion from head to toe",
    },
    {
      id: "babydoll_dress",
      label: "Babydoll Slip Dress",
      value:
        "wearing a delicate black satin babydoll slip dress with fine lace trim, coquette gothic femininity",
    },
    {
      id: "leather_jacket",
      label: "Leather Jacket Look",
      value:
        "wearing a fitted tailored black leather jacket as the hero piece of her outfit, edgy and powerful alternative cool-girl energy",
    },
    {
      id: "satin_pajamas",
      label: "Satin PJs / Loungewear",
      value:
        "wearing luxurious black satin pajamas or dark plaid loungewear, effortlessly cozy and aesthetically intentional",
    },
    {
      id: "sheer_mesh",
      label: "Sheer Mesh Layers",
      value:
        "wearing layered sheer black mesh over a dark bralette, maximalist alternative layering with a raw fashion-forward edge",
    },
    {
      id: "turtleneck",
      label: "Sleek Turtleneck",
      value:
        "wearing a fitted black turtleneck top, minimalist gothic chic, intellectual and sophisticated alternative fashion",
    },
    {
      id: "vintage_goth_dress",
      label: "Victorian Goth Dress",
      value:
        "wearing an elaborate Victorian-inspired vintage goth dress with structured dark lace, dramatic and timeless gothic elegance",
    },
    {
      id: "alt_athleisure",
      label: "Alt Athleisure 2026",
      value:
        "wearing 2026 alt athleisure — black sporty pieces with a Y3K edge, dark athletic aesthetic that feels futuristic and fashion-forward",
    },
    {
      id: "oversized_blazer",
      label: "Oversized Dark Blazer",
      value:
        "wearing an oversized dark blazer with nothing underneath or with a dark bodysuit, powerful androgynous alt fashion statement",
    },
  ],
};

export const HAIR_MAKEUP: Category = {
  id: "hair_makeup",
  label: "Hair & Makeup",
  emoji: "💄",
  options: [
    {
      id: "platinum_tousled",
      label: "Platinum — Tousled Waves",
      value:
        "her platinum blonde hair falls in effortless tousled waves, slightly undone and textured, naturally beautiful",
    },
    {
      id: "platinum_sleek",
      label: "Platinum — Sleek Straight",
      value:
        "her platinum blonde hair is poker straight and incredibly glossy, sleek and high-fashion looking",
    },
    {
      id: "platinum_messy_bun",
      label: "Platinum — Messy Bun",
      value:
        "her platinum blonde hair is loosely piled into a messy bun with soft face-framing tendrils falling out, effortlessly undone",
    },
    {
      id: "platinum_space_buns",
      label: "Platinum — Space Buns",
      value:
        "her platinum blonde hair is styled into double space buns, playful and distinctly alternative",
    },
    {
      id: "platinum_half_up",
      label: "Platinum — Half-Up Half-Down",
      value:
        "her platinum blonde hair is styled half-up half-down, decorated with dark ornate clips and pins scattered through it",
    },
    {
      id: "black_smokey",
      label: "Makeup — Black Smokey Eye",
      value:
        "wearing dramatic black smokey eye makeup with heavily smudged kohl eyeliner, an intense and deeply gothic gaze",
    },
    {
      id: "no_makeup_skin",
      label: "Makeup — Bare Skin Goth",
      value:
        "wearing minimal natural makeup, showing off her porcelain pale skin in a skin-first beauty approach, barely-there and effortlessly beautiful",
    },
    {
      id: "dark_lip",
      label: "Makeup — Dark Lip Focus",
      value:
        "wearing a deep oxblood or near-black lip color as the main makeup focus, the rest of her face kept clean and pale",
    },
    {
      id: "graphic_liner",
      label: "Makeup — Graphic Liner Art",
      value:
        "wearing avant-garde editorial graphic eyeliner art, bold and architectural liner shapes that are high fashion and striking",
    },
    {
      id: "blush_goth_makeup",
      label: "Makeup — Blush Goth",
      value:
        "wearing blush goth makeup — rosy flushed cheeks contrasted beautifully against her pale skin and dark eye makeup, the trending 2026 look",
    },
    {
      id: "glass_skin",
      label: "Makeup — Glass Skin Glow",
      value:
        "wearing glass skin makeup — her complexion is dewy, luminous, and radiant, a flawless porcelain glow as the main focus",
    },
    {
      id: "red_liner",
      label: "Makeup — Red Liner Detail",
      value:
        "wearing unexpected red waterline eyeliner as an edgy beauty detail, the rest of her makeup dark and moody",
    },
  ],
};

export const LIGHTING: Category = {
  id: "lighting",
  label: "Lighting",
  emoji: "💡",
  options: [
    {
      id: "candlelight",
      label: "Candlelight Only",
      value:
        "the only light source is dozens of flickering candles casting a warm intimate amber glow that dances across her skin",
    },
    {
      id: "golden_hour",
      label: "Golden Hour Sun",
      value:
        "bathed in rich golden hour sunlight, warm orange and amber tones, cinematic volumetric god rays visible in the air",
    },
    {
      id: "blue_hour",
      label: "Blue Hour / Dusk",
      value:
        "shot during blue hour twilight, everything bathed in cool deep blue tones, magical and liminal atmospheric light",
    },
    {
      id: "neon_glow",
      label: "Neon Glow",
      value:
        "lit by coloured neon signs reflecting pink and purple light onto her pale skin, creating a cyberpunk-adjacent editorial glow",
    },
    {
      id: "ring_light",
      label: "Ring Light Selfie Glow",
      value:
        "lit by a ring light creating a clean even glow on her face and a circular reflection visible in her eyes, high-quality influencer production",
    },
    {
      id: "harsh_dramatic",
      label: "Harsh Dramatic Shadows",
      value:
        "lit by a single harsh directional light source creating extreme chiaroscuro — deep dramatic shadows and bright highlights, high contrast and cinematic",
    },
    {
      id: "soft_diffused",
      label: "Soft Natural Diffused",
      value:
        "lit by soft beautifully diffused natural light that flatters her skin gently, creating an ethereal luminous quality",
    },
    {
      id: "backlit_halo",
      label: "Backlit / Halo Effect",
      value:
        "backlit by the light source behind her, creating a glowing ethereal halo effect around her silhouette and hair",
    },
    {
      id: "fairy_lights_bokeh",
      label: "Fairy Lights Bokeh",
      value:
        "surrounded by out-of-focus fairy lights that create hundreds of soft golden bokeh circles in the background, dreamy and magical",
    },
    {
      id: "moonlight",
      label: "Moonlight / Cool Night",
      value:
        "lit by cool blue-white moonlight, nocturnal and ethereal, her pale skin glowing against the darkness like a vampire aristocrat",
    },
    {
      id: "led_strips",
      label: "LED Strip Ambient",
      value:
        "ambient purple and pink LED strip lighting glowing behind her, the kind of bedroom influencer lighting that reads instantly on social media",
    },
    {
      id: "overcast",
      label: "Overcast Natural",
      value:
        "lit by flat even overcast daylight coming through clouds, creating editorial clarity with muted and desaturated tonal quality",
    },
  ],
};

export const PROPS: Category = {
  id: "props",
  label: "Props & Details",
  emoji: "🕷️",
  options: [
    {
      id: "gothic_mug",
      label: "Gothic Mug / Coffee",
      value:
        "holding a black gothic ceramic mug of coffee or tea, a cozy morning ritual prop that adds warmth and personality",
    },
    {
      id: "vintage_book",
      label: "Vintage Book",
      value:
        "holding or surrounded by old leather-bound vintage books, dark academia prop that adds depth and character",
    },
    {
      id: "lit_candles",
      label: "Lit Candles",
      value:
        "with multiple lit candles placed in the foreground and background of the scene, dripping wax and flickering flames visible",
    },
    {
      id: "crystals",
      label: "Crystals & Gemstones",
      value:
        "with crystals and gemstones visible nearby — obsidian, amethyst, and clear quartz — witchy aesthetic props adding to the mystical mood",
    },
    {
      id: "dark_flowers",
      label: "Dark Flowers / Dried Roses",
      value:
        "holding or surrounded by dark deep red roses or black dried flowers, gothic romantic botanicals",
    },
    {
      id: "polaroid",
      label: "Polaroid Camera",
      value:
        "holding a vintage polaroid camera up to her eye or in her hand, nostalgic analog aesthetic prop",
    },
    {
      id: "vinyl",
      label: "Vinyl Record",
      value:
        "holding a vinyl record or surrounded by record sleeves, music lover personality prop with indie alternative energy",
    },
    {
      id: "incense_smoke",
      label: "Incense / Wispy Smoke",
      value:
        "with thin wispy trails of smoke curling through the frame from burning incense sticks, creating a mystical atmospheric haze",
    },
    {
      id: "black_cat",
      label: "Black Cat",
      value:
        "with a black cat sitting with her or on her lap, the iconic witch companion adding warmth and character to the scene",
    },
    {
      id: "ornate_mirror",
      label: "Ornate Vintage Mirror",
      value:
        "holding an ornate vintage handheld mirror or sitting in front of an antique floor mirror with an elaborate dark frame",
    },
    {
      id: "layered_jewelry",
      label: "Heavy Layered Jewelry",
      value:
        "wearing heavy layered silver jewelry prominently visible — stacked chains, cross pendants, spike rings, and alt statement pieces",
    },
    {
      id: "coffee_aesthetic",
      label: "Aesthetic Coffee Setup",
      value:
        "with a beautifully styled dark coffee setup around her — moka pot, dark ceramic cups, moody table styling",
    },
  ],
};

export const CAMERA_STYLE: Category = {
  id: "camera_style",
  label: "Camera & Film Style",
  emoji: "🎞️",
  options: [
    {
      id: "35mm_film",
      label: "35mm Film",
      value:
        "photographed on 35mm film with natural film grain, slightly desaturated authentic colors, and the warmth of true analog photography",
    },
    {
      id: "dslr_85mm",
      label: "DSLR 85mm Portrait",
      value:
        "shot on a DSLR camera with an 85mm portrait lens, creating beautiful background separation with a sharp subject and creamy bokeh",
    },
    {
      id: "disposable",
      label: "Disposable Camera",
      value:
        "with a disposable camera aesthetic — slightly washed out colors, casual unpolished quality, raw and honest Y2K-adjacent look",
    },
    {
      id: "lomography",
      label: "Lomography",
      value:
        "with a lomography film style — heavy dark vignette on the edges, richly saturated dreamy colors, experimental and artistic analog feeling",
    },
    {
      id: "iphone_cinematic",
      label: "iPhone Cinematic Mode",
      value:
        "shot on an iPhone in cinematic mode, photorealistic selfie-era quality, social-media native format that feels current and authentic",
    },
    {
      id: "medium_format",
      label: "Medium Format (Hasselblad)",
      value:
        "shot on a medium format Hasselblad camera, incredibly sharp fine details, luxury editorial quality, the kind of image that belongs in Vogue",
    },
    {
      id: "vintage_grade",
      label: "Vintage Color Grade",
      value:
        "with a vintage film color grade applied — warm lifted shadows, faded highlights, a nostalgic tonal palette full of character",
    },
    {
      id: "hyperrealistic",
      label: "Hyperrealistic / 8K Detail",
      value:
        "rendered in extreme photorealistic hyperrealistic quality, 8K resolution detail, every pore and hair strand visible, indistinguishable from a real photo",
    },
    {
      id: "editorial_vogue",
      label: "High Fashion Editorial",
      value:
        "in the style of a high fashion editorial photography shoot, with the polished cinematic quality of a Vogue or i-D magazine feature",
    },
    {
      id: "raw_authentic",
      label: "Raw Unfiltered",
      value:
        "with a raw unedited authentic look, no heavy retouching, real skin texture visible, honest and genuine photography that feels human",
    },
  ],
};

export const MOOD_EXTRAS: Category = {
  id: "mood_extras",
  label: "Expression & Mood",
  emoji: "✨",
  options: [
    {
      id: "beautifully_lonely",
      label: "Beautifully Lonely",
      value:
        "her expression carries a beautifully lonely energy — introspective and thoughtful, a thousand-yard gaze full of poetic sadness",
    },
    {
      id: "dark_confidence",
      label: "Dark Confidence",
      value:
        "she radiates dark confidence — her gaze is powerful and direct into the camera, unapologetic and fully herself",
    },
    {
      id: "mysterious",
      label: "Mysterious & Unknowable",
      value:
        "there is something deeply mysterious and unknowable about her expression, her face partially obscured or eyes looking away cryptically",
    },
    {
      id: "soft_vulnerable",
      label: "Soft & Vulnerable",
      value:
        "her expression is soft and emotionally vulnerable, open and honest, relatable and deeply human",
    },
    {
      id: "playful_smirk",
      label: "Playful Alt Energy",
      value:
        "she has a playful alternative energy — caught mid-laugh or wearing a knowing smirk, approachably edgy and fun",
    },
    {
      id: "cold_fierce",
      label: "Cold & Fierce",
      value:
        "her expression is cold and fiercely intense, high fashion editorial detachment, the look of a seasoned alt model who knows her power",
    },
    {
      id: "dreamy_distant",
      label: "Dreamy & Far Away",
      value:
        "she has a dreamy far-away look in her eyes, gazing out into the distance, lost in her own world and thoughts",
    },
    {
      id: "sultry_dark",
      label: "Sultry & Dark",
      value:
        "she exudes a sultry dark energy with heavy-lidded eyes and a magnetic alternative model presence",
    },
    {
      id: "cute_chaos",
      label: "Cute Chaos Energy",
      value:
        "she radiates cute chaotic energy — endearingly messy and relatable, the charming imperfection of a very online personality",
    },
    {
      id: "witchy_ritual",
      label: "Witchy Ritual Mood",
      value:
        "she carries a witchy ceremonial energy, intentional and purposeful in every gesture, mystical and in touch with something ancient",
    },
    {
      id: "cinematic_story",
      label: "Cinematic Story Frame",
      value:
        "the photo feels like a still pulled from an indie film, there is a narrative implied in the single frame, cinematic storytelling quality",
    },
    {
      id: "viral_2026",
      label: "2026 Viral Potential",
      value:
        "the photo has the composition, energy, and aesthetic that makes content go viral on social media in 2026, algorithmically irresistible and instantly shareable",
    },
  ],
};

export const ALL_CATEGORIES: Category[] = [
  SHOT_TYPES,
  VIBES,
  LOCATIONS,
  OUTFITS,
  HAIR_MAKEUP,
  LIGHTING,
  PROPS,
  CAMERA_STYLE,
  MOOD_EXTRAS,
];

// Nano Banan / Gemini Pro specific base subject
// Gemini Pro handles sentence-based descriptions much better than tag lists
export const BASE_SUBJECT =
  "A photorealistic photograph of a stunning young woman who is a platinum blonde alt model with porcelain pale skin and an alternative goth fashion influencer identity.";

export const QUALITY_SUFFIX =
  "The image should be extremely detailed, photorealistic, and look like a genuine professional or social media photograph. The composition is intentional and visually striking. Shot for a 2026 social media audience.";

// ─── BOOST OPTIONS ───────────────────────────────────────────────────────────
// These are permanently injectable prompt boosters that get appended directly
// to the generated prompt. Multi-select. Designed for Gemini Pro / Nano Banan.

export type Boost = {
  id: string;
  label: string;
  emoji: string;
  category: "face" | "shot" | "lighting" | "social" | "detail" | "mood";
  categoryLabel: string;
  value: string;
  tip: string;
};

export const BOOST_OPTIONS: Boost[] = [
  // ── FACE & SKIN ──
  {
    id: "ultra_face",
    label: "Ultra Face Detail",
    emoji: "👁️",
    category: "face",
    categoryLabel: "Face & Skin",
    value: "Ultra detailed face with realistic skin texture, visible pores, natural skin imperfections, and sharp expressive eyes — indistinguishable from a real photograph.",
    tip: "Best for close-up & portrait shots",
  },
  {
    id: "glass_skin_boost",
    label: "Glass Skin Glow",
    emoji: "✨",
    category: "face",
    categoryLabel: "Face & Skin",
    value: "Her skin has a luminous glass-skin quality — dewy, radiant, and flawless with a soft inner glow that catches the light beautifully.",
    tip: "Adds porcelain glow to any shot",
  },
  {
    id: "porcelain_pale",
    label: "Porcelain Pale Skin",
    emoji: "🤍",
    category: "face",
    categoryLabel: "Face & Skin",
    value: "Her skin is distinctly porcelain pale, almost translucent in quality, emphasising the gothic contrast between her pale complexion and dark aesthetic.",
    tip: "Reinforces the goth model identity",
  },
  {
    id: "realistic_eyes",
    label: "Hyper-Realistic Eyes",
    emoji: "👀",
    category: "face",
    categoryLabel: "Face & Skin",
    value: "Her eyes are hyper-realistically detailed — sharp iris texture, realistic light reflections, natural moisture, and deeply expressive.",
    tip: "Prevents the AI uncanny valley eye look",
  },
  {
    id: "freckles",
    label: "Subtle Freckles",
    emoji: "🌿",
    category: "face",
    categoryLabel: "Face & Skin",
    value: "She has very subtle natural freckles scattered lightly across her nose and cheeks, adding to her authentic real-person beauty.",
    tip: "Adds natural character to the face",
  },
  // ── SHOT QUALITY ──
  {
    id: "selfie_authentic",
    label: "Authentic Selfie Feel",
    emoji: "📱",
    category: "shot",
    categoryLabel: "Shot Quality",
    value: "The photo was taken by the subject herself — there is a slightly imperfect camera angle, genuine spontaneous energy, and authentic social-media selfie quality.",
    tip: "Makes AI selfies look real, not staged",
  },
  {
    id: "professional_lighting_rig",
    label: "Pro Studio Lighting",
    emoji: "💡",
    category: "shot",
    categoryLabel: "Shot Quality",
    value: "Professional photography lighting setup used — a key light, fill light, and rim light all perfectly positioned for an editorial studio result.",
    tip: "Elevates any shot to editorial quality",
  },
  {
    id: "sharp_subject",
    label: "Razor Sharp Subject",
    emoji: "🎯",
    category: "shot",
    categoryLabel: "Shot Quality",
    value: "The subject is tack-sharp with exceptional focus on her face and eyes, while the background falls into a smooth creamy bokeh.",
    tip: "Fixes AI blurry subject issues",
  },
  {
    id: "vertical_social",
    label: "Vertical 4:5 Social Format",
    emoji: "📐",
    category: "shot",
    categoryLabel: "Shot Quality",
    value: "The image is composed in a portrait vertical 4:5 aspect ratio, perfectly optimized for Instagram feed, TikTok cover, and 2026 social media formats.",
    tip: "Essential for Instagram/TikTok output",
  },
  {
    id: "film_grain",
    label: "Natural Film Grain",
    emoji: "🎞️",
    category: "shot",
    categoryLabel: "Shot Quality",
    value: "Subtle natural film grain is present throughout the image, giving it an organic analog texture and preventing the over-polished AI aesthetic.",
    tip: "Breaks the 'obviously AI' look",
  },
  // ── LIGHTING BOOSTS ──
  {
    id: "rim_light",
    label: "Rim Light Halo",
    emoji: "🔆",
    category: "lighting",
    categoryLabel: "Lighting",
    value: "A subtle rim light or hair light wraps around the edges of her figure, creating a beautiful separation from the background and an ethereal halo effect.",
    tip: "Adds cinematic depth to any shot",
  },
  {
    id: "catch_lights",
    label: "Eye Catch Lights",
    emoji: "💫",
    category: "lighting",
    categoryLabel: "Lighting",
    value: "There are visible catch lights in her eyes — small bright reflections of the light source that bring her gaze to life and make her eyes look stunning and alive.",
    tip: "Makes eyes pop in close-up shots",
  },
  {
    id: "shadow_detail",
    label: "Rich Shadow Detail",
    emoji: "🌑",
    category: "lighting",
    categoryLabel: "Lighting",
    value: "The shadow areas of the image retain rich detail rather than crushing to pure black, giving the dark zones depth and dimension.",
    tip: "Prevents muddy dark areas",
  },
  {
    id: "volumetric_light",
    label: "Volumetric Light Rays",
    emoji: "🌟",
    category: "lighting",
    categoryLabel: "Lighting",
    value: "Soft volumetric light rays or light shafts are subtly visible in the atmosphere of the scene, adding cinematic depth and drama.",
    tip: "Gorgeous for moody outdoor shots",
  },
  // ── SOCIAL MEDIA ──
  {
    id: "instagram_viral",
    label: "Instagram Viral Energy",
    emoji: "📲",
    category: "social",
    categoryLabel: "Social Media",
    value: "The composition, lighting, and energy of the image has the exact quality that makes content go viral on Instagram in 2026 — algorithmically magnetic and instantly shareable.",
    tip: "Tuned for 2026 Instagram algorithm",
  },
  {
    id: "tiktok_energy",
    label: "TikTok Thumbnail Energy",
    emoji: "🎵",
    category: "social",
    categoryLabel: "Social Media",
    value: "The photo has strong TikTok thumbnail energy — expressive, immediately eye-catching, and designed to stop the scroll in the first half second of viewing.",
    tip: "Stop-the-scroll power",
  },
  {
    id: "alt_influencer",
    label: "Alt Influencer Authenticity",
    emoji: "🖤",
    category: "social",
    categoryLabel: "Social Media",
    value: "The image carries the authentic energy of a real alternative fashion influencer — personal, approachable, deeply on-brand, and aesthetically consistent with her online identity.",
    tip: "Preserves your alt model brand energy",
  },
  {
    id: "pinterest_aesthetic",
    label: "Pinterest Aesthetic Save",
    emoji: "📌",
    category: "social",
    categoryLabel: "Social Media",
    value: "The image is Pinterest-worthy in its aesthetic composition — beautiful, aspirational, and immediately saveable as a mood board reference.",
    tip: "Great for editorial & lifestyle shots",
  },
  // ── FINE DETAIL ──
  {
    id: "hair_detail",
    label: "Platinum Hair Detail",
    emoji: "🌡️",
    category: "detail",
    categoryLabel: "Fine Details",
    value: "Her platinum blonde hair is rendered with incredible strand-level detail — individual hairs visible, natural highlights and lowlights within the platinum tones, utterly realistic hair texture.",
    tip: "Fixes flat/plastic AI hair",
  },
  {
    id: "fabric_texture",
    label: "Fabric & Texture Detail",
    emoji: "🧵",
    category: "detail",
    categoryLabel: "Fine Details",
    value: "The fabric and material textures in her outfit are rendered with exceptional realism — you can see the weave of the fabric, the weight of the material, and fine surface details.",
    tip: "Elevates outfit quality significantly",
  },
  {
    id: "jewelry_detail",
    label: "Jewelry Shine & Detail",
    emoji: "💎",
    category: "detail",
    categoryLabel: "Fine Details",
    value: "Any jewelry she wears is beautifully detailed — metal surfaces show realistic reflections, stones catch the light correctly, and fine chain links are individually visible.",
    tip: "Essential for jewelry-heavy looks",
  },
  {
    id: "background_depth",
    label: "Background Depth & Detail",
    emoji: "🏚️",
    category: "detail",
    categoryLabel: "Fine Details",
    value: "The background environment is rendered with significant depth and environmental detail — the space feels real and lived-in rather than like a flat AI backdrop.",
    tip: "Makes location shots feel authentic",
  },
  {
    id: "makeup_precision",
    label: "Makeup Precision",
    emoji: "💋",
    category: "detail",
    categoryLabel: "Fine Details",
    value: "Her makeup is applied with precision — clean lines, realistic product texture, pigment saturation, and visible makeup artistry without looking overdone or artificial.",
    tip: "Fixes AI's tendency to smear makeup",
  },
  // ── MOOD BOOSTERS ──
  {
    id: "cinematic_still",
    label: "Cinematic Film Still",
    emoji: "🎬",
    category: "mood",
    categoryLabel: "Mood & Story",
    value: "The image feels like a still frame pulled from a beautifully shot indie film — there is a narrative quality, cinematic color grading, and a story implied within the single frame.",
    tip: "Adds storytelling depth instantly",
  },
  {
    id: "editorial_magazine",
    label: "Editorial Magazine Quality",
    emoji: "📖",
    category: "mood",
    categoryLabel: "Mood & Story",
    value: "The image is of editorial magazine quality — the kind of photograph that would appear in the pages of Vogue, i-D, or Dazed & Confused without any question.",
    tip: "Highest editorial quality ceiling",
  },
  {
    id: "raw_no_retouch",
    label: "Raw & Unretouched",
    emoji: "🫶",
    category: "mood",
    categoryLabel: "Mood & Story",
    value: "The image has a raw unretouched quality — real skin texture is present, no heavy digital smoothing, honest and genuine photography that feels deeply human and relatable.",
    tip: "Very on-trend for 2026 authenticity",
  },
  {
    id: "dark_fairytale",
    label: "Dark Fairytale Energy",
    emoji: "🧚",
    category: "mood",
    categoryLabel: "Mood & Story",
    value: "The image carries a dark fairytale quality — as if she stepped out of a gothic storybook, ethereal and otherworldly in her beauty, magical and slightly surreal.",
    tip: "Perfect for witchy / fantasy vibes",
  },
];

export const BOOST_CATEGORIES = [
  { id: "face", label: "Face & Skin", emoji: "👁️" },
  { id: "shot", label: "Shot Quality", emoji: "📸" },
  { id: "lighting", label: "Lighting", emoji: "💡" },
  { id: "social", label: "Social Media", emoji: "📲" },
  { id: "detail", label: "Fine Details", emoji: "🔍" },
  { id: "mood", label: "Mood & Story", emoji: "🎬" },
] as const;

export const NEGATIVE_PROMPT =
  "cartoon, anime, illustration, painting, drawing, CGI render, 3D art, watermark, text, logo, deformed face, bad anatomy, extra limbs, mutated hands, missing fingers, blurry face, oversmoothed plastic skin, overexposed highlights, underexposed shadows, generic stock photo look, amateur snapshot, clipart, artificial AI glow, uncanny valley face, poorly rendered eyes, asymmetrical face, bad proportions";

export const QUICK_PRESETS = [
  {
    id: "cozy_morning",
    label: "☕ Cozy Morning",
    emoji: "☕",
    description: "Bedroom selfie, candles, coffee, 35mm film",
    selections: {
      shot_type: "bed_selfie",
      vibe: "cozy_goth",
      location: "bedroom_cozy",
      outfit: "oversized_knit",
      hair_makeup: "platinum_messy_bun",
      lighting: "fairy_lights_bokeh",
      props: "gothic_mug",
      camera_style: "35mm_film",
      mood_extras: "dreamy_distant",
    },
  },
  {
    id: "dark_editorial",
    label: "🖤 Dark Editorial",
    emoji: "🖤",
    description: "Magazine-worthy alt model studio shoot",
    selections: {
      shot_type: "half_body",
      vibe: "alt_model_editorial",
      location: "studio_minimal",
      outfit: "corset_alt",
      hair_makeup: "black_smokey",
      lighting: "harsh_dramatic",
      props: "layered_jewelry",
      camera_style: "medium_format",
      mood_extras: "cold_fierce",
    },
  },
  {
    id: "vampire_night",
    label: "🧛 Vampire Night",
    emoji: "🧛",
    description: "Aristocratic gothic night church shoot",
    selections: {
      shot_type: "close_portrait",
      vibe: "vampire_chic",
      location: "old_church",
      outfit: "vintage_goth_dress",
      hair_makeup: "dark_lip",
      lighting: "moonlight",
      props: "dark_flowers",
      camera_style: "editorial_vogue",
      mood_extras: "mysterious",
    },
  },
  {
    id: "city_night",
    label: "🌃 City Night",
    emoji: "🌃",
    description: "Cyber goth urban neon street editorial",
    selections: {
      shot_type: "full_body",
      vibe: "cyber_goth_2026",
      location: "urban_street_night",
      outfit: "leather_jacket",
      hair_makeup: "platinum_sleek",
      lighting: "neon_glow",
      props: "incense_smoke",
      camera_style: "hyperrealistic",
      mood_extras: "dark_confidence",
    },
  },
  {
    id: "witch_ritual",
    label: "🔮 Witch Hour",
    emoji: "🔮",
    description: "Mystical witchcore candlelit ritual",
    selections: {
      shot_type: "candid_lifestyle",
      vibe: "witch_core",
      location: "bedroom_cozy",
      outfit: "babydoll_dress",
      hair_makeup: "platinum_tousled",
      lighting: "candlelight",
      props: "crystals",
      camera_style: "lomography",
      mood_extras: "witchy_ritual",
    },
  },
  {
    id: "blush_goth_selfie",
    label: "🌸 Blush Goth",
    emoji: "🌸",
    description: "Soft goth coquette — 2026 viral",
    selections: {
      shot_type: "arm_selfie",
      vibe: "blush_goth_2026",
      location: "home_kitchen",
      outfit: "turtleneck",
      hair_makeup: "blush_goth_makeup",
      lighting: "soft_diffused",
      props: "dark_flowers",
      camera_style: "iphone_cinematic",
      mood_extras: "viral_2026",
    },
  },
  {
    id: "dark_academia_cafe",
    label: "📚 Dark Academia",
    emoji: "📚",
    description: "Bookish moody café literary shoot",
    selections: {
      shot_type: "window_portrait",
      vibe: "dark_academia",
      location: "dark_cafe",
      outfit: "oversized_blazer",
      hair_makeup: "platinum_half_up",
      lighting: "overcast",
      props: "vintage_book",
      camera_style: "35mm_film",
      mood_extras: "beautifully_lonely",
    },
  },
  {
    id: "lazy_goth_bed",
    label: "🛏️ Lazy Goth Day",
    emoji: "🛏️",
    description: "Relatable lazy day, very online energy",
    selections: {
      shot_type: "mirror_selfie",
      vibe: "lazy_goth",
      location: "bedroom_cozy",
      outfit: "satin_pajamas",
      hair_makeup: "platinum_space_buns",
      lighting: "led_strips",
      props: "gothic_mug",
      camera_style: "iphone_cinematic",
      mood_extras: "cute_chaos",
    },
  },
];
