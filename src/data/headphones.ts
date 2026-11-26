import heroHeadphonesImg from '../assets/images/hero_wireless_headphones_1795605597205.jpg';
import obsidianAncImg from '../assets/images/headphone_obsidian_anc_1795605597563.jpg';
import titaniumStudioImg from '../assets/images/headphone_titanium_studio_1795605597494.jpg';
import chalkEverydayImg from '../assets/images/headphone_chalk_everyday_1795605598414.jpg';
import graphiteGamingImg from '../assets/images/headphone_graphite_gaming_1795605598911.jpg';

export type HeadphoneCategory = 'ANC' | 'Studio' | 'Everyday' | 'Low-Latency';

export interface HeadphoneFinish {
  name: string;
  hex: string;
}

export interface HeadphoneProduct {
  id: string;
  name: string;
  category: HeadphoneCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  price: number;
  batteryHours: number;
  availability: string;
  image: string;
  finishes: HeadphoneFinish[];
  specs: {
    driver: string;
    ancDepth: string;
    connectivity: string;
    battery: string;
    latency: string;
    weight: string;
    charging: string;
    codecs: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export const HERO_IMAGE = heroHeadphonesImg;

export const HEADPHONES: HeadphoneProduct[] = [
  {
    id: 'wh-one-anc',
    name: 'WH-One Studio ANC',
    category: 'ANC',
    categoryLabel: 'Active Noise Cancelling',
    tagline: 'Flagship hybrid isolation with 60-hour endurance',
    description:
      'Engineered with dual-chamber 40mm beryllium-coated drivers and eight beamforming microphones that suppress cabin roar and street noise down to -46 dB without coloring vocal clarity.',
    price: 249,
    batteryHours: 60,
    availability: 'Best Seller',
    image: obsidianAncImg,
    finishes: [
      { name: 'Obsidian Matte', hex: '#1E1F24' },
      { name: 'Gunmetal Slate', hex: '#4B4E57' },
      { name: 'Chalk Stone', hex: '#E4E2DC' },
    ],
    specs: {
      driver: '40 mm Beryllium Dynamic',
      ancDepth: '-46 dB Adaptive Hybrid',
      connectivity: 'Bluetooth 5.4 Multipoint + USB-C Audio',
      battery: '60 hrs (ANC On) / 80 hrs (Standard)',
      latency: '24 ms AAC / LDAC',
      weight: '264 g',
      charging: '10 min fast charge = 7 hrs playback',
      codecs: 'LDAC, aptX Adaptive, AAC, SBC',
    },
  },
  {
    id: 'wh-reference-pro',
    name: 'WH-Reference Pro',
    category: 'Studio',
    categoryLabel: 'Studio Reference',
    tagline: 'CNC brushed titanium housing for critical listening',
    description:
      'Tuned to a neutral acoustic target for mastering engineers, composers, and detail-driven listeners. Anodized titanium earcups eliminate internal resonance while lambskin-grade memory foam seals cleanly.',
    price: 329,
    batteryHours: 45,
    availability: 'Limited Run',
    image: titaniumStudioImg,
    finishes: [
      { name: 'Brushed Titanium', hex: '#B9BDC2' },
      { name: 'Raw Graphite', hex: '#383A40' },
    ],
    specs: {
      driver: '45 mm Planar-Tuned Dynamic',
      ancDepth: '-38 dB Acoustic Transparency Mode',
      connectivity: 'Bluetooth 5.4 + Lossless 24-bit/96kHz USB-C',
      battery: '45 hrs Continuous Studio Playback',
      latency: '18 ms Studio Wireless',
      weight: '288 g',
      charging: 'USB-C PD Full Charge in 75 min',
      codecs: 'aptX Lossless, LDAC, AAC',
    },
  },
  {
    id: 'wh-air-commute',
    name: 'WH-Air Commute',
    category: 'Everyday',
    categoryLabel: 'Everyday Wireless',
    tagline: 'Featherweight woven headband built for daily travel',
    description:
      'Designed around a breathable acoustic knit headband and balanced clamping pressure so you can wear them through eight-hour flights or full studio shifts without ear fatigue.',
    price: 169,
    batteryHours: 52,
    availability: 'In Stock',
    image: chalkEverydayImg,
    finishes: [
      { name: 'Warm Chalk', hex: '#E6E4DD' },
      { name: 'Anodized Pewter', hex: '#71747B' },
      { name: 'Obsidian Matte', hex: '#1E1F24' },
    ],
    specs: {
      driver: '40 mm Neodymium Cellulose',
      ancDepth: '-36 dB Environmental Filtering',
      connectivity: 'Bluetooth 5.4 Dual-Device Switch',
      battery: '52 hrs Mixed Commute Playback',
      latency: '28 ms Standard Wireless',
      weight: '218 g',
      charging: '15 min USB-C = 6 hrs playback',
      codecs: 'AAC, SBC, aptX',
    },
  },
  {
    id: 'wh-pulse-latency',
    name: 'WH-Pulse Low-Latency',
    category: 'Low-Latency',
    categoryLabel: 'Low-Latency Audio',
    tagline: '12ms lossless wireless response for editing and gaming',
    description:
      'Pairs a dedicated 2.4 GHz USB-C transceiver with simultaneous Bluetooth 5.4 so video editors, sound designers, and competitive players get instant frame-accurate audio cues with zero lip-sync drift.',
    price: 219,
    batteryHours: 58,
    availability: 'In Stock',
    image: graphiteGamingImg,
    finishes: [
      { name: 'Graphite Copper', hex: '#34363C' },
      { name: 'Obsidian Matte', hex: '#1E1F24' },
    ],
    specs: {
      driver: '40 mm Titanium-Diaphragm',
      ancDepth: '-42 dB Dual-Mic Isolation',
      connectivity: '2.4 GHz USB-C Dongle + Bluetooth 5.4',
      battery: '58 hrs Wireless / 44 hrs Dual-Link',
      latency: '12 ms Ultra-Low Latency',
      weight: '254 g',
      charging: '10 min fast charge = 8 hrs playback',
      codecs: 'LC3plus, aptX Adaptive, AAC',
    },
  },
];

export const ENGINEERING_METRICS = [
  { value: '40 mm', label: 'Beryllium-Coated Drivers', detail: '10 Hz – 40 kHz frequency response' },
  { value: '60 hrs', label: 'Continuous Playback', detail: 'Single USB-C charge cycle' },
  { value: '-46 dB', label: 'Hybrid Noise Cancellation', detail: 'Eight-mic adaptive array' },
  { value: '12 ms', label: 'Ultra-Low Wireless Latency', detail: 'Frame-accurate 2.4 GHz sync' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'On long-haul transatlantic flights I used to carry wired IEMs because wireless ANC smeared acoustic bass. Switching to the WH-One Studio ANC gave me quiet cabin isolation while keeping upright bass mixes honest across a 14-hour trip.',
    name: 'Daniel Morales',
    role: 'Mastering Engineer',
    organization: 'Northbridge Sound Lab',
  },
  {
    id: 't2',
    quote:
      'Editing documentary dialogue over standard Bluetooth always introduced noticeable lip-sync lag. With the WH-Pulse 12 ms USB-C link, timeline scrubbing feels indistinguishable from a direct studio cable.',
    name: 'Hannah Lindqvist',
    role: 'Senior Sound Designer',
    organization: 'Kinoform Post',
  },
];
