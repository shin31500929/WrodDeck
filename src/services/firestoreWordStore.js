// =============================================================
// Firestore 版の単語ストア
// データは users/{ユーザーID}/words/{単語ID} に保存されます。
// =============================================================
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

export function createFirestoreWordStore(uid) {
  const wordsRef = collection(db, "users", uid, "words");

  return {
    async list() {
      const snap = await getDocs(query(wordsRef, orderBy("createdAt")));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    },
    async add(fields) {
      const data = { createdAt: Date.now(), ...fields };
      const ref = await addDoc(wordsRef, data);
      return { id: ref.id, ...data };
    },
    async update(id, fields) {
      await updateDoc(doc(wordsRef, id), fields);
    },
    async remove(id) {
      await deleteDoc(doc(wordsRef, id));
    },
  };
}
