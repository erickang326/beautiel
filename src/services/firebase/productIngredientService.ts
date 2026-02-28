/**
 * Product Ingredient Service
 * 전성분 정보 Firebase 저장 및 관리
 */

import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/config/firebase';

// 전성분 상태
export type IngredientStatus = 'pending' | 'verified' | 'rejected';
export type ConfidenceLevel = 'high' | 'medium' | 'low';

// 검색 결과 기록
export interface SearchResultRecord {
  source: string;
  url?: string;
  confidence: ConfidenceLevel;
}

// 전성분 데이터
export interface ProductIngredients {
  barcode: string;
  productName: string;
  ingredients: string;          // INCI 성분 목록
  ingredientsKorean?: string;   // 한글 성분명 (선택)
  source: 'search' | 'manual' | 'known_database';
  sourceUrl?: string;
  status: IngredientStatus;
  confidence: ConfidenceLevel;
  searchAttempted: boolean;
  searchResults?: SearchResultRecord[];
  verifiedBy?: string;          // 검증한 관리자 이메일
  verifiedAt?: Date;
  notes?: string;               // 관리자 메모
  createdAt: Date;
  updatedAt: Date;
}

// Firestore 저장용 (Date -> Timestamp)
interface ProductIngredientsFirestore extends Omit<ProductIngredients, 'createdAt' | 'updatedAt' | 'verifiedAt'> {
  createdAt: Timestamp;
  updatedAt: Timestamp;
  verifiedAt?: Timestamp;
}

const COLLECTION_NAME = 'productIngredients';

/**
 * Firestore 데이터를 앱 타입으로 변환
 */
const fromFirestore = (data: ProductIngredientsFirestore): ProductIngredients => ({
  ...data,
  createdAt: data.createdAt?.toDate() || new Date(),
  updatedAt: data.updatedAt?.toDate() || new Date(),
  verifiedAt: data.verifiedAt?.toDate(),
});

/**
 * 바코드로 전성분 정보 조회
 */
export const getProductIngredients = async (barcode: string): Promise<ProductIngredients | null> => {
  if (!db) {
    console.warn('[Ingredients] Firebase not configured');
    return null;
  }

  try {
    const docRef = doc(db, COLLECTION_NAME, barcode);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return fromFirestore(docSnap.data() as ProductIngredientsFirestore);
    }

    return null;
  } catch (error) {
    console.error('[Ingredients] Error getting:', error);
    return null;
  }
};

/**
 * 전성분 정보 저장
 */
export const saveProductIngredients = async (
  barcode: string,
  data: Partial<Omit<ProductIngredients, 'barcode' | 'createdAt' | 'updatedAt'>>
): Promise<void> => {
  if (!db) {
    console.warn('[Ingredients] Firebase not configured');
    return;
  }

  try {
    const docRef = doc(db, COLLECTION_NAME, barcode);
    const existing = await getDoc(docRef);
    const now = Timestamp.now();

    if (existing.exists()) {
      await updateDoc(docRef, {
        ...data,
        updatedAt: now,
      });
    } else {
      await setDoc(docRef, {
        barcode,
        productName: data.productName || '',
        ingredients: data.ingredients || '',
        source: data.source || 'manual',
        status: data.status || 'pending',
        confidence: data.confidence || 'low',
        searchAttempted: data.searchAttempted || false,
        createdAt: now,
        updatedAt: now,
        ...data,
      });
    }

    console.log(`[Ingredients] Saved for ${barcode}`);
  } catch (error) {
    console.error('[Ingredients] Error saving:', error);
    throw error;
  }
};

/**
 * 관리자가 전성분 수동 입력/수정
 */
export const setManualIngredients = async (
  barcode: string,
  ingredients: string,
  adminEmail: string,
  notes?: string
): Promise<void> => {
  await saveProductIngredients(barcode, {
    ingredients,
    source: 'manual',
    status: 'verified',
    confidence: 'high',
    verifiedBy: adminEmail,
    verifiedAt: new Date(),
    notes,
  });
};

/**
 * 전성분 상태 업데이트 (검증/거부)
 */
export const updateIngredientStatus = async (
  barcode: string,
  status: IngredientStatus,
  adminEmail: string,
  notes?: string
): Promise<void> => {
  if (!db) return;

  try {
    const docRef = doc(db, COLLECTION_NAME, barcode);
    await updateDoc(docRef, {
      status,
      verifiedBy: adminEmail,
      verifiedAt: Timestamp.now(),
      notes: notes || null,
      updatedAt: Timestamp.now(),
    });

    console.log(`[Ingredients] Status updated to ${status} for ${barcode}`);
  } catch (error) {
    console.error('[Ingredients] Error updating status:', error);
    throw error;
  }
};

/**
 * 상태별 전성분 목록 조회
 */
export const getIngredientsByStatus = async (
  status?: IngredientStatus
): Promise<ProductIngredients[]> => {
  if (!db) return [];

  try {
    const collectionRef = collection(db, COLLECTION_NAME);
    let q;

    if (status) {
      q = query(
        collectionRef,
        where('status', '==', status),
        orderBy('updatedAt', 'desc')
      );
    } else {
      q = query(collectionRef, orderBy('updatedAt', 'desc'));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => fromFirestore(doc.data() as ProductIngredientsFirestore));
  } catch (error) {
    console.error('[Ingredients] Error listing:', error);
    return [];
  }
};

/**
 * 검색 미시도 제품 목록 조회
 */
export const getProductsWithoutIngredientSearch = async (): Promise<ProductIngredients[]> => {
  if (!db) return [];

  try {
    const collectionRef = collection(db, COLLECTION_NAME);
    const q = query(
      collectionRef,
      where('searchAttempted', '==', false)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => fromFirestore(doc.data() as ProductIngredientsFirestore));
  } catch (error) {
    console.error('[Ingredients] Error listing unsearched:', error);
    return [];
  }
};

/**
 * 전체 전성분 데이터 조회 (관리자용)
 */
export const getAllProductIngredients = async (): Promise<ProductIngredients[]> => {
  if (!db) return [];

  try {
    const collectionRef = collection(db, COLLECTION_NAME);
    const q = query(collectionRef, orderBy('updatedAt', 'desc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => fromFirestore(doc.data() as ProductIngredientsFirestore));
  } catch (error) {
    console.error('[Ingredients] Error getting all:', error);
    return [];
  }
};
