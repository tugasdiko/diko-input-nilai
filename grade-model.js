// grade-model.js

// Import konfigurasi Firestore
import { db } from "./firebase-config.js";

// Import fungsi Firestore modular
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

// Referensi ke koleksi "mahasiswa"
const mahasiswaRef = collection(db, "mahasiswa");

// 🔹 Ambil semua data mahasiswa
export async function getAllData() {
  try {
    const snapshot = await getDocs(mahasiswaRef);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    }));
  } catch (error) {
    console.error("❌ Gagal mengambil data:", error);
    return [];
  }
}

// 🔹 Tambahkan data baru
export async function addData(mahasiswa) {
  try {
    await addDoc(mahasiswaRef, mahasiswa);
    console.log("✅ Data berhasil ditambahkan ke Firestore");
  } catch (error) {
    console.error("❌ Gagal menambah data:", error);
  }
}

// 🔹 Hapus data berdasarkan ID
export async function deleteData(id) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await deleteDoc(docRef);
    console.log("🗑️ Data berhasil dihapus dari Firestore");
  } catch (error) {
    console.error("❌ Gagal menghapus data:", error);
  }
}

// 🔹 Perbarui data mahasiswa
export async function updateData(id, dataBaru) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await updateDoc(docRef, dataBaru);
    console.log("🔄 Data berhasil diperbarui di Firestore");
  } catch (error) {
    console.error("❌ Gagal memperbarui data:", error);
  }
}