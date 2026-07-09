import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
  where,
  type DocumentData,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore';

const readDocument = async <T>(db: Firestore, path: string): Promise<T | null> => {
  const snapshot = await getDoc(doc(db, path));

  if (!snapshot.exists()) {
    return null;
  }

  return { id: snapshot.id, ...snapshot.data() } as T;
};

const writeDocument = async <T extends DocumentData>(db: Firestore, path: string, value: T) => {
  await setDoc(doc(db, path), value);
};

const patchDocument = async <T extends DocumentData>(db: Firestore, path: string, value: T) => {
  await updateDoc(doc(db, path), value);
};

const listCollection = async <T>(db: Firestore, path: string, constraints: QueryConstraint[] = []): Promise<T[]> => {
  const collectionRef = collection(db, path);
  const snapshot = await getDocs(query(collectionRef, ...constraints));

  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as T);
};

export const firestoreRepositoryPrimitives = {
  readDocument,
  writeDocument,
  patchDocument,
  listCollection,
  doc,
  orderBy,
  where,
  writeBatch,
};
