export const MOCK_CATEGORIES = [
  { id: 'cat-1', name: 'Jaket & Outerwear', slug: 'jaket-outerwear', created_at: '2026-10-01T08:00:00Z' },
  { id: 'cat-2', name: 'Kemeja & Flanel', slug: 'kemeja-flanel', created_at: '2026-10-01T08:00:00Z' },
  { id: 'cat-3', name: 'Kaos Vintage', slug: 'kaos-vintage', created_at: '2026-10-01T08:00:00Z' },
  { id: 'cat-4', name: 'Celana & Denim', slug: 'celana-denim', created_at: '2026-10-01T08:00:00Z' },
  { id: 'cat-5', name: 'Hoodie & Crewneck', slug: 'hoodie-crewneck', created_at: '2026-10-01T08:00:00Z' },
  { id: 'cat-6', name: 'Aksesoris', slug: 'aksesoris', created_at: '2026-10-01T08:00:00Z' },
]

const RAW_PRODUCTS = [
  {
    id: 'prod-001',
    sku: 'TL-JKT-001',
    name: 'Levi’s Trucker Denim Jacket 90s',
    description: 'Jaket denim klasik era 90-an dengan warna washed indigo yang natural. Jahitan kuat, kancing lengkap, cocok untuk layering harian.',
    brand: "Levi's",
    size_label: 'L',
    condition_label: 'Excellent',
    condition_notes: 'Fading natural khas pemakaian vintage, tidak ada sobekan.',
    selling_price: 285000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-28T10:00:00Z',
    category: MOCK_CATEGORIES[0],
    garment: 'jacket',
    bg: '#dce7e1',
    accent: '#4f7396',
  },
  {
    id: 'prod-002',
    sku: 'TL-FLN-002',
    name: 'Uniqlo Heavyweight Flannel Tartan',
    description: 'Kemeja flanel katun tebal motif kotak-kotak hangat. Nyaman dipakai sebagai outer maupun kemeja utama.',
    brand: 'Uniqlo',
    size_label: 'M',
    condition_label: 'Like New',
    condition_notes: 'Warna masih pekat, bahan lembut tanpa pilling.',
    selling_price: 135000,
    stock: 3,
    is_active: true,
    created_at: '2026-11-27T14:30:00Z',
    category: MOCK_CATEGORIES[1],
    garment: 'shirt',
    bg: '#f2e6dc',
    accent: '#c85a44',
  },
  {
    id: 'prod-003',
    sku: 'TL-TEE-003',
    name: 'Vintage National Park Graphic Tee',
    description: 'Kaos katun 100% single-stitch dengan sablon retro bertema taman nasional. Potongan boxy fit yang santai.',
    brand: 'Gildan Heavy',
    size_label: 'XL',
    condition_label: 'Good',
    condition_notes: 'Sablon sedikit crack tipis memberi kesan vintage autentik.',
    selling_price: 95000,
    stock: 4,
    is_active: true,
    created_at: '2026-11-26T09:15:00Z',
    category: MOCK_CATEGORIES[2],
    garment: 'tee',
    bg: '#e7eee9',
    accent: '#2f8f64',
  },
  {
    id: 'prod-004',
    sku: 'TL-PNT-004',
    name: 'Carhartt Workwear Cargo Pants',
    description: 'Celana cargo kanvas tebal dengan banyak saku fungsional. Cocok untuk aktivitas outdoor maupun streetwear.',
    brand: 'Carhartt',
    size_label: 'L',
    condition_label: 'Excellent',
    condition_notes: 'Resleting YKK lancar, tidak ada noda membandel.',
    selling_price: 240000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-25T16:40:00Z',
    category: MOCK_CATEGORIES[3],
    garment: 'pants',
    bg: '#ebe5d8',
    accent: '#8a6f4d',
  },
  {
    id: 'prod-005',
    sku: 'TL-HDY-005',
    name: 'Champion Reverse Weave Hoodie',
    description: 'Hoodie fleece tebal seri Reverse Weave yang terkenal awet dan tidak mudah melar. Warna forest green langka.',
    brand: 'Champion',
    size_label: 'L',
    condition_label: 'Like New',
    condition_notes: 'Rib lengan dan pinggang masih sangat kencang.',
    selling_price: 265000,
    stock: 1,
    is_active: true,
    created_at: '2026-11-24T11:20:00Z',
    category: MOCK_CATEGORIES[4],
    garment: 'hoodie',
    bg: '#dde8e1',
    accent: '#1b4a38',
  },
  {
    id: 'prod-006',
    sku: 'TL-BAG-006',
    name: 'L.L.Bean Canvas Boat & Tote Bag',
    description: 'Tas tote kanvas super kokoh dengan jahitan ganda. Muat laptop 15 inci dan perlengkapan harian.',
    brand: 'L.L.Bean',
    size_label: 'Free Size',
    condition_label: 'Good',
    condition_notes: 'Ada sedikit jejak pemakaian wajar di bagian dasar tas.',
    selling_price: 155000,
    stock: 3,
    is_active: true,
    created_at: '2026-11-23T13:05:00Z',
    category: MOCK_CATEGORIES[5],
    garment: 'bag',
    bg: '#f0ece1',
    accent: '#d6f26a',
  },
  {
    id: 'prod-007',
    sku: 'TL-JKT-007',
    name: 'Nike Windbreaker Track Jacket',
    description: 'Jaket windbreaker ringan berbahan parasut dengan detail colorblock retro. Ada lapisan mesh di bagian dalam.',
    brand: 'Nike',
    size_label: 'M',
    condition_label: 'Excellent',
    condition_notes: 'Karet pergelangan tangan masih elastis, zipper mulus.',
    selling_price: 215000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-22T15:50:00Z',
    category: MOCK_CATEGORIES[0],
    garment: 'jacket',
    bg: '#e2e9ef',
    accent: '#ff5c3a',
  },
  {
    id: 'prod-008',
    sku: 'TL-KMT-008',
    name: 'Ralph Lauren Oxford Striped Shirt',
    description: 'Kemeja oxford katun motif garis biru-putih dengan bordir logo klasik di dada. Rapi untuk kuliah atau kerja santai.',
    brand: 'Ralph Lauren',
    size_label: 'S',
    condition_label: 'Like New',
    condition_notes: 'Kerah bersih, semua kancing original utuh.',
    selling_price: 175000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-21T09:00:00Z',
    category: MOCK_CATEGORIES[1],
    garment: 'shirt',
    bg: '#e4ecf2',
    accent: '#6b9ac4',
  },
  {
    id: 'prod-009',
    sku: 'TL-PNT-009',
    name: 'Dickies 874 Original Work Pants',
    description: 'Celana chino workwear potongan straight-leg warna charcoal. Bahan tahan banting dan mudah disetrika.',
    brand: 'Dickies',
    size_label: 'M',
    condition_label: 'Excellent',
    condition_notes: 'Sudah melalui proses laundry uap, siap pakai.',
    selling_price: 185000,
    stock: 3,
    is_active: true,
    created_at: '2026-11-20T12:10:00Z',
    category: MOCK_CATEGORIES[3],
    garment: 'pants',
    bg: '#e5e7e6',
    accent: '#495450',
  },
  {
    id: 'prod-010',
    sku: 'TL-TEE-010',
    name: 'Stussy Retro Logo Pocket Tee',
    description: 'Kaos saku katun combed tebal dengan warna earth-tone olive. Nyaman dan breathable untuk cuaca tropis.',
    brand: 'Stussy',
    size_label: 'L',
    condition_label: 'Good',
    condition_notes: 'Warna sedikit washed merata, bebas lubang.',
    selling_price: 145000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-19T17:25:00Z',
    category: MOCK_CATEGORIES[2],
    garment: 'tee',
    bg: '#e6eadf',
    accent: '#6c7c59',
  },
  {
    id: 'prod-011',
    sku: 'TL-HDY-011',
    name: 'Adidas Trefoil Crewneck Sweatshirt',
    description: 'Crewneck fleece lembut dengan logo trefoil klasik. Cocok dipadukan dengan celana denim atau chino.',
    brand: 'Adidas',
    size_label: 'M',
    condition_label: 'Excellent',
    condition_notes: 'Tidak ada noda, jahitan rapi.',
    selling_price: 195000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-18T10:45:00Z',
    category: MOCK_CATEGORIES[4],
    garment: 'hoodie',
    bg: '#ece8e2',
    accent: '#34495e',
  },
  {
    id: 'prod-012',
    sku: 'TL-BAG-012',
    name: 'Patagonia Ultralight Sling Pack',
    description: 'Tas selempang ringkas berbahan ripstop tahan air. Ideal untuk komuter dan traveling ringan.',
    brand: 'Patagonia',
    size_label: 'One Size',
    condition_label: 'Like New',
    condition_notes: 'Buckle dan tali selempang seperti baru.',
    selling_price: 225000,
    stock: 2,
    is_active: true,
    created_at: '2026-11-17T08:30:00Z',
    category: MOCK_CATEGORIES[5],
    garment: 'bag',
    bg: '#e1ebe8',
    accent: '#2a6f68',
  },
]

const STOCK_STORAGE_KEY = 'thriftloop_demo_stock'

function getStockOverrides() {
  try {
    const raw = localStorage.getItem(STOCK_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function deductMockStock(items) {
  const overrides = getStockOverrides()
  for (const item of items) {
    const base = RAW_PRODUCTS.find((p) => p.id === item.product.id)
    if (!base) continue
    const currentStock = overrides[base.id] ?? base.stock
    overrides[base.id] = Math.max(0, currentStock - item.quantity)
  }
  try {
    localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(overrides))
  } catch {
    // ignore storage errors
  }
}

export function getMockProducts() {
  const overrides = getStockOverrides()
  return RAW_PRODUCTS.map((p) => {
    const imageUrl = `/images/products/${p.id}.jpg`
    return {
      ...p,
      stock: overrides[p.id] ?? p.stock,
      images: [{ id: `${p.id}-img-1`, storage_path: null, sort_order: 0, url: imageUrl }],
      primaryImage: imageUrl,
    }
  })
}

