export const OCEAN_ZONES = [
  {
    id: 'sunlit-reef',
    name: 'Sunlit Coral Reef Shelf',
    oceanographicZone: 'Epipelagic & Upper Mesopelagic',
    minM: 0,
    maxM: 1000,
    tempC: '24°C → 6°C',
    lightPct: '100% → 0.1%',
    landmarks: ['Statue of Liberty (93m)', 'Eiffel Tower (330m)', 'Burj Khalifa (828m)'],
    species: ['Manta Ray', 'Giant Kelp', 'Green Sea Turtle', 'Schooling Anthias', 'Hammerhead Shark'],
    summary:
      'Sunlight drives photosynthesis near the surface before fading into twilight below 200m. Most common trivia answers stall in this upper shelf.',
  },
  {
    id: 'blue-hole',
    name: 'Great Blue Hole Cavern',
    oceanographicZone: 'Mesopelagic → Upper Bathypelagic',
    minM: 1000,
    maxM: 2400,
    tempC: '6°C → 3°C',
    lightPct: '< 0.1% (Twilight → Pitch Black)',
    landmarks: ['One World Trade Center ×2 (1,082m)', 'Free 3D Explore Horizon (1,500m)', 'Ben Nevis ×1.7 (2,300m)'],
    species: ['Giant Squid', 'Vampire Squid', 'Sperm Whale', 'Barreleye Fish', 'Oarfish'],
    summary:
      'Karst limestone overhangs narrow the overhead turquoise skylight. Pressure exceeds 100 atm and bioluminescence replaces sunlight.',
  },
  {
    id: 'midnight-seamount',
    name: 'Midnight Seamount & Shipwreck',
    oceanographicZone: 'Bathypelagic (Midnight Zone)',
    minM: 2400,
    maxM: 4000,
    tempC: '3°C → 1.8°C',
    lightPct: '0% (Aphotic)',
    landmarks: ['Mount Fuji submerged (3,776m)', 'RMS Titanic depth (3,800m)'],
    species: ['Moon Jellyfish', 'Deep-Sea Anglerfish', 'Dumbo Octopus', 'Gulper Eel', 'Glass Sponge'],
    summary:
      'Complete darkness punctuated only by drifting marine snow and pulsing bioluminescent jellies around sunken hulls and volcanic ridges.',
  },
  {
    id: 'abyssal-vents',
    name: 'Abyssal Hydrothermal Vents',
    oceanographicZone: 'Abyssopelagic Zone',
    minM: 4000,
    maxM: 5600,
    tempC: '1.5°C ambient (350°C+ vent plumes)',
    lightPct: '0% (Thermal Glow Only)',
    landmarks: ['Mont Blanc submerged (4,808m)', 'Mount Elbrus (5,642m)'],
    species: ['Giant Tube Worm', 'Yeti Crab', 'Scaly-Foot Gastropod', 'Vent Shrimp', 'Cusk Eel'],
    summary:
      'Superheated mineral chimneys power chemosynthetic ecosystems completely independent of solar energy under 400–560 atmospheres of pressure.',
  },
  {
    id: 'hadal-trench',
    name: 'Hadal Mariana Trench',
    oceanographicZone: 'Hadalpelagic Zone',
    minM: 5600,
    maxM: 7000,
    tempC: '1°C → 2°C',
    lightPct: '0% (Sonar Navigation Only)',
    landmarks: ['Denali submerged (6,190m)', 'Aconcagua (6,961m)', '7,000m Abyssal Sanctuary'],
    species: ['Mariana Snailfish', 'Supergiant Amphipod', 'Xenophyophore', 'Hadal Sea Cucumber'],
    summary:
      'Sheer tectonic canyon walls where only specialized piezophilic life survives—and where seven consecutive Abyssal Gem answers carry a full 700-point run.',
  },
];

export const LANDMARK_BENCHMARKS = [
  { meters: 93, label: 'Statue of Liberty' },
  { meters: 330, label: 'Eiffel Tower' },
  { meters: 828, label: 'Burj Khalifa' },
  { meters: 1500, label: 'Free 3D Explore Horizon' },
  { meters: 2400, label: 'Grand Canyon rim-to-floor ×1.3' },
  { meters: 3800, label: 'RMS Titanic wreck' },
  { meters: 4808, label: 'Mont Blanc' },
  { meters: 6190, label: 'Denali' },
  { meters: 7000, label: 'Abyssal Sanctuary (700/700 pts)' },
];

/**
 * Compute physical oceanography metrics for a given depth in meters (0..7000).
 * Uses standard seawater hydrostatic pressure approximation: ~1 atm per 10.06m + 1 atm surface.
 */
export function calculateDepthMetrics(rawMeters) {
  const meters = Math.max(0, Math.min(7000, Math.round(Number(rawMeters) || 0)));
  const fathoms = Number((meters / 1.8288).toFixed(1));
  const feet = Math.round(meters * 3.28084);
  const pressureAtm = Number((1 + meters / 10.06).toFixed(1));
  const pressureBar = Number((pressureAtm * 1.01325).toFixed(1));
  const pressurePsi = Math.round(pressureAtm * 14.6959);
  const triviaPoints = Math.round(meters / 10);

  const zone =
    OCEAN_ZONES.find((z) => meters >= z.minM && meters < z.maxM) ||
    OCEAN_ZONES[OCEAN_ZONES.length - 1];

  let nearestLandmark = LANDMARK_BENCHMARKS[0];
  let bestDiff = Math.abs(meters - nearestLandmark.meters);
  for (const bm of LANDMARK_BENCHMARKS) {
    const diff = Math.abs(meters - bm.meters);
    if (diff < bestDiff) {
      bestDiff = diff;
      nearestLandmark = bm;
    }
  }

  return {
    meters,
    fathoms,
    feet,
    pressureAtm,
    pressureBar,
    pressurePsi,
    triviaPoints,
    zone,
    nearestLandmark,
  };
}
