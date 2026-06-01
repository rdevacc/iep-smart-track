import { initializeApp } from "firebase/app";
import {
getAuth,
GoogleAuthProvider,
} from "firebase/auth";
import {
getFirestore,
doc,
getDocFromServer,
Firestore,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";
import type { Auth } from "firebase/auth";

// Provide typings for Vite's import.meta.env in this file to avoid
// "Property 'env' does not exist on type 'ImportMeta'" errors.
declare global {
	interface ImportMetaEnv {
		readonly VITE_FIREBASE_API_KEY?: string;
		readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
		readonly VITE_FIREBASE_PROJECT_ID?: string;
		readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
		readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
		readonly VITE_FIREBASE_APP_ID?: string;
	}

	interface ImportMeta {
		readonly env: ImportMetaEnv;
	}
}

const firebaseConfig = {
apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
messagingSenderId:
import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

if (
!firebaseConfig.apiKey ||
!firebaseConfig.projectId
) {
throw new Error(
"Firebase environment variables are missing"
);
}

export const app = initializeApp(firebaseConfig);

export const db: Firestore =
getFirestore(app);

export const auth: Auth =
getAuth(app);

export const storage =
getStorage(app);

export const googleProvider =
new GoogleAuthProvider();

export async function testConnection() {
try {
await getDocFromServer(
doc(db, "test", "connection")
);
} catch (error) {
console.error(
"[FIREBASE_CONNECTION_ERROR]",
error
);
}
}

export const OperationType = {
CREATE: "create",
UPDATE: "update",
DELETE: "delete",
LIST: "list",
GET: "get",
WRITE: "write",
} as const;

export interface FirestoreErrorInfo {
error: string;
operationType:
typeof OperationType[keyof typeof OperationType];
path: string | null;
authInfo: {
userId?: string;
};
}

export function handleFirestoreError(
error: unknown,
operationType:
typeof OperationType[keyof typeof OperationType],
path: string | null
) {
const errInfo: FirestoreErrorInfo = {
error:
error instanceof Error
? error.message
: String(error),
authInfo: {
userId:
auth.currentUser?.uid,
},
operationType,
path,
};

console.error(
"[FIRESTORE_ERROR]",
errInfo
);

throw new Error(
JSON.stringify(errInfo)
);
}
