/*
 * 가짜 서버의 저장소. 브라우저 localStorage에 하나의 객체(DB)로 저장함.
 * 나중에 실제 백엔드를 붙이면 이 파일과 api 폴더만 바꾸면 됨.
 */
import type { Product } from '../types/product';
import { SAMPLE_PRODUCTS } from '../data/products';

const DB_KEY = 'shop-db';

/**
 * DB 버전. 샘플 데이터 구조를 바꾸면 이 숫자를 올림.
 * 저장된 DB의 버전이 다르면 새 샘플 데이터로 다시 만듦
 * (관리자 대시보드에서 "샘플 데이터를 고쳐도 반영이 안 되던" 문제를 막기 위함)
 */
const DB_VERSION = 1;

interface Db {
  version: number;
  products: Product[];
  // 5단계에서 orders, users 추가 예정
}

/** 서버가 돌려주는 에러를 흉내 냄 (status: 404 = 없음, 400 = 잘못된 요청 등) */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** 실제 서버처럼 0.2~0.4초 기다렸다가 응답 */
export const delay = (ms = 200 + Math.random() * 200) => new Promise((resolve) => setTimeout(resolve, ms));

function createDb(): Db {
  return { version: DB_VERSION, products: structuredClone(SAMPLE_PRODUCTS) };
}

export function readDb(): Db {
  try {
    const raw = localStorage.getItem(DB_KEY);
    const db = raw ? (JSON.parse(raw) as Db) : null;
    if (db && db.version === DB_VERSION) return db;
  } catch {
    // 저장된 값이 깨졌으면 새로 만듦
  }
  const fresh = createDb();
  writeDb(fresh);
  return fresh;
}

export function writeDb(db: Db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}
