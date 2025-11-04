Program ini digunakan untuk mencatat, mengelola, dan menampilkan kehadiran siswa. Dilengkapi fitur login, manajemen user, history kehadiran, dan summary bulanan.

Struktur Program nya :
1. attendance.Controller yang berfungsi mengelola data kehadiran siswa, termasuk input harian, history harian, dan summary bulanan.  
2. Auth.Controller berfungsi Menangani autentikasi pengguna, login, logout, dan validasi token.  
3. User.Controller berfungsi Mengelola data user/siswa, termasuk CRUD (Create, Read, Update, Delete) data siswa.

Penjelasan nya 

1. Buka terminal untuk melakukan install package.json, package-lock.json dan node_modules.
npm install (untuk install package-lock.json dan node_modules)
npm init -y (untuk install package.json)

2. halaman login (kode)
![Login](<ss nya/login.png>) 
 Output 
![Hasil Login](<ss nya/login(output).png>)
Setelah berhasil login kita akan di berikan token yang dapat digunakan untuk mengakses API. di login ini kita menambahkan username dan password contohnya :
{
    "username" : "istrijaemin",
    "password" : "12345"
}
ini bisa di sesuaikan seperti yang ada di userList. Setelah login, token harus dikirim di setiap request header Authorization: Bearer <token> 

3. menambahkan data user
![POST](<ss nya/menambahkan.png>) ini untuk contoh menambahkan data user dengan menggunakan token yang sudah diperoleh dari login tadi beserta output nya
![Contoh](<ss nya/Screenshot 2025-11-03 125953.png>) berikut merupakan contoh body yang digunakan (menggunakan body kemudian pilih raw dan pastikan menggunakan JSON)

4. mengubah data yang sudah ada
![PUT](<ss nya/put.png>) di Headers tetap di tuliskan token yang sudah dikta dapat kan dari login tadi, berikut merupakan hasil output nya. di body jangan lupa di tuliskan seperti yang ada di userList, contohnya seperti ini :
({
    "name" : "bella",
    "username" : "istrijaemin",
    "password" : "12345",
    "role" : "user"
})

5. menampilkan data user berdasarkan id 
![GET](<ss nya/Screenshot 2025-11-03 133502.png>) disini output yang keluar adalah tampilan data user berdasarkan id yang kita minta dan di Headers tetap dikasi token yang sudah kita dapet tadi

6. untuk mencatat kehadiran user pada hari tersebut 
![presensi](<ss nya/attendance.png>)
nanti di body nya di tuliskan seperti ini :
{
    "user_id" : "2",
    "date": "2025-10-14", 
    "time": "08:10:33",
    "status": "hadir"
}
sama kayak yang udah ada attendanceList, nahh kita itu nyari nya menggunakan user id, jadii nanti itu untuk user_id bisa di sesuaikan 

7.  Mengambil riwayat presensi pengguna berdasarkan ID pengguna.
![History](<ss nya/history.png>) 
contohnya seperti ini, itukan di output nya muncul banyak karena aku nyari nya menggunaka id 10 dan di attendanceList ku id 10 itu ada banyak karena aku nge list nya sampe 100

8. Summary ini digunakan untuk melihat recap kehadiran bulanan user 
![summary](<ss nya/summary.png>)
nyari nya tetep menggunakan id untuk mempermudah recap nya

9. ![analisi](<ss nya/analisis2.png>) ![analishasil](<ss nya/analisis1.png>)
disini kita bisa nge cek persentase kehadiran siswa lebih spesifik menggunakan tanggal, contohnya seperti ini
{
    "start_date" : "2025-10-14",
    "end_date" : "2025-10-16",
    "group_by":"user"
}

dan kemudian akan keluar output hasil persentase siswa selama tanggal tersebut.

#kita bisa nyari di postman dengan end point berikut#
1. Login : http://localhost:8000/auth/login (menggunakan method POST)
2. Menambahakn data user : http://localhost:8000/user (menggunakan method POST)
3. Mengubah data yang sudah ada :http://localhost:8000/user/2 (menggunakan method PUT)
4. Menampilkan data berdasarkan id : http://localhost:8000/user/7 (menggunakan method GET)
5. Mencatat kehadiran : http://localhost:8000/attendance (menggunakan method POST)
6. Menaampilkan history berdasarkan id : http://localhost:8000/attendance/history/10 (menggunakan method GET)
7. Menampilkan summary : http://localhost:8000/attendance/summary/3 (menggunakan method GET)
8. Menampilkan persentase kehadiran siswa secara spesifik : http://localhost:8000/attendance/Analysis (menggunakan method POST)