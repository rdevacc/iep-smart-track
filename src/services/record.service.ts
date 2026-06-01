import {
  addDoc,
  collection,
  getDocs
} from 'firebase/firestore';

import {
  auth,
  db
} from '../lib/firebase';

import { DailyRecord }
  from '../types';

export async function createRecord(
  record: DailyRecord
) {

  const uid =
    auth.currentUser?.uid;

  if (!uid) {
    throw new Error(
      'Not authenticated'
    );
  }

  await addDoc(
    collection(
      db,
      'users',
      uid,
      'records'
    ),
    record
  );

}

export async function loadRecords():
Promise<DailyRecord[]> {

  const uid =
    auth.currentUser?.uid;

  if (!uid) {
    throw new Error(
      'Not authenticated'
    );
  }

  const snapshot =
    await getDocs(
      collection(
        db,
        'users',
        uid,
        'records'
      )
    );

  return snapshot.docs.map(
    doc =>
      doc.data() as DailyRecord
  );

}