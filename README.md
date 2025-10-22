# User Management API

**Tugas:** Asynchronous 3 - Back-End Development Part 3  
---

## Deskripsi

User Management API adalah REST API yang menyediakan fitur lengkap untuk manajemen pengguna, termasuk:
- Autentikasi dengan JWT (Register & Login)
- CRUD operations untuk data user (Create, Read, Update, Delete)
- Upload foto profil ke Cloudinary
- Keamanan server dengan CORS dan Helmet
- Error handling yang komprehensif

---

## Dokumentasi Testing API

Berikut adalah hasil pengujian endpoint API:

### 1. Register User
![Register User](docs/register-user.png)

**Endpoint:** `POST /api/auth/register`

User berhasil melakukan register dengan username "Naura". Response mengembalikan status `201 Created` dengan data user yang telah terdaftar.

---

### 2. Login
![Login](docs/login.png)

**Endpoint:** `POST /api/auth/login`

User berhasil login dengan email dan password. Response mengembalikan status `200 OK` dengan JWT token yang akan digunakan untuk mengakses protected endpoints.

---

### 3. Get All Users
![Get All Users](docs/get-all-users.png)

**Endpoint:** `GET /api/users`

Menampilkan semua users yang terdaftar di database. Terlihat ada 3 users: Gandis, Kuma, dan Nasura. Response mengembalikan array of objects dengan data lengkap setiap user termasuk `avatar_url`, `created_at`, dan `updated_at`.

---

### 4. Get User by ID
![Get User by ID](docs/get-user-by-id.png)

**Endpoint:** `GET /api/users/6`

Menampilkan detail user spesifik berdasarkan ID. Response mengembalikan data user dengan ID 6 (Gandis) beserta semua informasinya.

---

### 5. Update User
![Update User](docs/update-user.png)

**Endpoint:** `PUT /api/users/1`

User berhasil melakukan update username dan email. Response mengembalikan status `200 OK` dengan data user yang telah diupdate. Fitur penting: user hanya bisa update profile sendiri, dan `avatar_url` tetap tersimpan setelah update.

---

### 6. Delete User
![Update User](docs/delete-user.png)

**Endpoint:** `PUT /api/users/6`

User berhasil melakukan Dihapus. Response mengembalikan status `200 OK` dengan data user yang telah diHapus. Fitur penting: user hanya bisa menghapus profile sendiri.

---

### 7. Upload Avatar
![Upload Avatar](docs/upload-avatar.png)

**Endpoint:** `POST /api/users/avatar`

User berhasil mengupload avatar ke Cloudinary. Response mengembalikan URL foto yang telah tersimpan di Cloudinary. URL ini kemudian disimpan ke database pada kolom `avatar_url`.

---

### 8. Verifikasi Database
![Database View](docs/database-view.png)

Tampilan data di database PostgreSQL menggunakan DBeaver menunjukkan:
- Semua user tersimpan dengan benar
- Password ter-hash dengan bcrypt (tidak plain text)
- Avatar URL dari Cloudinary tersimpan di kolom `avatar_url`

---

### 8. Error Handling
![Handling Error1](docs/handling-error1.png)
![Handling Error2](docs/handling-error2.png)
![Handling Error3](docs/handling-error3.png)

Eror di tampilkan dengan sesuai dengan beberapa jenis:
- User not found
- Email sudah ada
- Tidak bisa hapus akun orang lain

---

## Teknologi yang Digunakan

- **Node.js & Express.js** - Backend framework
- **PostgreSQL** - Database
- **JWT** - Autentikasi
- **Bcrypt** - Password hashing
- **Cloudinary** - Cloud storage untuk avatar
- **Multer** - File upload
- **CORS & Helmet** - Security

---

**© 2025 - Tugas Asynchronous 3**