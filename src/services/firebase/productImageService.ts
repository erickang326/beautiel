/**
 * Product Image Service
 * 바코드 기반 제품 이미지 관리
 * - Firestore에 이미지 URL 매핑 저장
 * - Firebase Storage에 이미지 저장
 * - Google 검색으로 이미지 자동 수집
 * - 관리자 수정 지원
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
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage } from '@/config/firebase';

// 제품 이미지 데이터 타입
export interface ProductImage {
  barcode: string;
  productName: string;
  imageUrl: string;              // 현재 사용 중인 이미지 URL
  storageUrl?: string;           // Firebase Storage URL (자동 저장된 경우)
  originalSearchUrl?: string;    // 검색으로 찾은 원본 URL
  manualOverride: boolean;       // 관리자가 수동 설정했는지
  source: 'search' | 'manual' | 'default';  // 이미지 소스
  status: 'pending' | 'verified' | 'rejected';  // 검증 상태
  createdAt: Date;
  updatedAt: Date;
  verifiedBy?: string;           // 검증한 관리자
  verifiedAt?: Date;
}

export type ProductImageInput = Omit<ProductImage, 'createdAt' | 'updatedAt'>;

const COLLECTION_NAME = 'productImages';
const STORAGE_PATH = 'product-images';

// 기본 이미지 URL (이미지 없을 때 사용)
const DEFAULT_IMAGE_URL = '/images/product-placeholder.png';

/**
 * 바코드로 제품 이미지 조회
 */
export async function getProductImage(barcode: string): Promise<ProductImage | null> {
  if (!db) {
    console.warn('Firestore is not configured');
    return null;
  }

  try {
    const docRef = doc(db, COLLECTION_NAME, barcode);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    const data = docSnap.data();
    return {
      ...data,
      barcode: docSnap.id,
      createdAt: data.createdAt?.toDate(),
      updatedAt: data.updatedAt?.toDate(),
      verifiedAt: data.verifiedAt?.toDate(),
    } as ProductImage;
  } catch (error) {
    console.error('Error getting product image:', error);
    return null;
  }
}

/**
 * 제품 이미지 URL 가져오기 (없으면 기본 이미지)
 */
export async function getProductImageUrl(barcode: string): Promise<string> {
  const productImage = await getProductImage(barcode);
  return productImage?.imageUrl || DEFAULT_IMAGE_URL;
}

/**
 * 제품 이미지 저장/업데이트
 */
export async function saveProductImage(
  barcode: string,
  data: Partial<ProductImageInput>
): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  const docRef = doc(db, COLLECTION_NAME, barcode);
  const existing = await getDoc(docRef);

  if (existing.exists()) {
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } else {
    await setDoc(docRef, {
      barcode,
      imageUrl: DEFAULT_IMAGE_URL,
      manualOverride: false,
      source: 'default',
      status: 'pending',
      ...data,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  }
}

/**
 * 관리자가 이미지 URL 수동 설정
 * Firebase Storage 업로드 없이 외부 URL을 직접 Firestore에 저장
 * (CORS 문제 방지)
 */
export async function setManualImageUrl(
  barcode: string,
  imageUrl: string,
  adminId?: string
): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not configured');
  }

  // 외부 URL을 직접 Firestore에 저장 (Firebase Storage 업로드 스킵)
  await saveProductImage(barcode, {
    imageUrl: imageUrl,
    originalSearchUrl: imageUrl,
    manualOverride: true,
    source: 'manual',
    status: 'verified',
    verifiedBy: adminId,
    verifiedAt: new Date(),
  } as Partial<ProductImageInput>);
}

/**
 * 외부 이미지를 Firebase Storage에 저장
 */
export async function downloadAndStoreImage(
  barcode: string,
  imageUrl: string
): Promise<string> {
  if (!storage) {
    throw new Error('Firebase Storage is not configured');
  }

  try {
    // 이미지 다운로드
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }

    const blob = await response.blob();

    // 파일 확장자 추출
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    const extension = contentType.includes('png') ? 'png' :
                      contentType.includes('webp') ? 'webp' : 'jpg';

    // Firebase Storage에 업로드
    const storageRef = ref(storage, `${STORAGE_PATH}/${barcode}.${extension}`);
    await uploadBytes(storageRef, blob, { contentType });

    // 다운로드 URL 반환
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (error) {
    console.error('Error storing image:', error);
    throw error;
  }
}

/**
 * Firebase Storage에서 이미지 삭제
 */
export async function deleteStoredImage(barcode: string): Promise<void> {
  if (!storage) {
    throw new Error('Firebase Storage is not configured');
  }

  try {
    // 가능한 확장자들로 시도
    const extensions = ['jpg', 'png', 'webp'];
    for (const ext of extensions) {
      try {
        const storageRef = ref(storage, `${STORAGE_PATH}/${barcode}.${ext}`);
        await deleteObject(storageRef);
        return;
      } catch {
        // 해당 확장자 파일이 없으면 다음 시도
        continue;
      }
    }
  } catch (error) {
    console.error('Error deleting image:', error);
    throw error;
  }
}

/**
 * 모든 제품 이미지 조회 (관리자용)
 */
export async function getAllProductImages(
  filter?: {
    status?: ProductImage['status'];
    source?: ProductImage['source'];
  }
): Promise<ProductImage[]> {
  if (!db) {
    console.warn('Firestore is not configured');
    return [];
  }

  try {
    const imagesRef = collection(db, COLLECTION_NAME);
    let q = query(imagesRef, orderBy('updatedAt', 'desc'));

    if (filter?.status) {
      q = query(imagesRef, where('status', '==', filter.status), orderBy('updatedAt', 'desc'));
    }

    const snapshot = await getDocs(q);

    let images = snapshot.docs.map((doc) => ({
      ...doc.data(),
      barcode: doc.id,
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
      verifiedAt: doc.data().verifiedAt?.toDate(),
    })) as ProductImage[];

    if (filter?.source) {
      images = images.filter(img => img.source === filter.source);
    }

    return images;
  } catch (error) {
    console.error('Error getting all product images:', error);
    return [];
  }
}

/**
 * 이미지 검증 상태 업데이트 (관리자용)
 */
export async function updateImageStatus(
  barcode: string,
  status: ProductImage['status'],
  adminId?: string
): Promise<void> {
  await saveProductImage(barcode, {
    status,
    verifiedBy: adminId,
    verifiedAt: new Date(),
  } as Partial<ProductImageInput>);
}

/**
 * 검증 대기 중인 이미지 개수
 */
export async function getPendingImageCount(): Promise<number> {
  if (!db) {
    return 0;
  }

  try {
    const imagesRef = collection(db, COLLECTION_NAME);
    const q = query(imagesRef, where('status', '==', 'pending'));
    const snapshot = await getDocs(q);
    return snapshot.size;
  } catch (error) {
    console.error('Error getting pending count:', error);
    return 0;
  }
}
