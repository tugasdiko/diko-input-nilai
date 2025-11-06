// grade-controller.js
import { addData, getAllData, deleteData, updateData } from "./grade-model.js";
import { renderData } from "./grade-view.js";

function hitungNilaiAkhir(tugas, uts, uas) {
  return (tugas * 0.2) + (uts * 0.35) + (uas * 0.45);
}

function tentukanGrade(nilaiAkhir) {
  if (nilaiAkhir >= 85) return "A";
  if (nilaiAkhir >= 75) return "B";
  if (nilaiAkhir >= 65) return "C";
  if (nilaiAkhir >= 50) return "D";
  return "E";
}

export async function tambahMahasiswa(nim, nama, tugas, uts, uas) {
  const nilaiAkhir = hitungNilaiAkhir(tugas, uts, uas);
  const grade = tentukanGrade(nilaiAkhir);

  const data = { nim, nama, tugas, uts, uas, nilaiAkhir, grade };
  await addData(data);
  await tampilkanData();
}

export async function tampilkanData() {
  const data = await getAllData();
  renderData(data);
}

export async function hapusMahasiswa(id) {
  await deleteData(id);
  await tampilkanData();
}

export async function editMahasiswa(id, dataBaru) {
  await updateData(id, dataBaru);
  await tampilkanData();
}