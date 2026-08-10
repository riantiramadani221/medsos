//1.Impor module yang diperlukan dari firbase dan firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc,
  increment
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"

// 2. Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAk8Sxpz4YgDpQDW_G16syA7MTOUwu9dJM",
  authDomain: "uasgenap2026-4c825.firebaseapp.com",
  projectId: "uasgenap2026-4c825",
  storageBucket: "uasgenap2026-4c825.firebasestorage.app",
  messagingSenderId: "374262431493",
  appId: "1:374262431493:web:7714c207c50c34b2d6016c"
}

// 3. suku dingin aplikasi firebase firestote
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const medsosCollection = collection(db, "medsos")

// 4. Fungsi untuk menambah setatus ke firestore
// (digunakan di halaman admin.html)
async function postingStatus() {
  // buat variabel untuk mengambil isi setatus 
  let teks = document.getElementById("isiStatus").value.trim()
  // abaikan jika teks kosong 
  // langsung keluar dari fungsi ini
  if (teks === "") return
  
  try {
    // buat dokumen baru di firestore 
    await addDoc(medsosCollection, {
      konten: teks,
      like: 0,
      waktu: serverTimestamp()
    })
    
    // kosongkan input teks setelah berhasil menambahkan status
    document.getElementById("isiStatus").value = ""
    
    // tampilkan pesan sukses
    alert("Status berhasil ditambahkan ")
  } catch (error) {
    // tampilkan pesan error jika gagal menambahkan Status 
    alert("gagal menambahkan Status.Silahkan coba lagi.")
    
    
  }
}
// 4.
async function muatTimeline() {
  // periksa apakah elemen timeline ada di halaman 
  // agar tidak terjadi error jika fungsi ini di halaman admin.html
  // jadi elemen timen timeline tidakada, keluar dari fungsi (returan)
  if (!document.getElementById("timeline")) return
  
  // buat query untuk memanggil dokumen dari koleksi medsos
  // urutan berdasarkan waktu secara menurun (setatus terbaru di atas)
  const q = query(medsosCollection, orderBy("waktu", "desc"))
  
  // menggunakan onSnapshot untuk "mendengarkan "
  // perubahan data secara real-time dari firestore 
  onSnapshot(q, (snapshot) => {
    // buat variabel untuk menampung HTML timeline 
    let output = ""
    
    // loop setiap dokumen dari snapshot
    snapshot.forEach((doc) => {
      //ambil data dari dokumen
      const data = doc.data()
      
      // ambil id dokumen
      const id = doc.id
      
      // buat HTML untuk setiap status 
      output += `
      <div class="post-card">
      <div class="post-content">
      ${data.konten}
      </div>
      </div>  
      `
    })
    // tampilkan HTML timeline di elemen dari id "timeline"
    document.getElementById("timeline").innerHTML = output
  })
}

// Daftar fungsi ke window scope agar bisa di akses ke HTML
window.postingStatus = postingStatus

// panggil fungsi mutTimeline untuk memuat timeline saat halaman dimuat 
muatTimeline()