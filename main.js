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
  
  // buat variabel untuk menampung id status sudah disukai
  const daftarLike = JSON.parse (localStorage.getItem("SUDAH_LIKE")) || []
  
  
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
      //ambil id status yang sudah di sukai dari localstorage 
      // menggunakan fungsi includes untuk meriksa apakah id status ada di daftarLike
      let sudahLike = daftarLike.includes( id)
      ? "liked" :""
      
      // buat HTML untuk setiap status 
      output += `
      <div class="post-card">
      <div class="post-content">
      ${data.konten}
      </div>
      <button id="btn-like-${id}" class=btn-like ${sudahLike}" onclick="sukaStatus('${id}')">
      ❤️ ${data.likes} Suka 
      </button>
      </div>  
      `
    })
    // tampilkan HTML timeline di elemen dari id "timeline"
    document.getElementById("timeline").innerHTML = output
  })
}

// 6.fungsi suka setatus 
 

// Fungsi suka status
async function sukaStatus(idDokumen) {
    // mengambil daftat status yang sudah disukai dari localStorage
    const daftarLike = JSON.parse (localStorage.getItem("SUDAH_LIKE")) || []
    
    // Periksa apakah status sudah disukai
    if (daftarLike.includes(idDokumen)) {
        // jika sudah disukai, tampilkan pesan
        
        alert("Anda sudah menyukai status ini.")
        return
    }
    
    try {
     // (1)   update jumlah like di firestore
     await updateDoc(doc(db,"medsos" , idDokumen),{
         likes: increment(1) // menambahkan 1 ke jumlah Like
     })
     
     // (2) tambahkan id status ke daftarLike
     daftarLike.push(idDokumen)
     
     // (3) simpan daftarLike ke localStorage
     localStorage.setItem("SUDAH_LIKE" , JSON.stringify(daftarLike))
     
     // (4) update tampilan tombol Like
     const tombolLike = document.getElementById(`btn-like-${idDokumen}`)
     tombolLike.classList.add("liked")
     
     // tampilkan pesan sukses
     alert("Terima kasih telah menyukai status ini!")
    }catch (error) {
        console.log(error)
        
        // tampilkan pesan error jika gagal menyukai status
        alert("gagal menyukai status.")
    }
}

// 7. Fungsi untuk memuat daftar postingan di admin.html beserta tombol Hapus
function muatDaftarAdmin() {
    if (!document.getElementById("daftarAdmin")) return

    const q = query(medsosCollection, orderBy("waktu", "desc"))

    onSnapshot(q, (snapshot) => {
        let output = ""
        if (snapshot.empty) {
            output = "<p style='color: #8e8e8e; font-size: 14px;'>Belum ada postingan.</p>"
        } else {
            snapshot.forEach((doc) => {
                let data = doc.data()
                let id = doc.id

                output += `
                    <div class="post-card">
                        <div class="post-content">${data.konten}</div>
                        <button class="btn-delete" onclick="hapusStatus('${id}')">
                            🗑️ Hapus Post
                        </button>
                    </div>
                `
            })
        }
        document.getElementById("daftarAdmin").innerHTML = output
    })
}

// 8. Fungsi untuk menghapus status dari Firestore
async function hapusStatus(idDokumen) {
    // Konfirmasi sebelum menghapus
    if (!confirm("Apakah Anda yakin ingin menghapus postingan ini?")) return

    try {
        await deleteDoc(doc(db, "medsos", idDokumen))
        tampilToast("🗑️ Postingan berhasil dihapus!")
    } catch (error) {
        console.error(error)
        tampilToast("❌ Gagal menghapus postingan.")
    }
}
// Daftarkan fungsi ke window scope agar bisa diakses dari HTML
window.postingStatus = postingStatus
window.sukaStatus = sukaStatus
window.hapusStatus = hapusStatus

// Panggil fungsi muatTimeline dan muatDaftarAdmin saat halaman dimuat
muatTimeline()
muatDaftarAdmin()
// daftarkan fungsi ke bhwindow scope agar bisa di akses dari html 

