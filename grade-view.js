// grade-view.js
import { hapusMahasiswa, tambahMahasiswa, tampilkanData } from "./grade-controller.js";

const form = document.getElementById("form-nilai");
const tableBody = document.getElementById("table-body");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nim = form.nim.value;
  const nama = form.nama.value;
  const tugas = parseFloat(form.tugas.value);
  const uts = parseFloat(form.uts.value);
  const uas = parseFloat(form.uas.value);

  await tambahMahasiswa(nim, nama, tugas, uts, uas);
  form.reset();
});

export function renderData(data) {
  tableBody.innerHTML = "";

  data.forEach((mhs) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${mhs.nim}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.tugas}</td>
      <td>${mhs.uts}</td>
      <td>${mhs.uas}</td>
      <td>${mhs.nilaiAkhir.toFixed(2)}</td>
      <td>${mhs.grade}</td>
      <td>
        <button class="hapus-btn" data-id="${mhs.id}">Hapus</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  document.querySelectorAll(".hapus-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      await hapusMahasiswa(id);
    });
  });
}

window.addEventListener("DOMContentLoaded", tampilkanData);