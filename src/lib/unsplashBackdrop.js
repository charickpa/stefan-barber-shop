// Curated unique Unsplash photo IDs (verified HTTP 200 OK, zero overlap with local gallery images)
export const UNSPLASH_BACKDROPS = [
  {
    id: 'photo-1585747860715-2ba37e788b70',
    label: 'Classic Barbershop',
    labelTh: 'บาร์เบอร์คลาสสิก',
  },
  {
    id: 'photo-1521590832167-7bcbfaa6381f',
    label: 'Modern Salon',
    labelTh: 'ซาลอนโมเดิร์น',
  },
  {
    id: 'photo-1582771498000-8ad44e6c84db',
    label: 'Warm Barber Studio',
    labelTh: 'สตูดิโอโทนอุ่น',
  },
  {
    id: 'photo-1598524374668-5d565a3c42e8',
    label: 'Grooming Lounge',
    labelTh: 'เลานจ์บาร์เบอร์',
  },
  {
    id: 'photo-1759134198561-e2041049419c',
    label: 'Boutique Barbershop',
    labelTh: 'บูติกบาร์เบอร์',
  },
  {
    id: 'photo-1759134248487-e8baaf31e33e',
    label: 'Evening Glow',
    labelTh: 'แสงยามค่ำคืน',
  },
  {
    id: 'photo-1790009419879-efa7801cf800',
    label: 'Luxury Chairs',
    labelTh: 'เก้าอี้บาร์เบอร์หรู',
  },
  {
    id: 'photo-1792735207211-a96ca7e6ea77',
    label: 'Sunlit Studio',
    labelTh: 'สตูดิโอแสงธรรมชาติ',
  },
  {
    id: 'photo-1781768526571-ef9c333279c7',
    label: 'Vintage Atmosphere',
    labelTh: 'บรรยากาศวินเทจ',
  },
  {
    id: 'photo-1667380950754-13917713488d',
    label: 'Phuket Mai Khao Sunset',
    labelTh: 'อาทิตย์ตกหาดไม้ขาว ภูเก็ต',
  },
  {
    id: 'photo-1691715248173-7b8bb1de1bfe',
    label: 'Phuket Golden Hour',
    labelTh: 'แสงทองหาดในยาง ภูเก็ต',
  },
  {
    id: 'photo-1709103039800-2d8511503582',
    label: 'Phuket Beach Dusk',
    labelTh: 'ชายหาดภูเก็ตยามเย็น',
  },
  {
    id: 'photo-1676942570332-25406881798f',
    label: 'Phuket Twilight Coast',
    labelTh: 'ทะเลภูเก็ตยามพลบค่ำ',
  },
  {
    id: 'photo-1600585154340-be6161a56a0c',
    label: 'Warm Wood Space',
    labelTh: 'สถาปัตยกรรมไม้อบอุ่น',
  },
  {
    id: 'photo-1618221195710-dd6b41faaea6',
    label: 'Minimalist Lounge',
    labelTh: 'เลานจ์มินิมอล',
  },
  {
    id: 'photo-1616486338812-3dadae4b4ace',
    label: 'Warm Luxury Interior',
    labelTh: 'อินทีเรียร์โทนอุ่นหรูหรา',
  },
];

const DECK_STORAGE_KEY = 'stefan_vision_backdrop_deck_v1';
const LAST_STORAGE_KEY = 'stefan_vision_backdrop_last_v1';

export function buildUnsplashUrl(photoId, width = 1920) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

function shuffleIds(ids, avoidFirstId = null) {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Ensure the new cycle never immediately repeats the last shown image
  if (avoidFirstId && copy.length > 1 && copy[0] === avoidFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (copy.length - 1));
    [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
  }
  return copy;
}

/**
 * Draws the next unique Unsplash backdrop from a non-repeating shuffle deck.
 * No photo repeats until every single photo in UNSPLASH_BACKDROPS has been shown.
 */
export function drawNextUniqueBackdrop() {
  const allIds = UNSPLASH_BACKDROPS.map((item) => item.id);
  const validIdSet = new Set(allIds);

  let deck = [];
  let lastId = null;

  try {
    const savedDeck = JSON.parse(localStorage.getItem(DECK_STORAGE_KEY) || '[]');
    if (Array.isArray(savedDeck)) {
      // Keep only valid & deduplicated IDs
      deck = Array.from(new Set(savedDeck.filter((id) => validIdSet.has(id))));
    }
    lastId = localStorage.getItem(LAST_STORAGE_KEY);
  } catch {
    deck = [];
  }

  if (deck.length === 0) {
    deck = shuffleIds(allIds, lastId);
  }

  const nextId = deck.shift();

  try {
    localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify(deck));
    localStorage.setItem(LAST_STORAGE_KEY, nextId);
  } catch {
    // Ignore storage write errors in private mode
  }

  const item = UNSPLASH_BACKDROPS.find((b) => b.id === nextId) || UNSPLASH_BACKDROPS[0];
  const shownInCycle = allIds.length - deck.length;

  return {
    ...item,
    url: buildUnsplashUrl(item.id),
    indexInCycle: shownInCycle,
    totalCount: allIds.length,
  };
}
