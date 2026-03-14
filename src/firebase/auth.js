// auth.js
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

// Yeni kullanıcı kaydı
export const register = (email, password) => createUserWithEmailAndPassword(auth, email, password);

// Giriş yapma
export const login = (email, password) => signInWithEmailAndPassword(auth, email, password);

// Çıkış yapma
export const logout = () => signOut(auth);