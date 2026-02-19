// ─── PHOTOSHOOT EXPANDER — Variation System ───────────────────────────────────
// These variations are injected as REPLACEMENTS for the pose/angle/emotion
// portion of the base prompt while keeping 100% of the original details.
// Designed for Gemini Pro natural language format.

export type VariationType = "pose" | "angle" | "emotion" | "framing";

export type Variation = {
  id: string;
  label: string;
  emoji: string;
  type: VariationType;
  typeLabel: string;
  shortDesc: string; // shown on the chip
  injection: string; // the sentence fragment injected to override pose/angle/emotion
  carouselPosition?: string; // suggested slot in an IG carousel (e.g. "Slide 1 - Hook")
};

export const VARIATION_TYPES = [
  { id: "pose", label: "Pose", emoji: "🧍" },
  { id: "angle", label: "Camera Angle", emoji: "📐" },
  { id: "emotion", label: "Expression / Emotion", emoji: "🎭" },
  { id: "framing", label: "Framing / Crop", emoji: "🖼️" },
] as const;

export const POSE_VARIATIONS: Variation[] = [
  {
    id: "pose_leaning_wall",
    label: "Lean Against Wall",
    emoji: "🧱",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Casual wall lean",
    carouselPosition: "Slide 1 — Hook Shot",
    injection:
      "She is leaning casually against the wall with one shoulder touching it, arms loosely crossed or one hand raised near her face, relaxed and effortlessly cool body language.",
  },
  {
    id: "pose_sitting_floor",
    label: "Sitting on Floor",
    emoji: "🛋️",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Floor sit — intimate",
    carouselPosition: "Slide 2 — Intimate",
    injection:
      "She is sitting on the floor with her knees pulled up or legs crossed, slightly hugging her knees, the low angle gives an intimate and grounded feeling.",
  },
  {
    id: "pose_lying_down",
    label: "Lying Down",
    emoji: "😴",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Lying — dreamy",
    carouselPosition: "Slide 3 — Dreamy",
    injection:
      "She is lying on her back or side, head resting on a pillow or arm, her body fully relaxed and reclined, the composition shot from above or at bed level.",
  },
  {
    id: "pose_looking_away",
    label: "Looking Away — Profile",
    emoji: "↗️",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Profile — cinematic",
    carouselPosition: "Slide 4 — Cinematic",
    injection:
      "She is turned slightly to the side, looking away from the camera toward the distance, her profile beautifully lit, an elegant and contemplative pose.",
  },
  {
    id: "pose_hands_face",
    label: "Hands Near Face",
    emoji: "🤲",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Hands frame face",
    carouselPosition: "Slide 5 — Detail",
    injection:
      "Both her hands are raised near her face — fingers lightly touching her cheek or resting under her chin, her rings and nail details visible, the pose draws the eye directly to her face.",
  },
  {
    id: "pose_over_shoulder",
    label: "Over-the-Shoulder Turn",
    emoji: "👀",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Coy look back",
    carouselPosition: "Slide 6 — Coy Finale",
    injection:
      "She is turned with her back slightly toward the camera and is looking back over her shoulder with a coy and knowing expression, her hair falling across her face.",
  },
  {
    id: "pose_arms_up",
    label: "Arms Raised / Stretched",
    emoji: "🙆",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Stretch — carefree",
    carouselPosition: "Slide 2 — Energy",
    injection:
      "Her arms are raised or stretching above her head, a natural carefree gesture that elongates her figure and gives the photo energy and movement.",
  },
  {
    id: "pose_sitting_edge",
    label: "Perched on Edge",
    emoji: "🪑",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Perched — editorial",
    carouselPosition: "Slide 3 — Editorial",
    injection:
      "She is perched on the edge of a surface — bed frame, table, or windowsill — feet dangling or legs elegantly positioned, an editorial and composed seated pose.",
  },
  {
    id: "pose_walking",
    label: "Mid-Walk / In Motion",
    emoji: "🚶",
    type: "pose",
    typeLabel: "Pose",
    shortDesc: "Motion — dynamic",
    carouselPosition: "Slide 4 — Dynamic",
    injection:
      "She is caught mid-stride walking toward or past the camera, hair and fabric moving slightly with the motion, a dynamic and candid sense of movement and life.",
  },
];

export const ANGLE_VARIATIONS: Variation[] = [
  {
    id: "angle_straight_on",
    label: "Straight On — Eye Level",
    emoji: "👁️",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Eye level — direct",
    carouselPosition: "Slide 1 — Hero",
    injection:
      "The camera is positioned exactly at her eye level, shooting straight on for a direct, honest, and powerful frontal composition.",
  },
  {
    id: "angle_slightly_above",
    label: "Slightly Above",
    emoji: "⬆️",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Above — flattering",
    carouselPosition: "Slide 2 — Flattering",
    injection:
      "The camera is positioned slightly above eye level looking gently down at her, the most flattering selfie angle that opens up the eyes and lengthens the neck.",
  },
  {
    id: "angle_low_dramatic",
    label: "Low Angle — Dramatic",
    emoji: "⬇️",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Low — powerful",
    carouselPosition: "Slide 3 — Power",
    injection:
      "The camera is positioned very low, shooting upward at a dramatic angle, making her appear powerful and towering, a bold editorial perspective.",
  },
  {
    id: "angle_dutch_tilt",
    label: "Dutch Tilt",
    emoji: "↗️",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Tilted — alt energy",
    carouselPosition: "Slide 4 — Alt Energy",
    injection:
      "The camera frame is tilted at a deliberate Dutch angle, the horizon line diagonal, creating a dynamic and edgy alternative energy in the composition.",
  },
  {
    id: "angle_birds_eye",
    label: "Bird's Eye / Top Down",
    emoji: "🦅",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Top-down — flat lay vibe",
    carouselPosition: "Slide 5 — Unique",
    injection:
      "The camera is positioned directly overhead in a bird's-eye-view top-down shot, looking straight down at her from above, a striking and unconventional social media composition.",
  },
  {
    id: "angle_three_quarter",
    label: "Three-Quarter Turn",
    emoji: "↙️",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "¾ turn — classic",
    carouselPosition: "Slide 2 — Classic",
    injection:
      "She is positioned at a three-quarter angle to the camera — not fully frontal and not fully profile — a classically flattering portrait composition that shows dimension.",
  },
  {
    id: "angle_through_doorway",
    label: "Through Doorway / Frame",
    emoji: "🚪",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Framed — cinematic",
    carouselPosition: "Slide 6 — Artsy",
    injection:
      "The shot is composed through an environmental frame — a doorway, window frame, or opening — creating layers of depth and a voyeuristic cinematic framing device.",
  },
  {
    id: "angle_extreme_closeup",
    label: "Extreme Close-Up",
    emoji: "🔬",
    type: "angle",
    typeLabel: "Camera Angle",
    shortDesc: "Macro — detail focus",
    carouselPosition: "Slide 5 — Detail Hero",
    injection:
      "An extreme close-up crop focused on a single feature — her eyes, lips, or hands — filling the entire frame with intimate detail and beauty.",
  },
];

export const EMOTION_VARIATIONS: Variation[] = [
  {
    id: "emo_blank_stare",
    label: "Blank Ethereal Stare",
    emoji: "🫥",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Empty — ethereal",
    carouselPosition: "Slide 1 — Striking Opener",
    injection:
      "Her expression is completely blank and ethereal — no smile, no obvious emotion, just a hauntingly empty gaze directly into the camera that draws the viewer in completely.",
  },
  {
    id: "emo_soft_smile",
    label: "Soft Secret Smile",
    emoji: "🙂",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Subtle smile — warm",
    carouselPosition: "Slide 3 — Approachable",
    injection:
      "She has the tiniest hint of a soft smile, as if she is keeping a beautiful secret — warm and approachable without being overtly cheerful.",
  },
  {
    id: "emo_genuine_laugh",
    label: "Genuine Laugh / Joy",
    emoji: "😄",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Laughing — real",
    carouselPosition: "Slide 4 — Relatable",
    injection:
      "She is caught in a moment of genuine laughter or amusement, eyes slightly squinted, head tilted back — candid and joyful in a completely authentic way.",
  },
  {
    id: "emo_sad_beautiful",
    label: "Beautifully Sad",
    emoji: "🥹",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Sad — poetic",
    carouselPosition: "Slide 2 — Emotional Hook",
    injection:
      "Her expression carries a beautifully heartbreaking sadness — slightly downcast eyes, soft lips parted, a deeply poetic and emotionally resonant look.",
  },
  {
    id: "emo_defiant",
    label: "Defiant / Fierce",
    emoji: "😤",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Fierce — powerful",
    carouselPosition: "Slide 1 — Power Opener",
    injection:
      "Her expression is openly defiant and fierce — chin slightly lifted, eyes blazing with intensity, the powerful look of a woman who answers to no one.",
  },
  {
    id: "emo_daydreaming",
    label: "Lost in a Daydream",
    emoji: "☁️",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Dreamy — soft",
    carouselPosition: "Slide 5 — Wind-Down",
    injection:
      "She appears completely lost in a daydream — her gaze is soft and unfocused, looking past the camera toward something only she can see, a dreamy and interior emotional state.",
  },
  {
    id: "emo_smirk",
    label: "Knowing Smirk",
    emoji: "😏",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Smirk — confident",
    carouselPosition: "Slide 6 — Closer",
    injection:
      "She wears a slow confident smirk — one corner of her lips raised slightly, a knowing and self-assured expression that radiates dark charm and personality.",
  },
  {
    id: "emo_eyes_closed",
    label: "Eyes Closed / Inner World",
    emoji: "🧘",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Eyes closed — ethereal",
    carouselPosition: "Slide 4 — Ethereal",
    injection:
      "Her eyes are gently closed, lashes resting on her cheeks, a serene and otherworldly expression as if she is deeply in her own inner world — peaceful yet mysterious.",
  },
  {
    id: "emo_sultry",
    label: "Sultry Heavy-Lidded",
    emoji: "🌹",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Sultry — magnetic",
    carouselPosition: "Slide 2 — Magnetic",
    injection:
      "Her eyes are heavy-lidded and sultry, lips slightly parted, her gaze magnetic and deeply expressive — a powerfully captivating alt model expression.",
  },
  {
    id: "emo_candid_distracted",
    label: "Candid — Not Looking",
    emoji: "👁️‍🗨️",
    type: "emotion",
    typeLabel: "Expression",
    shortDesc: "Candid — natural",
    carouselPosition: "Slide 3 — Candid",
    injection:
      "She is not looking at the camera at all — a genuine candid moment where she appears completely unaware of being photographed, totally natural and authentic.",
  },
];

export const FRAMING_VARIATIONS: Variation[] = [
  {
    id: "frame_tight_face",
    label: "Face Only — Tight Crop",
    emoji: "🎯",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Face only — intense",
    carouselPosition: "Slide 5 — Beauty Detail",
    injection:
      "The frame is cropped tightly to show only her face — forehead to chin, no neck — an intensely intimate and beauty-focused composition.",
  },
  {
    id: "frame_chest_up",
    label: "Chest-Up / Bust Portrait",
    emoji: "🫀",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Bust — classic",
    carouselPosition: "Slide 2 — Classic Portrait",
    injection:
      "The frame is cropped from just below the chest upward, a classic bust portrait composition that balances face and outfit beautifully.",
  },
  {
    id: "frame_waist_up",
    label: "Waist-Up / Half Body",
    emoji: "📏",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Half body — editorial",
    carouselPosition: "Slide 3 — Editorial",
    injection:
      "The frame captures her from the waist up, showing the full context of her outfit on top while keeping the face as the focal point — a versatile editorial portrait crop.",
  },
  {
    id: "frame_full_body",
    label: "Full Body — Head to Toe",
    emoji: "🧍",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Full body — outfit hero",
    carouselPosition: "Slide 1 — Outfit Reveal",
    injection:
      "The frame captures her entire body from head to toe, the full outfit visible, the composition carefully balanced to show everything from her hair to her shoes.",
  },
  {
    id: "frame_detail_shot",
    label: "Detail / Texture Shot",
    emoji: "🔍",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Detail — texture focus",
    carouselPosition: "Slide 6 — Texture Close-Up",
    injection:
      "An extreme detail shot that fills the entire frame with a specific texture or detail — the fabric of her outfit, her jewelry, her hair, or her makeup — a close-up story-within-a-story.",
  },
  {
    id: "frame_negative_space",
    label: "Negative Space Composition",
    emoji: "🌌",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Minimalist — spacious",
    carouselPosition: "Slide 4 — Artsy",
    injection:
      "The composition deliberately leaves a large amount of negative space — she occupies a small but powerful portion of the frame, surrounded by deliberate empty space, a minimalist editorial choice.",
  },
  {
    id: "frame_environmental",
    label: "Environmental Wide Shot",
    emoji: "🌍",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Wide — sense of place",
    carouselPosition: "Slide 1 — Establishing",
    injection:
      "A wide environmental frame showing her in full context within her surroundings — she is a smaller element in the larger scene, establishing a strong sense of place and atmosphere.",
  },
  {
    id: "frame_symmetrical",
    label: "Perfect Symmetry",
    emoji: "⚖️",
    type: "framing",
    typeLabel: "Framing",
    shortDesc: "Symmetrical — striking",
    carouselPosition: "Slide 3 — Striking",
    injection:
      "The composition is perfectly symmetrical — she is centered in the frame with equal weight on both sides, creating a striking, deliberate, and visually satisfying balance.",
  },
];

// ── CAROUSEL PRESET SEQUENCES ──────────────────────────────────────────────────
// Pre-built photoshoot sequences for common social content formats

export type CarouselSequence = {
  id: string;
  label: string;
  emoji: string;
  description: string;
  variationIds: string[];
};

export const CAROUSEL_SEQUENCES: CarouselSequence[] = [
  {
    id: "ig_carousel_classic",
    label: "Instagram Carousel — Classic",
    emoji: "🖼️",
    description: "6 slides: hook → detail → emotion → candid → close-up → back look",
    variationIds: [
      "angle_straight_on",
      "frame_waist_up",
      "emo_genuine_laugh",
      "emo_candid_distracted",
      "frame_tight_face",
      "pose_over_shoulder",
    ],
  },
  {
    id: "ig_carousel_editorial",
    label: "Dark Editorial Shoot",
    emoji: "📖",
    description: "5 slides: full body → profile → hands detail → fierce → low angle",
    variationIds: [
      "frame_full_body",
      "angle_three_quarter",
      "frame_detail_shot",
      "emo_defiant",
      "angle_low_dramatic",
    ],
  },
  {
    id: "ig_carousel_cozy",
    label: "Cozy Day Carousel",
    emoji: "☕",
    description: "5 slides: lying → sitting floor → dreamy → soft smile → eyes closed",
    variationIds: [
      "pose_lying_down",
      "pose_sitting_floor",
      "emo_daydreaming",
      "emo_soft_smile",
      "emo_eyes_closed",
    ],
  },
  {
    id: "tiktok_thumbnails",
    label: "TikTok Thumbnail Set",
    emoji: "🎵",
    description: "4 variations: blank stare → smirk → laugh → sultry",
    variationIds: [
      "emo_blank_stare",
      "emo_smirk",
      "emo_genuine_laugh",
      "emo_sultry",
    ],
  },
  {
    id: "alt_model_portfolio",
    label: "Alt Model Portfolio",
    emoji: "🖤",
    description: "6 shots: full body → bust → dutch tilt → look away → hands face → extreme CU",
    variationIds: [
      "frame_full_body",
      "frame_chest_up",
      "angle_dutch_tilt",
      "pose_looking_away",
      "pose_hands_face",
      "angle_extreme_closeup",
    ],
  },
];

export const ALL_VARIATIONS: Variation[] = [
  ...POSE_VARIATIONS,
  ...ANGLE_VARIATIONS,
  ...EMOTION_VARIATIONS,
  ...FRAMING_VARIATIONS,
];
