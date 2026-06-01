import {
  addDoc,
  collection,
  getDocs
} from 'firebase/firestore';

import {
  auth,
  db
} from '../lib/firebase';

import {
  doc,
  deleteDoc
} from 'firebase/firestore';

import { Student } from '../types';

export async function createStudent(
  student: Student
) {

  try {

    const uid =
      auth.currentUser?.uid;

    if (!uid) {
      throw new Error(
        'Not authenticated'
      );
    }

    const result =
      await addDoc(
        collection(
          db,
          'users',
          uid,
          'students'
        ),
        student
      );

    console.log(
      "FIRESTORE DOC CREATED:",
      result.id
    );

  } catch (error) {

    console.error(
      "FIRESTORE CREATE ERROR:",
      error
    );

    throw error;

  }

}

export async function loadStudents(): Promise<Student[]> {

  const uid =
    auth.currentUser?.uid;

  console.log(
    "LOAD STUDENTS UID:",
    uid
  );

  const snapshot =
    await getDocs(
      collection(
        db,
        'users',
        uid!,
        'students'
      )
    );

  console.log(
    "STUDENT COUNT:",
    snapshot.size
  );

  return snapshot.docs.map(
    doc => ({
      firestoreId: doc.id,
      ...(doc.data() as Student)
    })
  );
}

export async function deleteStudent(
  firestoreId: string
) {

  await deleteDoc(
    doc(
      db,
      'users',
      auth.currentUser!.uid,
      'students',
      firestoreId
    )
  );

}