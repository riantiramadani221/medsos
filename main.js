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
async function sukaStatus(idDokumen){
  // mengambil daftar status yang sudah disukai dari HTML 
  const daftarLike = JSON.parse (localStorage.getItem("SUDAH_LIKE")) || []
  // periksa apakah status sudah di sukai 
  if (daftarLike.includes (idDokumen)){
    // jika sudah disukai, tampilkan pesan dan keluar dari fungsi 
    alert ("Anda sudah menyukai status ini.")
    return
  }
  try {
    //(1) update jumlah like di firestore
    await updateDoc(doc(db,"medsos", idDokumen),{
      likes: increment(1) // menambahkan 1 ke jumlah like 
    })
    
    //(2) tambahkan id status ke daftarlike
    daftarLike.push(idDokumen)
    
    //(3) simpan daftarlike ke localStorage
    localStorage.setItem ("SUDAH_LIKE",JSON.stringify(daftarLike))
    
    // 4. update tampilan tombol like
    const tombolLike = document.getElementById(`btn-like-${idDokumen}`)
    tombolLike.classList.add("liked")
    
    //tampilkan pesan sukses 
    alert("Terima kasih telah menyukai status ini")
  }catch (error){
    console.log(error)
    // tampilkan pesan error jika gagal menyukai status
    alert("Gagal menyukai status.")
  }
}
// 1. Impor module yang diperlukan dari firebase dan firestore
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
    increment
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"


const firebaseConfig = {
    apiKey: "AIzaSyBxewTmdeIyl2F1PKHUsD_Zfr4UkAKpLiw",
    authDomain: "rpl2026-abed2.firebaseapp.com",
    projectId: "rpl2026-abed2",
    storageBucket: "rpl2026-abed2.firebasestorage.app",
    messagingSenderId: "767846451741",
    appId: "1:767846451741:web:e74b4fa4f984999c7654f4"
};

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const medsosCollection = collection(db, "medsos")

//(digunakan di halaman admin)
async function postingStatus() {
    
    let teks = document.getElementById("isiStatus").value
    
    // abaikan jika teks kosong 
    // langsung keluar dari fungsi
    if (teks === "") return
    
    console.log(teks)
    
    try {
        // buat dokumen 
        await addDoc(medsosCollection, {
            konten: teks,
            likes: 0,
            waktu: serverTimestamp()
        })
        
    } catch (error) {
        alert("Gagal menambah status, silakan cobab lagi")
        console.log(error)
    }
}
// 4. fungsi untuk memuat timeline status dari firestore
async function muatTimeline() {
    // periksa apakah elemen timeline ada di halaman
    //agar tidak terjadi error jika fungsi ini di panggil di halaman admin.html
    // jika elemen timeline tidak ada,keluar dari fungsi (return)
    if (!document.getElementById("timeline")) return
    
    // buat query juntuk mengambil dokumen dari koleksi medsos
    // urutkan berdasarkan waktu secara menurun(status terbaru di atas)
    const q = query(medsosCollection, orderBy("waktu", "desc"))
    
    // buat variabel untuk menampung id status yang sudah di sukai
    // menggunakan localStorege agar data tetap ada meskipun halaman direfesh
    const daftarLike = JSON.parse (localStorage.getItem("SUDAH_LIKE")) || []
    
    // menggunakan onSnapshot untuk "mendengarkan"
    // perubahan data secara real-time dari firestore
    onSnapshot(q, (snapshot) => {
        // buat variabel untuk menampung HTML timeline
        let output = ""
        
        // loop setiap dokumen di snapshot
        snapshot.forEach((doc) => {
            //ambil data dar dokumen
            const data = doc.data()
            
            // ambil id dokumen 
            const id = doc.id
            
            // ambil id status yang sudah disukai dari localStorage
            // menggunakan fungsi includes untuk memeriksa apakah id status ada di daftarLike
            let sudahLike = daftarLike.includes(id) ? "liked" : ""
            
            // buat HTML untuk setiap status
            output += `
     <div class="post-card">
      <div class="post-content">
        ${data.konten}
        </div>
        <button id="btn-like-${id}" class="btn-like $ {sudahLike}" onclick="sukaStatus('${id}')">
          ${data.likes} suka
          </button>
    </div>
     `
            // tampilkan HTML output di elemen dengan id"timeline"
            document.getElementById("timeline").innerHTML = output
            
        })
        
    })
}

// Fungsi suka status
async function sukaStatus(idDokumen) {
    // mengambil daftat status yang sudah disukai dari localStorage
    const daftarLike = JSON.parse (localStorage.getItem("SUDAH_LIKE")) || []
    
    // Periksa apakah status sudah disukai
    if (daftarLike.includes(idDokumen)) {
        // jika sudah disukai, tampilkan pesan dan keluar dari fungsi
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
window.postingStatus = postingStatus
window.sukaStatus = sukaStatus

// panggil fungsi muatTimeline memuat timeline sa Bubhat halaman di muat
muatTimeline()
// Daftar fungsi ke window scope agar bisa di akses ke HTML
window.postingStatus = postingStatus
window.sukaStatus = sukaStatus
// panggil fungsi mutTimeline untuk memuat timeline saat halaman dimuat 
muatTimeline()