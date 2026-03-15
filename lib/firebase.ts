import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import type { FileMetadata } from "@/types/file";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function getFirebaseApp(): FirebaseApp | null {
  if (getApps().length === 0) {
    if (!firebaseConfig.projectId) return null;
    return initializeApp(firebaseConfig);
  }
  return getApps()[0] as FirebaseApp;
}

export function getDb(): Firestore | null {
  const app = getFirebaseApp();
  if (!app) return null;
  return getFirestore(app);
}

const FILES_COLLECTION = "files";

export async function saveFileMetadata(metadata: FileMetadata): Promise<string> {
  const db = getDb();
  if (!db) throw new Error("Firebase not configured");

  const { addDoc, collection } = await import("firebase/firestore");
  const docRef = await addDoc(collection(db, FILES_COLLECTION), {
    ...metadata,
    uploadTimestamp: metadata.uploadTimestamp,
  });
  return docRef.id;
}

export async function getFilesByWallet(walletAddress: string): Promise<FileMetadata[]> {
  const db = getDb();
  if (!db) return [];

  const { collection, query, where, getDocs } = await import("firebase/firestore");
  const q = query(
    collection(db, FILES_COLLECTION),
    where("walletAddress", "==", walletAddress)
  );
  const snapshot = await getDocs(q);
  const list = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    uploadTimestamp: doc.data().uploadTimestamp?.toMillis?.() ?? doc.data().uploadTimestamp,
  })) as FileMetadata[];
  list.sort((a, b) => (b.uploadTimestamp ?? 0) - (a.uploadTimestamp ?? 0));
  return list;
}
