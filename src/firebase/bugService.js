import { db, auth } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  arrayUnion,
} from "firebase/firestore";

//  Projeler 
export const addProject = async (name) => {
  if (!auth.currentUser) return;
  return await addDoc(collection(db, "users", auth.currentUser.uid, "projects"), { name });
};

export const getProjects = async () => {
  if (!auth.currentUser) return [];
  const snapshot = await getDocs(collection(db, "users", auth.currentUser.uid, "projects"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateProjectName = async (projectId, newName) => {
  const projectRef = doc(db, "users", auth.currentUser.uid, "projects", projectId);
  await updateDoc(projectRef, { name: newName });
};


export const deleteProject = async (projectId) => {
  const projectRef = doc(db, "users", auth.currentUser.uid, "projects", projectId);
  await deleteDoc(projectRef);
};

// Bugs 
export const addBugToProject = async (projectId, title) => {
  if (!auth.currentUser) return;
  return await addDoc(
    collection(db, "users", auth.currentUser.uid, "projects", projectId, "bugs"),
    { title, notes: [] }
  );
};

export const getBugsFromProject = async (projectId) => {
  if (!auth.currentUser) return [];
  const snapshot = await getDocs(
    collection(db, "users", auth.currentUser.uid, "projects", projectId, "bugs")
  );
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateBugTitle = async (projectId, bugId, newTitle) => {
  const bugRef = doc(db, "users", auth.currentUser.uid, "projects", projectId, "bugs", bugId);
  await updateDoc(bugRef, { title: newTitle });
};

export const deleteBugFromProject = async (projectId, bugId) => {
  const bugRef = doc(db, "users", auth.currentUser.uid, "projects", projectId, "bugs", bugId);
  await deleteDoc(bugRef);
};

export const addNoteToBug = async (projectId, bugId, note) => {
  const bugRef = doc(db, "users", auth.currentUser.uid, "projects", projectId, "bugs", bugId);
  await updateDoc(bugRef, { notes: arrayUnion(note) });
};
// Checkbox tik durumunu güncelle
export const updateBugCompletion = async (projectId, bugId, completed) => {
  const bugRef = doc(db, "users", auth.currentUser.uid, "projects", projectId, "bugs", bugId);
  await updateDoc(bugRef, { completed });
};