import pulseAncPro from '../assets/images/pulse-anc-pro.svg';
import echoBudsAir from '../assets/images/echo-buds-air.svg';
import waveDeskBar from '../assets/images/wave-desk-bar.svg';
import slateDacAmp from '../assets/images/slate-dac-amp.svg';
import orbitWatchS3 from '../assets/images/orbit-watch-s3.svg';
import novaRingFit from '../assets/images/nova-ring-fit.svg';
import strideBandLite from '../assets/images/stride-band-lite.svg';
import auraFocusGlasses from '../assets/images/aura-focus-glasses.svg';
import lumenDeskHalo from '../assets/images/lumen-desk-halo.svg';
import atmosAirCube from '../assets/images/atmos-air-cube.svg';
import beaconSmartHub from '../assets/images/beacon-smart-hub.svg';
import prismAmbientStrip from '../assets/images/prism-ambient-strip.svg';
import voltGan100 from '../assets/images/volt-gan-100.svg';
import dockPro11 from '../assets/images/dock-pro-11.svg';
import apexMech75 from '../assets/images/apex-mech-75.svg';
import magStandDuo from '../assets/images/mag-stand-duo.svg';

export type CategoryId = 'audio' | 'wearables' | 'smart-home' | 'accessories';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  stock: StockStatus;
  stockCount: number;
  trending?: boolean;
  isNew?: boolean;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  finish: string;
  dimensions: string;
  weight: string;
  warranty: string;
  highlights: string[];
  specs: ProductSpec[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'audio',
    name: 'Audio',
    description: 'Studio-tuned headphones, earbuds, and desktop acoustics.',
    image: pulseAncPro,
    imageAlt: 'Nexbit Pulse ANC Pro over-ear headphones',
  },
  {
    id: 'wearables',
    name: 'Wearables',
    description: 'Quiet sensors and all-day watches built for real routines.',
    image: orbitWatchS3,
    imageAlt: 'Nexbit Orbit Watch S3 smartwatch',
  },
  {
    id: 'smart-home',
    name: 'Smart Home',
    description: 'Calm desk lighting, clean air, and local-first automation.',
    image: lumenDeskHalo,
    imageAlt: 'Nexbit Lumen Monitor Light Bar with wireless dimmer',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'GaN power, single-cable docks, and tactile input hardware.',
    image: apexMech75,
    imageAlt: 'Nexbit Apex 75 low-profile mechanical keyboard',
  },
];

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  audio: 'Audio',
  wearables: 'Wearables',
  'smart-home': 'Smart Home',
  accessories: 'Accessories',
};

export const PRODUCTS: Product[] = [
  {
    id: 'pulse-anc-pro',
    name: 'Pulse ANC Pro Headphones',
    category: 'audio',
    price: 14999,
    compareAtPrice: 17999,
    rating: 4.8,
    reviewCount: 342,
    stock: 'in-stock',
    stockCount: 28,
    trending: true,
    shortDescription: 'Over-ear hybrid ANC with 48-hour battery and multipoint Bluetooth.',
    description:
      'Engineered for open offices and long-haul flights, Pulse ANC Pro pairs dual feedforward microphones with 40 mm beryllium-coated drivers. Switch between two paired devices without dropping a call, and fold flat inside its woven travel shell.',
    image: pulseAncPro,
    imageAlt: 'Nexbit Pulse ANC Pro Headphones in Graphite Navy',
    finish: 'Graphite Navy',
    dimensions: '198 × 164 × 82 mm',
    weight: '264 g',
    warranty: '2 years',
    highlights: [
      'Up to 42 dB adaptive noise cancellation',
      '48 hours playback (ANC on) via USB-C fast charge',
      'Multipoint pairing across laptop and phone',
    ],
    specs: [
      { label: 'Driver Size', value: '40 mm dynamic' },
      { label: 'Battery Life', value: '48 h ANC on / 62 h off' },
      { label: 'Connectivity', value: 'Bluetooth 5.4, 3.5 mm, USB-C audio' },
      { label: 'Codecs', value: 'LDAC, AAC, SBC' },
      { label: 'Microphones', value: '6 beamforming mics' },
      { label: 'Weight', value: '264 g' },
    ],
  },
  {
    id: 'echo-buds-air',
    name: 'Echo Buds Air',
    category: 'audio',
    price: 5499,
    rating: 4.6,
    reviewCount: 218,
    stock: 'in-stock',
    stockCount: 46,
    trending: true,
    shortDescription: 'Featherweight wireless earbuds with crisp quad-mic call clarity.',
    description:
      'Echo Buds Air sit lightly for hours of video calls and deep work. Wind-shielded microphones isolate your voice on busy streets while a matte charging case tops them up three full times.',
    image: echoBudsAir,
    imageAlt: 'Nexbit Echo Buds Air with matte charging case',
    finish: 'Frost Slate',
    dimensions: '58 × 46 × 24 mm (case)',
    weight: '4.1 g per earbud',
    warranty: '1 year',
    highlights: [
      '32 hours total listening with Qi wireless case',
      'IP55 sweat and rain resistance',
      'Low-latency mode for video editing and calls',
    ],
    specs: [
      { label: 'Driver Size', value: '11 mm composite' },
      { label: 'Battery Life', value: '8 h buds / 32 h total' },
      { label: 'Water Rating', value: 'IP55' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 multipoint' },
      { label: 'Charging', value: 'USB-C & Qi wireless' },
      { label: 'Weight', value: '4.1 g each / 42 g case' },
    ],
  },
  {
    id: 'wave-desk-bar',
    name: 'Wave Mini Soundbar',
    category: 'audio',
    price: 6999,
    rating: 4.5,
    reviewCount: 94,
    stock: 'in-stock',
    stockCount: 19,
    shortDescription: 'Low-profile under-monitor soundbar with USB-C and optical input.',
    description:
      'Built to tuck cleanly beneath a 27-inch display, Wave Mini Soundbar delivers balanced mids for podcasts, standups, and studio mixes without cluttering your desk with satellite speakers.',
    image: waveDeskBar,
    imageAlt: 'Nexbit Wave Mini Soundbar for desktop monitors',
    finish: 'Matte Charcoal',
    dimensions: '410 × 68 × 72 mm',
    weight: '1.15 kg',
    warranty: '2 years',
    highlights: [
      'Single USB-C cable carries both power and audio',
      'Dialogue clarity preset for late-night calls',
      'Dedicated tactile front volume strip',
    ],
    specs: [
      { label: 'Output Power', value: '24 W RMS (2 × 12 W)' },
      { label: 'Frequency Response', value: '68 Hz – 20 kHz' },
      { label: 'Inputs', value: 'USB-C, Optical, 3.5 mm Aux, BT 5.3' },
      { label: 'Enclosure', value: 'Acoustic ABS + anodized grille' },
      { label: 'Dimensions', value: '410 × 68 × 72 mm' },
      { label: 'Weight', value: '1.15 kg' },
    ],
  },
  {
    id: 'slate-dac-amp',
    name: 'Slate USB-C DAC',
    category: 'audio',
    price: 3799,
    rating: 4.7,
    reviewCount: 76,
    stock: 'low-stock',
    stockCount: 5,
    isNew: true,
    shortDescription: 'Pocket lossless headphone amplifier with tempered glass window.',
    description:
      'Drive wired studio headphones from any laptop or phone with vanishingly low noise floor. Slate features hardware gain switching, independent volume steps, and a CNC-milled aluminum housing.',
    image: slateDacAmp,
    imageAlt: 'Nexbit Slate USB-C DAC headphone amplifier',
    finish: 'Space Slate',
    dimensions: '54 × 24 × 11 mm',
    weight: '22 g',
    warranty: '1 year',
    highlights: [
      'Supports PCM up to 32-bit / 384 kHz & DSD256',
      'Dual gain toggle for IEMs and 300 Ω cans',
      'Braided replaceable USB-C interconnect',
    ],
    specs: [
      { label: 'DAC Chipset', value: 'Dual CS43131 architecture' },
      { label: 'Output Power', value: '210 mW @ 32 Ω' },
      { label: 'Signal-to-Noise', value: '126 dB' },
      { label: 'Output Jack', value: '3.5 mm single-ended' },
      { label: 'Host Interface', value: 'USB-C (UAC 2.0)' },
      { label: 'Weight', value: '22 g' },
    ],
  },
  {
    id: 'orbit-watch-s3',
    name: 'Orbit Watch S3',
    category: 'wearables',
    price: 12499,
    compareAtPrice: 14499,
    rating: 4.8,
    reviewCount: 289,
    stock: 'in-stock',
    stockCount: 22,
    trending: true,
    shortDescription: 'Titanium-frame AMOLED smartwatch with 10-day battery and dual GPS.',
    description:
      'Orbit Watch S3 trims away noisy distractions so you get actionable readiness insights, crisp notifications, and accurate outdoor route tracking without nightly charging anxiety.',
    image: orbitWatchS3,
    imageAlt: 'Nexbit Orbit Watch S3 titanium smartwatch',
    finish: 'Brushed Titanium',
    dimensions: '44 × 44 × 10.2 mm',
    weight: '38 g (without strap)',
    warranty: '2 years',
    highlights: [
      '1.43-inch 60 Hz LTPO AMOLED display',
      'Dual-band L1+L5 GPS with offline breadcrumbs',
      '10-day typical battery life, 5 ATM water resistant',
    ],
    specs: [
      { label: 'Display', value: '1.43" AMOLED (466 × 466)' },
      { label: 'Case Material', value: 'Grade 2 Titanium + Sapphire glass' },
      { label: 'Battery Life', value: 'Up to 10 days typical' },
      { label: 'Sensors', value: 'HR, SpO2, Skin Temp, Barometer' },
      { label: 'Water Resistance', value: '5 ATM (50 m)' },
      { label: 'Compatibility', value: 'iOS 16+ & Android 11+' },
    ],
  },
  {
    id: 'nova-ring-fit',
    name: 'Nova Smart Ring',
    category: 'wearables',
    price: 16999,
    rating: 4.6,
    reviewCount: 112,
    stock: 'low-stock',
    stockCount: 4,
    isNew: true,
    shortDescription: 'Screen-free sleep, HRV, and recovery tracker in brushed ceramic.',
    description:
      'Designed for people who prefer classic watches or zero wrist clutter, Nova continuously measures resting heart rate, sleep stages, and overnight temperature trends inside a featherlight 2.6 mm profile.',
    image: novaRingFit,
    imageAlt: 'Nexbit Nova Smart Ring in ceramic titanium',
    finish: 'Titanium Steel',
    dimensions: 'Width 7.8 mm · Thickness 2.6 mm',
    weight: '3.2 g',
    warranty: '2 years',
    highlights: [
      '7-day battery with compact charging dock',
      'No mandatory subscription for core metrics',
      '100 m water resistance for swimming and sauna',
    ],
    specs: [
      { label: 'Battery Life', value: 'Up to 7 days' },
      { label: 'Finish', value: 'PVD-coated titanium shell' },
      { label: 'Water Rating', value: '10 ATM (100 m)' },
      { label: 'Sensors', value: 'Infrared PPG, NTC temp, 3D accel' },
      { label: 'Sizes', value: 'US 6 through 12' },
      { label: 'Weight', value: '2.9 – 3.5 g (by size)' },
    ],
  },
  {
    id: 'stride-band-lite',
    name: 'Stride Band Lite',
    category: 'wearables',
    price: 2999,
    rating: 4.4,
    reviewCount: 167,
    stock: 'in-stock',
    stockCount: 54,
    shortDescription: 'Slim daily movement tracker with an 18-day charge cycle.',
    description:
      'All the essentials — step cadence, quiet alarm vibrations, workout auto-detection, and continuous sleep summaries — packed into an ultra-narrow band you forget you are wearing.',
    image: strideBandLite,
    imageAlt: 'Nexbit Stride Band Lite fitness tracker',
    finish: 'Obsidian Matte',
    dimensions: '42 × 18 × 9.6 mm',
    weight: '19 g',
    warranty: '1 year',
    highlights: [
      'Vibrant curved AMOLED glance display',
      '18-day battery from a 45-minute magnetic charge',
      'Silent sunrise vibration alarm',
    ],
    specs: [
      { label: 'Display', value: '1.1" AMOLED (194 × 368)' },
      { label: 'Battery Life', value: 'Up to 18 days' },
      { label: 'Water Rating', value: '5 ATM' },
      { label: 'Workout Modes', value: '35+ tracked activities' },
      { label: 'Strap Width', value: '16 mm quick-release silicone' },
      { label: 'Weight', value: '19 g' },
    ],
  },
  {
    id: 'aura-focus-glasses',
    name: 'Aura Audio Frames',
    category: 'wearables',
    price: 8999,
    rating: 4.5,
    reviewCount: 63,
    stock: 'in-stock',
    stockCount: 15,
    shortDescription: 'Open-ear blue-light filtering eyewear with directional speakers.',
    description:
      'Stay aware of your surroundings while taking calls or listening to instrumental focus playlists. Built-in open-ear acoustics aim audio directly toward your ear canal with minimal sound leakage.',
    image: auraFocusGlasses,
    imageAlt: 'Nexbit Aura Audio Frames blue-light smart glasses',
    finish: 'Slate Smoke',
    dimensions: '52-18-145 mm',
    weight: '34 g',
    warranty: '1 year',
    highlights: [
      'Prescription-ready TR90 lightweight frame',
      'Touch temple gestures for volume and calls',
      'Magnetic temple charging cable included',
    ],
    specs: [
      { label: 'Lenses', value: 'Anti-reflective blue-light filter' },
      { label: 'Battery Life', value: '6 h playback / 12 h standby' },
      { label: 'Microphones', value: 'Dual beam-forming' },
      { label: 'Water Rating', value: 'IPX4 splash resistant' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
      { label: 'Weight', value: '34 g' },
    ],
  },
  {
    id: 'lumen-desk-halo',
    name: 'Lumen Monitor Light Bar',
    category: 'smart-home',
    price: 4299,
    compareAtPrice: 4999,
    rating: 4.9,
    reviewCount: 412,
    stock: 'in-stock',
    stockCount: 37,
    trending: true,
    shortDescription: 'Asymmetric screen light bar with wireless rotary dimmer puck.',
    description:
      'Illuminate your notebook and keyboard without putting a single stray reflection on your monitor. A weighted anodized puck sits next to your trackpad for effortless brightness and colour-temperature shifts.',
    image: lumenDeskHalo,
    imageAlt: 'Nexbit Lumen Monitor Light Bar with wireless dimmer puck',
    finish: 'Anodized Slate',
    dimensions: '450 × 20 × 20 mm',
    weight: '520 g',
    warranty: '2 years',
    highlights: [
      'Asymmetric optics eliminate screen glare',
      'CRI 97+ true-tone LEDs (2700 K – 6500 K)',
      'Auto-dimming ambient room light sensor',
    ],
    specs: [
      { label: 'Luminance', value: '850 lm max @ 45 cm' },
      { label: 'Colour Accuracy', value: 'CRI ≥ 97' },
      { label: 'Colour Range', value: '2700 K – 6500 K stepless' },
      { label: 'Mount Support', value: 'Flat & curved monitors (5–42 mm)' },
      { label: 'Power', value: 'USB-C 5 V / 1.5 A' },
      { label: 'Controller', value: '2.4 GHz machined aluminum puck' },
    ],
  },
  {
    id: 'atmos-air-cube',
    name: 'Atmos Desk Purifier',
    category: 'smart-home',
    price: 7499,
    rating: 4.6,
    reviewCount: 141,
    stock: 'in-stock',
    stockCount: 18,
    shortDescription: 'Quiet HEPA 13 desktop air purifier with PM2.5 sensing ring.',
    description:
      'Designed specifically for compact bedrooms and home studios, Atmos draws clean air silently at just 21 dB in sleep mode while automatically scaling fan speed when dust spikes.',
    image: atmosAirCube,
    imageAlt: 'Nexbit Atmos Desk Purifier with HEPA 13 filter',
    finish: 'Dark Graphite',
    dimensions: '185 × 185 × 248 mm',
    weight: '2.1 kg',
    warranty: '2 years',
    highlights: [
      'True HEPA 13 + activated carbon cartridge',
      'Auto mode reacts to real-time PM2.5 levels',
      'Washable magnetic pre-filter screen',
    ],
    specs: [
      { label: 'Coverage Area', value: 'Up to 24 m²' },
      { label: 'CADR', value: '160 m³/h' },
      { label: 'Noise Floor', value: '21 dB (sleep) / 44 dB (boost)' },
      { label: 'Filter Life', value: '9–12 months typical' },
      { label: 'Power Draw', value: '4 W – 22 W' },
      { label: 'Connectivity', value: 'Matter over Wi-Fi' },
    ],
  },
  {
    id: 'beacon-smart-hub',
    name: 'Beacon Matter Hub',
    category: 'smart-home',
    price: 3499,
    rating: 4.5,
    reviewCount: 83,
    stock: 'in-stock',
    stockCount: 31,
    shortDescription: 'Local-first Thread and Matter bridge for fast home automations.',
    description:
      'Keep your lights, blinds, and sensors snappy even when the internet drops. Beacon runs automations directly on your local network and integrates seamlessly with Apple Home, Google Home, and Home Assistant.',
    image: beaconSmartHub,
    imageAlt: 'Nexbit Beacon Matter and Thread smart home hub',
    finish: 'Midnight Matte',
    dimensions: '92 × 92 × 28 mm',
    weight: '165 g',
    warranty: '2 years',
    highlights: [
      'Matter 1.3 controller + Thread border router',
      'Ethernet port with PoE-ready stability',
      'No cloud account required for local scenes',
    ],
    specs: [
      { label: 'Radios', value: 'Thread, Zigbee 3.0, Wi-Fi 6, BLE' },
      { label: 'Ethernet', value: '10/100/1000 Mbps RJ45' },
      { label: 'Max Devices', value: 'Up to 128 end nodes' },
      { label: 'Power', value: 'USB-C 5 V / 2 A' },
      { label: 'Dimensions', value: '92 × 92 × 28 mm' },
      { label: 'Weight', value: '165 g' },
    ],
  },
  {
    id: 'prism-ambient-strip',
    name: 'Prism Accent Bar',
    category: 'smart-home',
    price: 2499,
    rating: 4.4,
    reviewCount: 158,
    stock: 'in-stock',
    stockCount: 40,
    shortDescription: 'Dual vertical bias-lighting towers for calmer evening screen work.',
    description:
      'Soft indirect wall lighting behind your monitor reduces eye fatigue during late sessions. Stand both towers upright or snap them horizontally behind a TV console.',
    image: prismAmbientStrip,
    imageAlt: 'Nexbit Prism Accent Bar dual ambient lighting towers',
    finish: 'Charcoal Aluminum',
    dimensions: '260 × 34 × 34 mm (each)',
    weight: '410 g (pair)',
    warranty: '1 year',
    highlights: [
      'Frosted polycarbonate diffuser with zero hot spots',
      'Independent warm-white and subtle colour zones',
      'Remembers last scene after power cycles',
    ],
    specs: [
      { label: 'Brightness', value: '420 lm per bar' },
      { label: 'White Range', value: '2200 K – 6500 K' },
      { label: 'Mounting', value: 'Magnetic base + VESA brackets' },
      { label: 'Control', value: 'Inline switch & Matter app' },
      { label: 'Power', value: 'USB-C dual-split cable' },
      { label: 'Pack Contents', value: '2 towers + 2 weighted bases' },
    ],
  },
  {
    id: 'volt-gan-100',
    name: 'Volt 100W GaN Charger',
    category: 'accessories',
    price: 3999,
    compareAtPrice: 4599,
    rating: 4.9,
    reviewCount: 527,
    stock: 'in-stock',
    stockCount: 62,
    trending: true,
    shortDescription: 'Pocket 3-port GaN wall adapter with foldable pins and smart allocation.',
    description:
      'Replace three bulky laptop and phone bricks with one cool-running GaN adapter. Dynamic load balancing shifts up to 100 W to your primary laptop port while fast-charging a phone and earbuds together.',
    image: voltGan100,
    imageAlt: 'Nexbit Volt 100W GaN three-port USB-C charger',
    finish: 'Stealth Graphite',
    dimensions: '68 × 62 × 31 mm',
    weight: '192 g',
    warranty: '2 years',
    highlights: [
      '2 × USB-C (PD 3.1 / PPS) + 1 × USB-A (QC 3.0)',
      'Runs up to 18% cooler than silicon equivalents',
      'Foldable flat prongs ideal for travel sleeves',
    ],
    specs: [
      { label: 'Max Output', value: '100 W single port' },
      { label: 'Ports', value: '2 × USB-C, 1 × USB-A' },
      { label: 'Protocols', value: 'PD 3.1, PPS, QC 4+, FCP' },
      { label: 'Input Voltage', value: '100 – 240 V AC, 50/60 Hz' },
      { label: 'Dimensions', value: '68 × 62 × 31 mm' },
      { label: 'Weight', value: '192 g' },
    ],
  },
  {
    id: 'dock-pro-11',
    name: 'Nexus 11-in-1 USB4 Dock',
    category: 'accessories',
    price: 11999,
    rating: 4.7,
    reviewCount: 195,
    stock: 'in-stock',
    stockCount: 14,
    isNew: true,
    shortDescription: 'Dual 4K60 desktop hub with 96 W pass-through and SD 4.0 reader.',
    description:
      'Return to your desk and connect monitors, gigabit ethernet, studio audio, and fast storage with a single braided USB4 cable. Extruded aluminum ribs quietly dissipate heat under sustained loads.',
    image: dockPro11,
    imageAlt: 'Nexbit Nexus 11-in-1 USB4 aluminum desktop dock',
    finish: 'Anodized Slate',
    dimensions: '196 × 78 × 26 mm',
    weight: '430 g',
    warranty: '2 years',
    highlights: [
      'Dual 4K @ 60 Hz display output (HDMI 2.1 + DP 1.4)',
      '96 W sustained host laptop power delivery',
      'UHS-II SD 4.0 & microSD card slots (312 MB/s)',
    ],
    specs: [
      { label: 'Host Interface', value: 'USB4 / Thunderbolt 4 (40 Gbps)' },
      { label: 'Video Out', value: 'HDMI 2.1, DisplayPort 1.4' },
      { label: 'USB Ports', value: '3 × USB-C (10 Gbps), 2 × USB-A' },
      { label: 'Networking', value: '2.5 GbE RJ45' },
      { label: 'Audio', value: '3.5 mm combo TRRS' },
      { label: 'Host Charging', value: 'Up to 96 W' },
    ],
  },
  {
    id: 'apex-mech-75',
    name: 'Apex 75 Wireless Keyboard',
    category: 'accessories',
    price: 9499,
    compareAtPrice: 10999,
    rating: 4.8,
    reviewCount: 304,
    stock: 'in-stock',
    stockCount: 25,
    trending: true,
    shortDescription: 'Gasket-mounted 75% mechanical board with rotary knob and PBT keys.',
    description:
      'Tuned for quiet, cushioned typing across marathon writing and coding sessions. Switch seamlessly between macOS and Windows layouts, remap keys via an open browser tool, and enjoy weeks off the cable.',
    image: apexMech75,
    imageAlt: 'Nexbit Apex 75 wireless mechanical keyboard',
    finish: 'Midnight Navy',
    dimensions: '322 × 134 × 24 mm',
    weight: '890 g',
    warranty: '2 years',
    highlights: [
      'Hot-swappable low-profile tactile switches',
      'Tri-mode: 2.4 GHz dongle, 3× BT 5.3, wired USB-C',
      'Machined aluminum volume and zoom dial',
    ],
    specs: [
      { label: 'Layout', value: '75% compact (84 keys + knob)' },
      { label: 'Switches', value: 'Nexbit Tactile Slate (hot-swap)' },
      { label: 'Keycaps', value: 'Double-shot PBT matte' },
      { label: 'Battery', value: '4000 mAh (up to 3 weeks)' },
      { label: 'Polling Rate', value: '1000 Hz wired / 2.4 GHz' },
      { label: 'OS Support', value: 'macOS, Windows, Linux' },
    ],
  },
  {
    id: 'mag-stand-duo',
    name: 'MagStand Qi2 Station',
    category: 'accessories',
    price: 4799,
    rating: 4.5,
    reviewCount: 89,
    stock: 'out-of-stock',
    stockCount: 0,
    shortDescription: 'Weighted aluminum magnetic charging stand for phone and earbuds.',
    description:
      'Keep your phone angled at eye height for StandBy mode and video calls while charging at full 15 W Qi2 speed. A recessed rear pad tops up wireless earbuds with a single tidy desk cable.',
    image: magStandDuo,
    imageAlt: 'Nexbit MagStand Qi2 magnetic wireless charging station',
    finish: 'Gunmetal Slate',
    dimensions: '104 × 104 × 142 mm',
    weight: '540 g',
    warranty: '2 years',
    highlights: [
      'Qi2 certified 15 W magnetic alignment',
      '540 g weighted non-slip base for one-hand removal',
      'Dedicated 5 W earbud pad at the base',
    ],
    specs: [
      { label: 'Phone Output', value: '15 W Qi2 MPP' },
      { label: 'Earbud Pad', value: '5 W Qi' },
      { label: 'Tilt Angle', value: 'Adjustable 0° – 35°' },
      { label: 'Input', value: 'USB-C 30 W PD (cable included)' },
      { label: 'Material', value: 'CNC aluminum + micro-suede base' },
      { label: 'Weight', value: '540 g' },
    ],
  },
];

export const formatINR = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const getStockMeta = (stock: StockStatus, count: number): { label: string; className: string } => {
  if (stock === 'out-of-stock') {
    return {
      label: 'Out of stock',
      className: 'text-rose-600 dark:text-rose-400',
    };
  }
  if (stock === 'low-stock') {
    return {
      label: `Low stock · ${count} left`,
      className: 'text-amber-600 dark:text-amber-400',
    };
  }
  return {
    label: 'In stock',
    className: 'text-emerald-600 dark:text-emerald-400',
  };
};

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_SHIPPING_FEE = 199;
