import { db } from "./firebase-config.js";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("gradeForm");
const tabel = document.getElementById("tabelData");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

let editingId = null; // Track ID yang sedang di-edit

// Submit form (Tambah atau Update)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nim = form.nim.value.trim();
  const nama = form.nama.value.trim();
  const matkul = form.matkul.value.trim();
  const nilai = form.nilai.value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    alert("Harap isi semua field!");
    return;
  }

  try {
    if (editingId) {
      // UPDATE data yang sudah ada
      await updateDoc(doc(db, "nilai_mahasiswa", editingId), { nim, nama, matkul, nilai });
      alert("Data berhasil diupdate!");
      editingId = null;
      submitBtn.textContent = "Simpan Nilai";
      cancelBtn.style.display = "none";
    } else {
      // TAMBAH data baru
      await addDoc(collection(db, "nilai_mahasiswa"), { nim, nama, matkul, nilai });
      alert("Data berhasil disimpan!");
    }
    form.reset();
    loadData();
  } catch (error) {
    console.error("Gagal simpan data:", error);
    alert("Terjadi kesalahan!");
  }
});

// Tombol Batal (cancel edit)
cancelBtn.addEventListener("click", () => {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Simpan Nilai";
  cancelBtn.style.display = "none";
});

// Load data dari Firestore
async function loadData() {
  tabel.innerHTML = "";
  try {
    const querySnapshot = await getDocs(collection(db, "nilai_mahasiswa"));
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const row = document.createElement("tr");
      
      row.innerHTML = `
        <td>${data.nim}</td>
        <td>${data.nama}</td>
        <td>${data.matkul}</td>
        <td>${data.nilai}</td>
        <td>
          <button class="edit-btn" data-id="${docSnap.id}" data-nim="${data.nim}" data-nama="${data.nama}" data-matkul="${data.matkul}" data-nilai="${data.nilai}">Edit</button>
          <button class="delete-btn" data-id="${docSnap.id}">Hapus</button>
        </td>
      `;
      
      tabel.appendChild(row);
    });

    // Event listener untuk tombol Edit
    document.querySelectorAll(".edit-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const target = e.target;
        editingId = target.dataset.id;
        form.nim.value = target.dataset.nim;
        form.nama.value = target.dataset.nama;
        form.matkul.value = target.dataset.matkul;
        form.nilai.value = target.dataset.nilai;
        submitBtn.textContent = "Update Nilai";
        cancelBtn.style.display = "inline-block";
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Event listener untuk tombol Hapus
    document.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        if (confirm("Yakin ingin menghapus data ini?")) {
          try {
            await deleteDoc(doc(db, "nilai_mahasiswa", id));
            alert("Data berhasil dihapus!");
            loadData();
          } catch (error) {
            console.error("Gagal hapus data:", error);
            alert("Terjadi kesalahan!");
          }
        }
      });
    });

  } catch (error) {
    console.error("Gagal load data:", error);
  }
}

loadData();