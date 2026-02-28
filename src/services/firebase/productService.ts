/**
 * Product Service - Firestore
 * 제품 데이터 CRUD 작업
 */

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Product, ProductInput, ProductCategory, ProductFilter } from '@/types';

const COLLECTION_NAME = 'products';

/**
 * Build searchText for vector embedding (Firebase Vector Search extension)
 */
function buildSearchText(data: Partial<ProductInput>): string | undefined {
  const parts: string[] = [];
  if (data.name) parts.push(data.name);
  if (data.brand) parts.push(data.brand);
  if (data.description) parts.push(data.description);
  if (data.category) parts.push(data.category);
  if (data.keyIngredients?.length) parts.push(`Key ingredients: ${data.keyIngredients.join(', ')}`);
  if (data.suitableFor?.length) parts.push(`Suitable for: ${data.suitableFor.join(', ')}`);
  if (data.features?.length) parts.push(`Features: ${data.features.join(', ')}`);
  return parts.length > 0 ? parts.join('. ') : undefined;
}

/**
 * 모든 제품 조회
 */
export async function getProducts(): Promise<Product[]> {
  if (!db) {
    console.warn('Firestore is not configured');
    return [];
  }

  const productsRef = collection(db, COLLECTION_NAME);
  const snapshot = await getDocs(productsRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as Product[];
}

/**
 * 단일 제품 조회
 */
export async function getProductById(id: string): Promise<Product | null> {
  if (!db) {
    console.warn('Firestore is not configured');
    return null;
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    createdAt: data.createdAt?.toDate(),
    updatedAt: data.updatedAt?.toDate(),
  } as Product;
}

/**
 * 카테고리별 제품 조회
 */
export async function getProductsByCategory(category: ProductCategory): Promise<Product[]> {
  if (!db) {
    console.warn('Firestore is not configured');
    return [];
  }

  const productsRef = collection(db, COLLECTION_NAME);
  const q = query(productsRef, where('category', '==', category));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as Product[];
}

/**
 * 필터로 제품 조회
 */
export async function getProductsByFilter(filter: ProductFilter): Promise<Product[]> {
  if (!db) {
    console.warn('Firestore is not configured');
    return [];
  }

  const productsRef = collection(db, COLLECTION_NAME);
  const constraints: ReturnType<typeof where>[] = [];

  if (filter.category) {
    constraints.push(where('category', '==', filter.category));
  }

  if (filter.inStock !== undefined) {
    constraints.push(where('inStock', '==', filter.inStock));
  }

  if (filter.minPrice !== undefined) {
    constraints.push(where('price', '>=', filter.minPrice));
  }

  if (filter.maxPrice !== undefined) {
    constraints.push(where('price', '<=', filter.maxPrice));
  }

  const q = constraints.length > 0
    ? query(productsRef, ...constraints)
    : query(productsRef);

  const snapshot = await getDocs(q);

  let products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as Product[];

  // 클라이언트 사이드 필터링 (Firestore에서 지원하지 않는 복합 쿼리)
  if (filter.skinType) {
    products = products.filter((p) =>
      p.suitableFor?.includes(filter.skinType!) || p.suitableFor?.includes('All')
    );
  }

  if (filter.searchQuery) {
    const searchLower = filter.searchQuery.toLowerCase();
    products = products.filter((p) =>
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.brand?.toLowerCase().includes(searchLower)
    );
  }

  return products;
}

/**
 * 추천 제품 조회 (평점 높은 순)
 */
export async function getFeaturedProducts(count: number = 6): Promise<Product[]> {
  if (!db) {
    console.warn('Firestore is not configured');
    return [];
  }

  const productsRef = collection(db, COLLECTION_NAME);
  const q = query(
    productsRef,
    where('inStock', '==', true),
    orderBy('rating', 'desc'),
    limit(count)
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as Product[];
}

/**
 * 제품 추가 (관리자용)
 */
export async function createProduct(product: ProductInput): Promise<string> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  const searchText = buildSearchText(product);
  const productsRef = collection(db, COLLECTION_NAME);
  const docRef = await addDoc(productsRef, {
    ...product,
    ...(searchText && { searchText }),
    inStock: product.inStock ?? true,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });

  return docRef.id;
}

/**
 * 제품 저장 (ID 지정, 생성 또는 수정)
 * Admin Agent 등에서 바코드 기준으로 데이터 저장 시 사용
 */
export async function saveProduct(id: string, data: Partial<ProductInput>): Promise<void> {
  if (!db) throw new Error('Firestore is not configured');

  const searchText = buildSearchText(data);
  const docRef = doc(db, COLLECTION_NAME, id);
  await setDoc(docRef, {
    ...data,
    ...(searchText && { searchText }),
    updatedAt: Timestamp.now()
  }, { merge: true });
}

/**
 * 제품 수정 (관리자용)
 */
export async function updateProduct(id: string, updates: Partial<ProductInput>): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: Timestamp.now(),
  });
}

/**
 * 제품 삭제 (관리자용)
 */
export async function deleteProduct(id: string): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
}

/**
 * 재고 업데이트
 */
export async function updateProductStock(id: string, quantity: number): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, {
    stockQuantity: quantity,
    inStock: quantity > 0,
    updatedAt: Timestamp.now(),
  });
}
/**
 * 제품 데이터 초기화 (Seeding)
 */
export async function seedInitialProducts(): Promise<void> {
  if (!db) return;

  const productsRef = collection(db, COLLECTION_NAME);
  const snapshot = await getDocs(productsRef);

  if (!snapshot.empty) {
    console.log('Products already exist, skipping seed.');
    return;
  }

  const SAMPLE_PRODUCTS: ProductInput[] = [
    {
      name: 'Advanced Snail 96 Mucin Power Essence',
      tagline: 'Hydration Powerhouse',
      brand: 'COSRX',
      description: 'Lightweight essence which absorbs into skin fast to give skin a natural glow from the inside.',
      price: 25.00,
      originalPrice: 20.00,
      category: 'Essence',
      imageUrl: 'https://m.media-amazon.com/images/I/510-+2-+-+L._SL1000_.jpg',
      inStock: true,
      stockQuantity: 100,
      rating: 4.8,
      reviewCount: 15420,
      features: ['Hydrating', 'Soothing', 'Glow'],
      ingredients: ['Snail Secretion Filtrate', 'Sodium Hyaluronate'],
      suitableFor: ['Dry', 'Combination', 'Sensitive', 'Normal'],
    },
    {
      name: 'Green Tea Seed Hyaluronic Serum',
      tagline: 'Daily Moisture-Barrier',
      brand: 'Innisfree',
      description: 'A daily moisture-barrier strengthening serum, formulated with Green Tea Tri-biotics™.',
      price: 30.00,
      category: 'Serum',
      imageUrl: 'https://images.innisfree.co.kr/upload/product/33365_l.jpg',
      inStock: true,
      stockQuantity: 50,
      rating: 4.7,
      reviewCount: 8900,
      features: ['Hydrating', 'Strengthening'],
      ingredients: ['Green Tea Extract', 'Hyaluronic Acid'],
      suitableFor: ['Oily', 'Combination', 'Dry'],
    },
    {
      name: 'Low pH Good Morning Gel Cleanser',
      tagline: 'Gentle & Acidic',
      brand: 'COSRX',
      description: 'Gentle gel type cleanser with mildly acidic pH level.',
      price: 14.00,
      category: 'Cleanser',
      imageUrl: 'https://m.media-amazon.com/images/I/51H3+c+Y-bL._SX679_.jpg',
      inStock: true,
      stockQuantity: 200,
      rating: 4.6,
      reviewCount: 5000,
      features: ['Low pH', 'Gentle'],
      ingredients: ['Tea Tree Oil', 'Betaine Salicylate'],
      suitableFor: ['Oily', 'Sensitive', 'Combination'],
    },
    {
      name: 'Relief Sun: Rice + Probiotics',
      tagline: 'Organic Sunscreen',
      brand: 'Beauty of Joseon',
      description: 'Organic sunscreen that applies gently on the skin.',
      price: 18.00,
      category: 'Sunscreen',
      imageUrl: 'https://m.media-amazon.com/images/I/51E1r2W-W0L._SX679_.jpg',
      inStock: true,
      stockQuantity: 300,
      rating: 4.9,
      reviewCount: 2000,
      features: ['No White Cast', 'Moisturizing'],
      ingredients: ['Rice Extract', 'Probiotics'],
      suitableFor: ['All'],
    },
    {
      name: 'Red Blemish Clear Soothing Cream',
      tagline: 'Calming Cream',
      brand: 'Dr.G',
      description: 'Soothing cream tailored for acne-prone skin.',
      price: 32.00,
      category: 'Cream',
      imageUrl: 'https://m.media-amazon.com/images/I/61r-v6-L+lL._AC_SL1500_.jpg',
      inStock: true,
      stockQuantity: 80,
      rating: 4.5,
      reviewCount: 1200,
      features: ['Soothing', 'Non-comedogenic'],
      ingredients: ['Cica', 'Niacinamide'],
      suitableFor: ['Oily', 'Sensitive'],
    },
    {
      name: 'Intensive Pore Mask',
      tagline: 'Pore Clearing',
      brand: 'Innisfree',
      description: 'Volcanic clay mask for pore clearing.',
      price: 16.00,
      category: 'Mask',
      imageUrl: 'https://images.innisfree.co.kr/upload/product/33580_l.png',
      inStock: true,
      stockQuantity: 120,
      rating: 4.6,
      reviewCount: 3000,
      features: ['Pore Care', 'Sebum Control'],
      ingredients: ['Volcanic Ash'],
      suitableFor: ['Oily', 'Combination'],
    },
    {
      name: 'Bakuchiol Retinol Serum',
      tagline: 'Gentle Retinol',
      brand: 'Some By Mi',
      description: 'Gentle retinol serum for anti-aging.',
      price: 28.00,
      category: 'Serum',
      imageUrl: 'https://m.media-amazon.com/images/I/61+y+u+L+lL._AC_SL1500_.jpg',
      inStock: true,
      stockQuantity: 60,
      rating: 4.4,
      reviewCount: 800,
      features: ['Anti-aging', 'Gentle'],
      ingredients: ['Bakuchiol', 'Retinol'],
      suitableFor: ['Dry', 'Aging'],
    },
    {
      name: 'Glowy Tint Balm',
      tagline: 'Moisturizing Tint',
      brand: 'Laneige',
      description: 'Moisturizing lip balm with a tint.',
      price: 22.00,
      category: 'Lip Care',
      imageUrl: 'https://www.laneige.com/kr/ko/product/__icsFiles/afieldfile/2021/11/03/lip_glowy_balm_grapefruit_01.png',
      inStock: true,
      stockQuantity: 150,
      rating: 4.7,
      reviewCount: 3500,
      features: ['Moisturizing', 'Tinted'],
      ingredients: ['Shea Butter'],
      suitableFor: ['All'],
    }
  ];

  for (const product of SAMPLE_PRODUCTS) {
    await addDoc(productsRef, {
      ...product,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  }
  console.log('Seeding complete!');
}
