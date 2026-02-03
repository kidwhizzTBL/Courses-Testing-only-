/**
 * Nano Banana Pro Prompt Builder - Configuration & Data Module
 *
 * Contains all camera bodies, lenses, lighting presets, materials,
 * shot geometry, and platform-specific configurations.
 */

const NB_CONFIG = (() => {
  'use strict';

  // ─── Camera Bodies (43 distinct systems) ───
  const CAMERA_BODIES = [
    // Cinema Cameras
    { id: 'arri_alexa_65', name: 'ARRI Alexa 65', category: 'Cinema', sensor: '65mm Open Gate', colorScience: 'ARRI LogC4', grain: 'ultra-fine', notes: 'Large format cinema, exceptional dynamic range' },
    { id: 'arri_alexa_mini_lf', name: 'ARRI Alexa Mini LF', category: 'Cinema', sensor: 'Large Format', colorScience: 'ARRI LogC3', grain: 'fine', notes: 'Compact large format cinema camera' },
    { id: 'arri_alexa_35', name: 'ARRI Alexa 35', category: 'Cinema', sensor: 'Super 35', colorScience: 'ARRI LogC4', grain: 'fine', notes: 'Latest Super 35 with REVEAL Color Science' },
    { id: 'red_v_raptor_xl', name: 'RED V-RAPTOR XL 8K', category: 'Cinema', sensor: 'VV Full Frame', colorScience: 'REDcolor', grain: 'minimal', notes: '8K resolution, high dynamic range' },
    { id: 'red_komodo_x', name: 'RED KOMODO-X 6K', category: 'Cinema', sensor: 'S35 Global Shutter', colorScience: 'REDcolor', grain: 'minimal', notes: 'Compact cinema with global shutter' },
    { id: 'red_dsmc3', name: 'RED DSMC3', category: 'Cinema', sensor: 'VV Sensor', colorScience: 'IPP2', grain: 'ultra-fine', notes: 'Next-gen RED cinema platform' },
    { id: 'sony_venice_2', name: 'Sony VENICE 2', category: 'Cinema', sensor: '8.6K Full Frame', colorScience: 'S-Gamut3', grain: 'fine', notes: 'Dual base ISO, exceptional low light' },
    { id: 'sony_burano', name: 'Sony BURANO', category: 'Cinema', sensor: '8.6K Full Frame', colorScience: 'S-Cinetone', grain: 'fine', notes: 'Compact cinema, built-in IBIS' },
    { id: 'panavision_dxl2', name: 'Panavision DXL2', category: 'Cinema', sensor: '8K Monstro', colorScience: 'Light Iron Color2', grain: 'ultra-fine', notes: 'Panavision-exclusive cinema system' },
    { id: 'panavision_panaflex', name: 'Panavision Panaflex Millennium', category: 'Cinema (Film)', sensor: '35mm Film', colorScience: 'Film Stock Dependent', grain: 'organic-heavy', notes: 'Classic 35mm film camera, organic grain' },
    { id: 'blackmagic_ursa_12k', name: 'Blackmagic URSA Mini Pro 12K', category: 'Cinema', sensor: 'Super 35', colorScience: 'Blackmagic Gen 5', grain: 'fine', notes: '12K resolution, Blackmagic RAW' },
    { id: 'blackmagic_pyxis', name: 'Blackmagic PYXIS 6K', category: 'Cinema', sensor: 'Full Frame', colorScience: 'Blackmagic Gen 5', grain: 'fine', notes: 'Box-style cinema camera' },
    { id: 'canon_c500_iii', name: 'Canon C500 Mark III', category: 'Cinema', sensor: 'Full Frame', colorScience: 'Canon Cinema Gamut', grain: 'fine', notes: 'Modular cinema EOS system' },
    { id: 'canon_c400', name: 'Canon C400', category: 'Cinema', sensor: 'Full Frame', colorScience: 'Cinema Gamut', grain: 'fine', notes: 'Compact professional cinema' },

    // Professional Mirrorless / DSLR
    { id: 'sony_a1', name: 'Sony A1', category: 'Mirrorless', sensor: '50.1MP Full Frame', colorScience: 'S-Cinetone', grain: 'minimal', notes: 'Flagship hybrid stills/video' },
    { id: 'sony_a7rv', name: 'Sony A7R V', category: 'Mirrorless', sensor: '61MP Full Frame', colorScience: 'Creative Look', grain: 'minimal', notes: 'High resolution, AI AF' },
    { id: 'sony_a7siii', name: 'Sony A7S III', category: 'Mirrorless', sensor: '12.1MP Full Frame', colorScience: 'S-Log3', grain: 'ultra-fine', notes: 'Low-light specialist, large photosites' },
    { id: 'sony_fx3', name: 'Sony FX3', category: 'Mirrorless', sensor: '12.1MP Full Frame', colorScience: 'S-Cinetone', grain: 'ultra-fine', notes: 'Cinema-line compact body' },
    { id: 'canon_r5_ii', name: 'Canon EOS R5 Mark II', category: 'Mirrorless', sensor: '45MP Full Frame', colorScience: 'Canon Color', grain: 'minimal', notes: '8K internal, Dual Pixel AF II' },
    { id: 'canon_r3', name: 'Canon EOS R3', category: 'Mirrorless', sensor: '24.1MP Stacked', colorScience: 'Canon Color', grain: 'fine', notes: 'Eye-controlled AF, sports body' },
    { id: 'canon_r1', name: 'Canon EOS R1', category: 'Mirrorless', sensor: '24.2MP Stacked', colorScience: 'Canon Color', grain: 'fine', notes: 'Flagship sports/action body' },
    { id: 'nikon_z9', name: 'Nikon Z9', category: 'Mirrorless', sensor: '45.7MP Stacked', colorScience: 'Nikon Flat Picture Control', grain: 'minimal', notes: 'Flagship hybrid, 8K30' },
    { id: 'nikon_z8', name: 'Nikon Z8', category: 'Mirrorless', sensor: '45.7MP Stacked', colorScience: 'N-Log', grain: 'minimal', notes: 'Compact Z9 equivalent' },
    { id: 'nikon_z6iii', name: 'Nikon Z6 III', category: 'Mirrorless', sensor: '24.5MP Partially Stacked', colorScience: 'N-Log', grain: 'fine', notes: 'Versatile hybrid, N-RAW internal' },
    { id: 'leica_sl3', name: 'Leica SL3', category: 'Mirrorless', sensor: '60MP Full Frame', colorScience: 'Leica Color', grain: 'fine', notes: 'Leica color rendering, L-Mount' },
    { id: 'fuji_gfx100ii', name: 'Fujifilm GFX 100 II', category: 'Medium Format', sensor: '102MP Medium Format', colorScience: 'Fujifilm Film Simulation', grain: 'ultra-fine', notes: 'Medium format, exceptional detail' },
    { id: 'fuji_xh2s', name: 'Fujifilm X-H2S', category: 'Mirrorless', sensor: '26.1MP APS-C Stacked', colorScience: 'Film Simulation', grain: 'fine', notes: 'APS-C flagship, film simulations' },
    { id: 'hasselblad_x2d', name: 'Hasselblad X2D 100C', category: 'Medium Format', sensor: '100MP Medium Format', colorScience: 'Hasselblad Natural Color', grain: 'ultra-fine', notes: 'Iconic medium format, natural tones' },
    { id: 'panasonic_s1h', name: 'Panasonic S1H', category: 'Mirrorless', sensor: '24.2MP Full Frame', colorScience: 'V-Log/V-Gamut', grain: 'fine', notes: 'Full frame video specialist' },
    { id: 'panasonic_gh7', name: 'Panasonic GH7', category: 'Mirrorless', sensor: '25.2MP M43', colorScience: 'V-Log/V-Gamut', grain: 'fine', notes: 'Micro Four Thirds video specialist' },

    // Film Cameras (Classic Emulation)
    { id: 'bolex_h16', name: 'Bolex H16', category: 'Film (16mm)', sensor: '16mm Film', colorScience: 'Kodak Vision3', grain: 'heavy', notes: 'Classic 16mm, documentary aesthetic' },
    { id: 'arri_416', name: 'ARRI 416 Plus', category: 'Film (16mm)', sensor: 'Super 16mm Film', colorScience: 'Film Stock Dependent', grain: 'heavy', notes: 'Super 16mm, indie film look' },
    { id: 'eclair_npm', name: 'Eclair NPR', category: 'Film (16mm)', sensor: '16mm Film', colorScience: 'Film Stock Dependent', grain: 'heavy', notes: 'French New Wave cinema camera' },
    { id: 'mitchell_bnc', name: 'Mitchell BNC', category: 'Film (35mm)', sensor: '35mm Film', colorScience: 'Technicolor', grain: 'organic-medium', notes: 'Golden Age Hollywood camera' },
    { id: 'aaton_penelope', name: 'Aaton Penelope', category: 'Film (35mm)', sensor: '35mm Film', colorScience: 'Film Stock Dependent', grain: 'organic-medium', notes: 'Ergonomic film camera, European cinema' },

    // Vintage / Specialty
    { id: 'polaroid_sx70', name: 'Polaroid SX-70', category: 'Instant', sensor: 'Integral Film', colorScience: 'Polaroid Color', grain: 'heavy-organic', notes: 'Instant film, nostalgic color shift' },
    { id: 'mamiya_rz67', name: 'Mamiya RZ67', category: 'Medium Format Film', sensor: '6x7 Film', colorScience: 'Film Stock Dependent', grain: 'fine-organic', notes: 'Studio medium format, exceptional resolution' },
    { id: 'hasselbladv', name: 'Hasselblad 500C/M', category: 'Medium Format Film', sensor: '6x6 Film', colorScience: 'Film Stock Dependent', grain: 'fine-organic', notes: 'Iconic square format, used on Moon missions' },
    { id: 'linhof_technika', name: 'Linhof Technika', category: 'Large Format', sensor: '4x5 Film', colorScience: 'Film Stock Dependent', grain: 'ultra-fine-organic', notes: 'Large format field camera, extreme detail' },
    { id: 'iphone_16_pro', name: 'iPhone 16 Pro Max', category: 'Smartphone', sensor: '48MP Quad Pixel', colorScience: 'Apple Photographic Styles', grain: 'computational', notes: 'Computational photography, ProRAW' },
    { id: 'gopro_hero13', name: 'GoPro HERO13 Black', category: 'Action', sensor: '27.6MP', colorScience: 'GP-Log', grain: 'fine', notes: 'Action camera, wide angle default' },
    { id: 'dji_inspire3', name: 'DJI Inspire 3', category: 'Drone', sensor: '8K Full Frame', colorScience: 'D-Log M', grain: 'fine', notes: 'Aerial cinema platform' },
  ];

  // ─── Lens Types ───
  const LENS_TYPES = [
    { id: 'wide_angle', name: 'Wide Angle', focalRange: '14-35mm', distortion: 'barrel', fieldOfView: 'wide', description: 'Expansive field of view, environmental context' },
    { id: 'ultra_wide', name: 'Ultra Wide Angle', focalRange: '8-14mm', distortion: 'strong-barrel', fieldOfView: 'ultra-wide', description: 'Extreme field of view, dramatic perspective' },
    { id: 'standard', name: 'Standard/Normal', focalRange: '35-70mm', distortion: 'minimal', fieldOfView: 'natural', description: 'Natural perspective close to human vision' },
    { id: 'telephoto', name: 'Telephoto', focalRange: '70-200mm', distortion: 'pincushion-slight', fieldOfView: 'narrow', description: 'Compressed perspective, subject isolation' },
    { id: 'super_telephoto', name: 'Super Telephoto', focalRange: '200-800mm', distortion: 'pincushion', fieldOfView: 'very-narrow', description: 'Extreme reach, heavy compression' },
    { id: 'macro', name: 'Macro', focalRange: '60-105mm', distortion: 'minimal', fieldOfView: 'narrow', description: 'Extreme close-up, 1:1 magnification' },
    { id: 'fisheye', name: 'Fisheye', focalRange: '8-16mm', distortion: 'extreme-barrel', fieldOfView: '180-degree', description: 'Extreme barrel distortion, 180-degree view' },
    { id: 'tilt_shift', name: 'Tilt-Shift', focalRange: '17-90mm', distortion: 'controlled', fieldOfView: 'standard', description: 'Selective focus plane, architectural correction' },
    { id: 'anamorphic', name: 'Anamorphic', focalRange: '25-75mm', distortion: 'horizontal-squeeze', fieldOfView: 'wide-cinematic', description: 'Horizontal lens flare, oval bokeh, widescreen' },
    { id: 'vintage_prime', name: 'Vintage Prime', focalRange: '35-85mm', distortion: 'character', fieldOfView: 'standard', description: 'Optical imperfections, swirly bokeh, soft edges' },
    { id: 'zoom_cine', name: 'Cinema Zoom', focalRange: '15-40mm / 28-80mm', distortion: 'corrected', fieldOfView: 'variable', description: 'Parfocal zoom, consistent image quality' },
  ];

  // ─── Aperture Stops ───
  const APERTURE_STOPS = [
    { value: 'f/1.0', depth: 'razor-thin', bokeh: 'extreme-creamy', use: 'Artistic shallow focus' },
    { value: 'f/1.2', depth: 'ultra-shallow', bokeh: 'very-creamy', use: 'Portrait separation' },
    { value: 'f/1.4', depth: 'very-shallow', bokeh: 'creamy', use: 'Low light portraiture' },
    { value: 'f/1.8', depth: 'shallow', bokeh: 'smooth', use: 'General portraiture' },
    { value: 'f/2.0', depth: 'shallow', bokeh: 'pleasant', use: 'Balanced shallow focus' },
    { value: 'f/2.8', depth: 'moderate-shallow', bokeh: 'moderate', use: 'Professional standard' },
    { value: 'f/4.0', depth: 'moderate', bokeh: 'subtle', use: 'Landscape/architecture start' },
    { value: 'f/5.6', depth: 'moderate-deep', bokeh: 'minimal', use: 'Group photography' },
    { value: 'f/8.0', depth: 'deep', bokeh: 'none', use: 'Landscape sweet spot' },
    { value: 'f/11', depth: 'very-deep', bokeh: 'none', use: 'Maximum sharpness' },
    { value: 'f/16', depth: 'extreme-deep', bokeh: 'none', use: 'Full scene sharpness' },
    { value: 'f/22', depth: 'maximum', bokeh: 'none', use: 'Maximum depth, diffraction risk' },
  ];

  // ─── Shot Geometry / Framing ───
  const SHOT_GEOMETRY = [
    { id: 'extreme_wide', name: 'Extreme Wide Shot', alias: 'Establishing Shot', description: 'Full environment visible, subject small in frame', storyboard: 'Sets location and context' },
    { id: 'wide', name: 'Wide Shot', alias: 'Full Shot', description: 'Full body of subject visible with environment', storyboard: 'Establishes spatial relationship' },
    { id: 'medium_wide', name: 'Medium Wide Shot', alias: 'American Shot', description: 'Subject from knees up', storyboard: 'Shows body language and action' },
    { id: 'cowboy', name: 'Cowboy Shot', alias: 'American Shot (Classic)', description: 'Subject from mid-thigh up, holster-visible framing', storyboard: 'Western genre iconic framing' },
    { id: 'medium', name: 'Medium Shot', alias: 'Mid Shot', description: 'Subject from waist up', storyboard: 'Character action and dialogue' },
    { id: 'medium_close', name: 'Medium Close-Up', alias: 'Bust Shot', description: 'Subject from chest up', storyboard: 'Emotional engagement with context' },
    { id: 'close_up', name: 'Close-Up', alias: 'CU', description: 'Tight focus on face or object', storyboard: 'Emotion, detail, intimacy' },
    { id: 'extreme_close_up', name: 'Extreme Close-Up', alias: 'ECU', description: 'Single feature fills frame (eye, lips, texture)', storyboard: 'Maximum emotional impact' },
    { id: 'over_shoulder', name: 'Over-the-Shoulder', alias: 'OTS', description: 'Camera behind one subject looking at another', storyboard: 'Dialogue scenes, perspective' },
    { id: 'pov', name: 'Point of View', alias: 'POV Shot', description: 'Camera from subject perspective', storyboard: 'Viewer immersion' },
    { id: 'two_shot', name: 'Two Shot', alias: 'Two-Shot', description: 'Two subjects framed together', storyboard: 'Relationship dynamics' },
    { id: 'group', name: 'Group Shot', alias: 'Ensemble Shot', description: 'Three or more subjects', storyboard: 'Team/group dynamics' },
    { id: 'insert', name: 'Insert Shot', alias: 'Detail Shot', description: 'Close view of specific object or detail', storyboard: 'Narrative emphasis on props/details' },
  ];

  // ─── Camera Angles ───
  const CAMERA_ANGLES = [
    { id: 'eye_level', name: 'Eye Level', degrees: '0', effect: 'Neutral, natural perspective' },
    { id: 'low_angle', name: 'Low Angle', degrees: '15-45 below', effect: 'Power, dominance, heroic' },
    { id: 'high_angle', name: 'High Angle', degrees: '15-45 above', effect: 'Vulnerability, diminishment' },
    { id: 'birds_eye', name: "Bird's Eye View", degrees: '90 above', effect: 'God-like perspective, patterns' },
    { id: 'worms_eye', name: "Worm's Eye View", degrees: '90 below', effect: 'Extreme power, towering' },
    { id: 'dutch_angle', name: 'Dutch Angle', degrees: '15-45 tilt', effect: 'Unease, tension, disorientation' },
    { id: 'overhead', name: 'Overhead / Top-Down', degrees: '80-90 above', effect: 'Flat composition, symmetry' },
    { id: 'canted', name: 'Canted Frame', degrees: '5-15 tilt', effect: 'Subtle unease, dynamic energy' },
  ];

  // ─── Lighting Styles ───
  const LIGHTING_STYLES = [
    { id: 'chiaroscuro', name: 'Chiaroscuro', mood: 'dramatic', shadowDensity: 'extreme', description: 'Strong contrast between light and dark, Renaissance-inspired' },
    { id: 'rembrandt', name: 'Rembrandt Lighting', mood: 'dramatic-portrait', shadowDensity: 'high', description: 'Triangle of light on shadow-side cheek' },
    { id: 'butterfly', name: 'Butterfly / Paramount Lighting', mood: 'glamorous', shadowDensity: 'moderate', description: 'Key light directly above, butterfly shadow under nose' },
    { id: 'split', name: 'Split Lighting', mood: 'mysterious', shadowDensity: 'extreme', description: 'Half face lit, half in shadow' },
    { id: 'broad', name: 'Broad Lighting', mood: 'open', shadowDensity: 'low', description: 'Lit side of face facing camera' },
    { id: 'short', name: 'Short Lighting', mood: 'sculpted', shadowDensity: 'moderate-high', description: 'Shadow side of face facing camera' },
    { id: 'loop', name: 'Loop Lighting', mood: 'natural-portrait', shadowDensity: 'moderate', description: 'Small shadow loop from nose, versatile portrait light' },
    { id: 'high_key', name: 'High Key', mood: 'bright-optimistic', shadowDensity: 'minimal', description: 'Bright, even illumination, minimal shadows' },
    { id: 'low_key', name: 'Low Key', mood: 'dark-moody', shadowDensity: 'heavy', description: 'Predominantly dark with selective highlights' },
    { id: 'golden_hour', name: 'Golden Hour', mood: 'warm-romantic', shadowDensity: 'soft-long', description: 'Warm, directional light with long soft shadows' },
    { id: 'blue_hour', name: 'Blue Hour', mood: 'cool-ethereal', shadowDensity: 'soft', description: 'Cool blue ambient light, pre-dawn or post-sunset' },
    { id: 'neon_noir', name: 'Neon Noir', mood: 'cyberpunk', shadowDensity: 'high-colored', description: 'Colored neon sources, wet reflections, urban night' },
    { id: 'soft_diffused', name: 'Soft Diffused', mood: 'gentle-calm', shadowDensity: 'very-low', description: 'Overcast or large diffusion panel, minimal shadow' },
    { id: 'hard_direct', name: 'Hard Direct', mood: 'intense', shadowDensity: 'sharp', description: 'Small hard source, sharp defined shadows' },
    { id: 'backlit', name: 'Backlit / Rim Light', mood: 'ethereal-heroic', shadowDensity: 'front-heavy', description: 'Light behind subject creating halo/rim' },
    { id: 'tense_action', name: 'Tense Action', mood: 'suspenseful', shadowDensity: 'variable', description: 'Mixed practical sources, motivated by scene elements' },
    { id: 'horror', name: 'Horror / Underlighting', mood: 'terrifying', shadowDensity: 'inverted', description: 'Light from below, unnatural shadow direction' },
    { id: 'three_point', name: 'Three-Point Lighting', mood: 'professional', shadowDensity: 'controlled', description: 'Key, fill, and back light standard setup' },
  ];

  // ─── Light Sources ───
  const LIGHT_SOURCES = [
    { id: 'tungsten', name: 'Tungsten', colorTemp: '3200K', character: 'warm-orange', description: 'Classic warm indoor lighting' },
    { id: 'daylight', name: 'Natural Daylight', colorTemp: '5600K', character: 'neutral-balanced', description: 'Sun as primary source' },
    { id: 'fluorescent', name: 'Fluorescent', colorTemp: '4000-4500K', character: 'green-tint', description: 'Office/institutional lighting' },
    { id: 'led_panel', name: 'LED Panel', colorTemp: '2700-6500K', character: 'adjustable-clean', description: 'Modern continuous production light' },
    { id: 'hmi', name: 'HMI', colorTemp: '5600K', character: 'daylight-balanced-bright', description: 'High-output film production light' },
    { id: 'flash_strobe', name: 'Flash / Strobe', colorTemp: '5500K', character: 'frozen-moment', description: 'Brief intense burst, freezes motion' },
    { id: 'practical', name: 'Practical Lights', colorTemp: 'varies', character: 'scene-motivated', description: 'Lamps, candles, screens visible in scene' },
    { id: 'candle', name: 'Candlelight', colorTemp: '1800K', character: 'ultra-warm-flicker', description: 'Very warm, flickering, intimate' },
    { id: 'neon', name: 'Neon Signs', colorTemp: 'varies-colored', character: 'saturated-color', description: 'Colored neon tubes, urban night scenes' },
    { id: 'moonlight', name: 'Moonlight', colorTemp: '4100K', character: 'cool-silver', description: 'Cool ambient night illumination' },
    { id: 'fire', name: 'Firelight', colorTemp: '2000K', character: 'warm-dancing', description: 'Warm, dynamic, dancing light patterns' },
    { id: 'screen_glow', name: 'Screen Glow', colorTemp: '6500K+', character: 'blue-tech', description: 'Computer/phone screen illumination' },
  ];

  // ─── Materials Library ───
  const MATERIALS = {
    fabrics: [
      'cotton', 'silk', 'satin', 'velvet', 'linen', 'denim', 'leather',
      'suede', 'wool', 'cashmere', 'chiffon', 'organza', 'tulle', 'lace',
      'polyester', 'nylon', 'spandex', 'tweed', 'corduroy', 'flannel',
      'jersey knit', 'mesh', 'sequined fabric', 'brocade', 'taffeta'
    ],
    metals: [
      'brushed steel', 'polished chrome', 'matte aluminum', 'aged bronze',
      'oxidized copper', 'gold leaf', 'rose gold', 'gunmetal', 'titanium',
      'wrought iron', 'brass', 'pewter', 'platinum', 'blackened steel'
    ],
    surfaces: [
      'matte finish', 'glossy finish', 'satin finish', 'textured', 'smooth',
      'rough hewn', 'polished', 'sandblasted', 'hammered', 'brushed',
      'frosted', 'mirror finish', 'anodized', 'patinated', 'weathered'
    ],
    natural: [
      'wood grain', 'marble', 'granite', 'slate', 'limestone', 'sandstone',
      'clay', 'terracotta', 'bamboo', 'cork', 'rattan', 'wicker',
      'river stone', 'obsidian', 'quartz crystal'
    ],
    synthetic: [
      'plastic glossy', 'plastic matte', 'rubber', 'silicone', 'resin',
      'acrylic', 'carbon fiber', 'fiberglass', 'vinyl', 'neoprene',
      'kevlar', 'abs plastic', 'translucent polymer'
    ],
    special: [
      'holographic', 'iridescent', 'pearlescent', 'frosted glass',
      'stained glass', 'crystal', 'gemstone', 'ceramic glazed',
      'enamel', 'lacquered', 'gilded', 'mother of pearl'
    ]
  };

  // ─── Environment Presets ───
  const ENVIRONMENTS = {
    interior: [
      'minimalist studio', 'industrial loft', 'luxury penthouse', 'cozy bedroom',
      'modern kitchen', 'vintage library', 'art gallery', 'recording studio',
      'photography studio', 'corporate office', 'cafe interior', 'restaurant',
      'theater stage', 'hospital room', 'classroom', 'workshop/garage',
      'server room', 'spaceship interior', 'medieval castle interior',
      'japanese tea room', 'victorian parlor', 'underground bunker'
    ],
    exterior: [
      'city street', 'neon-lit alley', 'rooftop terrace', 'beach at sunset',
      'mountain summit', 'forest clearing', 'desert landscape', 'arctic tundra',
      'tropical island', 'suburban neighborhood', 'rural farmland', 'river bank',
      'waterfall', 'garden/park', 'parking garage', 'highway overpass',
      'abandoned building', 'construction site', 'market/bazaar', 'cemetery',
      'sports stadium', 'space station exterior'
    ],
    abstract: [
      'infinite void', 'gradient backdrop', 'geometric shapes', 'particle field',
      'light trails', 'liquid metal', 'crystal cave', 'digital grid',
      'neural network visualization', 'fractal landscape', 'color field',
      'smoke and fog', 'underwater caustics', 'aurora borealis'
    ],
    timePeriod: [
      'prehistoric', 'ancient egypt', 'ancient rome', 'medieval',
      'renaissance', 'victorian era', 'art deco 1920s', 'mid-century modern 1950s',
      'psychedelic 1960s', 'disco 1970s', 'cyberpunk 1980s', 'grunge 1990s',
      'y2k 2000s', 'contemporary modern', 'near future 2040', 'far future 2200',
      'post-apocalyptic', 'steampunk', 'solarpunk', 'dieselpunk'
    ]
  };

  // ─── Weather Conditions ───
  const WEATHER = [
    'clear sky', 'partly cloudy', 'overcast', 'light rain', 'heavy rain',
    'thunderstorm', 'snow falling', 'blizzard', 'fog', 'dense mist',
    'haze', 'dust storm', 'golden hour sun', 'harsh midday sun',
    'twilight', 'starry night', 'aurora', 'hurricane', 'tornado visible'
  ];

  // ─── Time of Day ───
  const TIME_OF_DAY = [
    { id: 'dawn', name: 'Dawn / Pre-sunrise', colorTemp: 'cool-pink', ambient: 'very-low' },
    { id: 'golden_morning', name: 'Golden Hour (Morning)', colorTemp: 'warm-gold', ambient: 'directional-warm' },
    { id: 'morning', name: 'Morning', colorTemp: 'neutral-bright', ambient: 'moderate' },
    { id: 'midday', name: 'Midday', colorTemp: 'neutral-harsh', ambient: 'high-overhead' },
    { id: 'afternoon', name: 'Afternoon', colorTemp: 'warm-neutral', ambient: 'moderate-directional' },
    { id: 'golden_evening', name: 'Golden Hour (Evening)', colorTemp: 'deep-gold-amber', ambient: 'directional-warm' },
    { id: 'dusk', name: 'Dusk / Twilight', colorTemp: 'blue-purple', ambient: 'very-low' },
    { id: 'night', name: 'Night', colorTemp: 'cool-dark', ambient: 'artificial-only' },
    { id: 'blue_hour', name: 'Blue Hour', colorTemp: 'deep-blue', ambient: 'ambient-low' },
    { id: 'midnight', name: 'Midnight', colorTemp: 'dark-cool', ambient: 'minimal' },
  ];

  // ─── Stackable Effects / Film Stocks ───
  const EFFECTS = [
    { id: 'none', name: 'No Effect', description: 'Clean, unprocessed look' },
    { id: 'grain_35mm', name: '35mm Film Grain', description: 'Organic silver halide grain structure' },
    { id: 'grain_16mm', name: '16mm Film Grain', description: 'Heavier, visible grain pattern' },
    { id: 'grain_8mm', name: '8mm Film Grain', description: 'Very heavy, nostalgic grain' },
    { id: 'kodachrome', name: 'Kodachrome', description: 'Rich reds and greens, classic slide film' },
    { id: 'portra_400', name: 'Portra 400', description: 'Natural skin tones, low contrast' },
    { id: 'ektar_100', name: 'Ektar 100', description: 'High saturation, vivid colors' },
    { id: 'tri_x_400', name: 'Tri-X 400 B&W', description: 'Classic black and white, contrasty grain' },
    { id: 'ilford_hp5', name: 'Ilford HP5 B&W', description: 'Smooth B&W, versatile tones' },
    { id: 'cinestill_800t', name: 'CineStill 800T', description: 'Tungsten-balanced, halation glow' },
    { id: 'fuji_c200', name: 'Fuji C200', description: 'Cool tones, consumer film aesthetic' },
    { id: 'cross_process', name: 'Cross-Processed', description: 'Shifted colors, unexpected tonal curves' },
    { id: 'bleach_bypass', name: 'Bleach Bypass', description: 'Desaturated, high contrast, metallic look' },
    { id: 'infrared', name: 'Infrared Film', description: 'False colors, white foliage, surreal' },
    { id: 'vintage_polaroid', name: 'Vintage Polaroid', description: 'Faded edges, warm shift, soft borders' },
    { id: 'vhs_analog', name: 'VHS / Analog Video', description: 'Scan lines, color bleeding, low resolution' },
    { id: 'glitch', name: 'Digital Glitch', description: 'Data corruption artifacts, pixel sorting' },
    { id: 'double_exposure', name: 'Double Exposure', description: 'Two overlaid images, ghostly blend' },
    { id: 'motion_blur', name: 'Motion Blur', description: 'Subject movement streaks' },
    { id: 'tilt_shift_effect', name: 'Tilt-Shift Miniature', description: 'Selective blur creating miniature illusion' },
    { id: 'lens_flare', name: 'Lens Flare', description: 'Anamorphic or circular flare artifacts' },
    { id: 'chromatic_aberration', name: 'Chromatic Aberration', description: 'Color fringing on edges' },
    { id: 'vignette', name: 'Vignette', description: 'Darkened edges, center focus' },
    { id: 'fog_diffusion', name: 'Fog / Diffusion Filter', description: 'Softened highlights, dreamy glow' },
  ];

  // ─── Aspect Ratios ───
  const ASPECT_RATIOS = [
    { id: '1:1', name: 'Square (1:1)', platform: 'Instagram Feed', pixels: '1024x1024' },
    { id: '4:3', name: 'Standard (4:3)', platform: 'iPad/Tablet', pixels: '1024x768' },
    { id: '3:2', name: 'Classic Photo (3:2)', platform: 'DSLR Standard', pixels: '1536x1024' },
    { id: '16:9', name: 'Widescreen (16:9)', platform: 'YouTube/TV', pixels: '1920x1080' },
    { id: '9:16', name: 'Vertical (9:16)', platform: 'TikTok/Stories', pixels: '1080x1920' },
    { id: '21:9', name: 'Ultra-Wide (21:9)', platform: 'Cinema Scope', pixels: '2560x1080' },
    { id: '2.39:1', name: 'Anamorphic (2.39:1)', platform: 'Film Theatrical', pixels: '2390x1000' },
    { id: '4:5', name: 'Portrait (4:5)', platform: 'Instagram Portrait', pixels: '1080x1350' },
    { id: '3:4', name: 'Tall Standard (3:4)', platform: 'Pinterest', pixels: '1024x1365' },
  ];

  // ─── Resolution Presets ───
  const RESOLUTIONS = [
    { id: '1k', name: '1K', description: 'Fast preview', quality: 'draft' },
    { id: '2k', name: '2K', description: 'Standard quality', quality: 'standard' },
    { id: '4k', name: '4K', description: 'High quality, production-ready', quality: 'production' },
  ];

  // ─── Social Media Platform Presets ───
  const SOCIAL_PRESETS = {
    twitter: {
      name: 'X (Twitter)',
      aspectRatio: '16:9',
      style: 'high-engagement viral',
      tones: ['witty', 'provocative', 'informative', 'meme-worthy'],
      formats: ['threads', 'hooks', 'single image', 'carousel'],
      maxChars: 280
    },
    linkedin: {
      name: 'LinkedIn',
      aspectRatio: '1:1',
      style: 'professional polished',
      tones: ['authoritative', 'inspirational', 'educational', 'thought-leadership'],
      formats: ['headshots', 'carousels', 'infographics', 'event photos'],
      maxChars: 3000
    },
    instagram: {
      name: 'Instagram',
      aspectRatio: '1:1',
      style: 'aesthetic-first',
      tones: ['aspirational', 'warm', 'artistic', 'lifestyle'],
      formats: ['square feed', 'stories 9:16', 'reels 9:16', 'carousel'],
      maxChars: 2200
    },
    tiktok: {
      name: 'TikTok',
      aspectRatio: '9:16',
      style: 'dynamic action',
      tones: ['trendy', 'fun', 'authentic', 'educational'],
      formats: ['vertical video thumbnail', 'cover image', 'overlay graphic'],
      maxChars: 2200
    },
    reddit: {
      name: 'Reddit',
      aspectRatio: '16:9',
      style: 'informative clean',
      tones: ['analytical', 'detailed', 'community-driven', 'factual'],
      formats: ['summaries', 'infographics', 'comparison images', 'diagrams'],
      maxChars: 40000
    },
    youtube: {
      name: 'YouTube',
      aspectRatio: '16:9',
      style: 'thumbnail-optimized',
      tones: ['exciting', 'clickable', 'professional', 'energetic'],
      formats: ['thumbnail 1280x720', 'banner 2560x1440', 'end screen'],
      maxChars: 5000
    },
    pinterest: {
      name: 'Pinterest',
      aspectRatio: '2:3',
      style: 'vertical aesthetic',
      tones: ['inspirational', 'elegant', 'DIY', 'aspirational'],
      formats: ['vertical pin', 'idea pin', 'product pin', 'infographic pin'],
      maxChars: 500
    }
  };

  // ─── E-commerce Product Presets ───
  const ECOMMERCE_PRESETS = {
    product_hero: {
      name: 'Product Hero Shot',
      background: 'clean white studio',
      lighting: 'soft diffused three-point',
      angle: 'slight-above eye level',
      notes: 'Clean, well-lit, minimal shadows'
    },
    lifestyle: {
      name: 'Lifestyle Context',
      background: 'natural environment',
      lighting: 'golden hour or soft natural',
      angle: 'eye level, environmental',
      notes: 'Product in use, aspirational setting'
    },
    flat_lay: {
      name: 'Flat Lay',
      background: 'textured surface',
      lighting: 'overhead soft diffused',
      angle: 'top-down 90 degrees',
      notes: 'Arranged composition with accessories'
    },
    scale_shot: {
      name: 'Scale Reference',
      background: 'neutral with hand or common object',
      lighting: 'even studio',
      angle: 'eye level',
      notes: 'Shows product size relative to familiar objects'
    },
    detail_macro: {
      name: 'Detail / Macro',
      background: 'blurred or minimal',
      lighting: 'focused spot with fill',
      angle: 'close-up various',
      notes: 'Texture, craftsmanship, material quality'
    },
    packaging: {
      name: 'Packaging Shot',
      background: 'brand-consistent',
      lighting: 'studio three-point',
      angle: 'three-quarter view',
      notes: 'Product with packaging, unboxing feel'
    }
  };

  // ─── Tone & Audience Presets ───
  const TONE_PRESETS = [
    { id: 'formal', name: 'Formal', description: 'Professional, polished, corporate-ready' },
    { id: 'casual', name: 'Casual', description: 'Relaxed, approachable, conversational' },
    { id: 'persuasive', name: 'Persuasive', description: 'Compelling, action-oriented, sales-driven' },
    { id: 'editorial', name: 'Editorial', description: 'Magazine-quality, curated, storytelling' },
    { id: 'luxury', name: 'Luxury', description: 'Premium, exclusive, aspirational' },
    { id: 'minimalist', name: 'Minimalist', description: 'Clean, simple, essential elements only' },
    { id: 'bold', name: 'Bold / High Impact', description: 'Loud, attention-grabbing, maximal contrast' },
    { id: 'retro', name: 'Retro / Nostalgic', description: 'Vintage feel, throwback aesthetics' },
    { id: 'futuristic', name: 'Futuristic', description: 'Sci-fi, tech-forward, innovative feel' },
    { id: 'organic', name: 'Organic / Natural', description: 'Earth tones, sustainable, authentic feel' },
  ];

  // ─── Composition Rules ───
  const COMPOSITION_RULES = [
    { id: 'rule_of_thirds', name: 'Rule of Thirds', description: 'Subject placed at grid intersections' },
    { id: 'golden_ratio', name: 'Golden Ratio / Spiral', description: 'Fibonacci-based composition' },
    { id: 'symmetry', name: 'Symmetrical', description: 'Mirror balance, formal composition' },
    { id: 'leading_lines', name: 'Leading Lines', description: 'Lines guiding eye to subject' },
    { id: 'frame_within_frame', name: 'Frame Within Frame', description: 'Natural framing elements around subject' },
    { id: 'negative_space', name: 'Negative Space', description: 'Intentional empty space for emphasis' },
    { id: 'centered', name: 'Centered Subject', description: 'Subject directly in center of frame' },
    { id: 'diagonal', name: 'Diagonal Composition', description: 'Dynamic diagonal lines create energy' },
    { id: 'fill_frame', name: 'Fill the Frame', description: 'Subject fills entire composition' },
    { id: 'pattern_repetition', name: 'Pattern / Repetition', description: 'Repeated elements create rhythm' },
  ];

  // ─── Quality Settings ───
  const QUALITY_PRESETS = {
    draft: { steps: 20, cfg: 7, detail: 'standard', postProcess: 'none' },
    standard: { steps: 30, cfg: 7.5, detail: 'high', postProcess: 'sharpening' },
    production: { steps: 50, cfg: 8, detail: 'ultra', postProcess: 'full' },
    cinematic: { steps: 75, cfg: 8.5, detail: 'maximum', postProcess: 'film-grade' },
  };

  // ─── LLM Models for Prompt Refinement ───
  const LLM_MODELS = [
    { id: 'gemini_pro', name: 'Gemini Pro', provider: 'Google', strengths: 'Native image understanding, search grounding' },
    { id: 'gpt4', name: 'GPT-4o', provider: 'OpenAI', strengths: 'Strong reasoning, structured outputs' },
    { id: 'claude', name: 'Claude', provider: 'Anthropic', strengths: 'Nuanced language, long context' },
    { id: 'grok', name: 'Grok', provider: 'xAI', strengths: 'Real-time data, conversational' },
    { id: 'deepseek', name: 'DeepSeek', provider: 'DeepSeek', strengths: 'Code and technical optimization' },
  ];

  // ─── Subject Pose Library ───
  const POSE_LIBRARY = [
    'standing neutral', 'standing confident', 'standing casual leaning', 'standing heroic',
    'sitting relaxed', 'sitting formal', 'sitting cross-legged', 'sitting on edge',
    'walking forward', 'walking away', 'running', 'jumping',
    'crouching', 'kneeling', 'lying down', 'lying on side',
    'arms crossed', 'hands in pockets', 'hand on chin thinking', 'pointing',
    'waving', 'dancing', 'fighting stance', 'yoga pose',
    'looking over shoulder', 'profile view', 'three-quarter turn', 'back to camera',
    'interacting with object', 'holding product', 'typing', 'reading',
    'talking on phone', 'laughing', 'contemplative', 'surprised',
  ];

  // Public API
  return {
    CAMERA_BODIES,
    LENS_TYPES,
    APERTURE_STOPS,
    SHOT_GEOMETRY,
    CAMERA_ANGLES,
    LIGHTING_STYLES,
    LIGHT_SOURCES,
    MATERIALS,
    ENVIRONMENTS,
    WEATHER,
    TIME_OF_DAY,
    EFFECTS,
    ASPECT_RATIOS,
    RESOLUTIONS,
    SOCIAL_PRESETS,
    ECOMMERCE_PRESETS,
    TONE_PRESETS,
    COMPOSITION_RULES,
    QUALITY_PRESETS,
    LLM_MODELS,
    POSE_LIBRARY,

    // Helper methods
    getCameraById(id) {
      return CAMERA_BODIES.find(c => c.id === id);
    },
    getLensById(id) {
      return LENS_TYPES.find(l => l.id === id);
    },
    getCamerasByCategory(category) {
      return CAMERA_BODIES.filter(c => c.category === category);
    },
    getCameraCategories() {
      return [...new Set(CAMERA_BODIES.map(c => c.category))];
    },
    getMaterialsByCategory(category) {
      return MATERIALS[category] || [];
    },
    getAllMaterialCategories() {
      return Object.keys(MATERIALS);
    }
  };
})();
