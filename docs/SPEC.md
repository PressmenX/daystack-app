# Daystack: Spesifikasi

<table>
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<tbody>
<tr><td><strong>Versi Document</strong></td><td>0.23 (<em>draf</em>)</td></tr>
<tr><td><strong>Versi App</strong></td><td>1.3.7</td></tr>
<tr><td><strong>Updated</strong></td><td>7 Desember 2026</td></tr>
<tr><td><strong>Platform</strong></td><td>Web responsif dengan pendekatan mobile-first</td></tr>
<tr><td><strong>Bahasa Antarmuka</strong></td><td>Indonesia</td></tr>
<tr><td><strong>Frontend</strong></td><td>Vite, React, TypeScript, Tailwind CSS, daisyUI, React Hook Form, React Router, dnd-kit, Lucide React, Supabase JS (<code>@supabase/supabase-js</code>), vite-plugin-pwa</td></tr>
<tr><td><strong>Backend</strong></td><td>Supabase</td></tr>
<tr><td><strong>App Server</strong></td><td>Express</td></tr>
<tr><td><strong>Deployment</strong></td><td>Vercel</td></tr>
</tbody>
</table>

---

<br>
<br>


## Daftar Isi

- [1. Overview](#1-overview)
  - [1.1 Deskripsi](#11-deskripsi)
  - [1.2 Peran Pengguna](#12-peran-pengguna-user-role)
  - [1.3 Daftar Halaman](#13-daftar-halaman-pages)
- [2. Glossary](#2-glossary)
- [3. Features](#3-features)
  - [MVP](#mvp-minimum-viable-product)
  - [Post-MVP](#post-mvp)
  - [Backlog](#backlog)
- [4. Feature Details](#4-feature-details)
  - [F-01 Login dan Register Akun](#f-01)
  - [F-02 Global Routines](#f-02)
  - [F-03 Tampilan Timeline](#f-03)
  - [F-04 Card Progress](#f-04)
  - [F-05 Tambah, Ubah, dan Hapus Activity](#f-05)
  - [F-06 Pengaturan Urutan Activity](#f-06)
  - [F-07 Custom Routines](#f-07)
  - [F-08 Pilihan Jenis Activity saat Menambah](#f-08)
  - [F-12 Pengelolaan Banyak Activity Sekaligus](#f-12)
  - [F-13 Penambahan Beberapa Activity Sekaligus](#f-13)
- [5. Data](#5-data)
  - [Tabel `routines`](#tabel-routines)
  - [Tabel `activities`](#tabel-activities)
  - [RPC](#rpc)
  - [Access Policy](#access-policy)

---

<br>
<br>

## 1. Overview

### 1.1 Deskripsi 
**Daystack** adalah aplikasi web untuk menyusun rutinitas harian dalam bentuk urutan aktivitas, yang terinspirasi dari konsep *habit stacking* (menumpuk kebiasaan baru pada kebiasaan yang sudah ada). Pengguna dapat menyusun rangkaian aktivitas secara berurutan dan memantaunya dalam tampilan lini masa (*timeline*). Pada mode daftar periksa (*checklist*), pengguna juga dapat menandai setiap aktivitas yang telah selesai dikerjakan.

### 1.2 Peran Pengguna (*User Role*)
* **Pengguna Terdaftar (*Registered User*):** Satu-satunya peran dalam sistem yang memiliki akses penuh untuk membuat, mengatur, dan melacak rutinitas harian pribadi.

### 1.3 Daftar Halaman (*Pages*)
|  Halaman | Akses | Deskripsi & Komponen Utama |
| :--- | :--- | :--- |
| **Login & Register** | Public | Halaman autentikasi untuk masuk (*login*) ke akun yang sudah ada atau mendaftarkan akun baru (*register*). |
| **Dasbor** | Authenticated  | Halaman utama yang memuat:<br>• **Card Progress:** Ringkasan capaian rutinitas harian.<br>• **Timeline Global Routines:** Tampilan lini masa urutan aktivitas.<br>• **Tombol Add Activity:** Akses cepat untuk menambah aktivitas baru.<br>• **Indikator Tanggal:** Penanda tanggal hari ini.<br>• **Menu Akun:** Opsi profil dan tombol keluar (*logout*). |

---

<br>
<br>

## 2. Glossary

Daftar istilah khusus yang digunakan di seluruh dokumen ini untuk menyamakan pemahaman antara tim produk, desain, dan pengembangan.

| Kategori | Istilah | Definisi |
| :--- | :--- | :--- |
| **Struktur Rutinitas** | **Routines** | Kelompok *Activity* yang tersusun secara berurutan (berfungsi layaknya sebuah folder). |
| | **Global Routines** | *Routines* bawaan sistem yang tampil langsung di Dasbor dan selalu berada pada *Mode checklist*. |
| | **Custom Routines** | *Routines* yang dibuat sendiri oleh pengguna (contoh: *Morning Routines*, *Night Routines*, *Weekend Routines*). |
| **Mode Tampilan** | **Mode checklist** | Mode tampilan *Routines* yang memungkinkan pengguna mencentang setiap *Activity* yang telah selesai. |
| | **Mode non-checklist** | Mode tampilan bawaan untuk *Custom Routines* yang menyajikan *Activity* dalam bentuk lini masa (*timeline*) tanpa kotak centang. |
| **Komponen Aktivitas** | **Activity** | Blok satuan aktivitas yang berada di dalam sebuah *Routines*. |
| | **Default Activity** | Jenis *Activity* dasar yang hanya mewajibkan isian **Nama**. |
| | **Time Activity** | Jenis *Activity* terjadwal yang mewajibkan isian **Jam mulai** (selain Nama). |

<br>

---

<br>
<br>

## 3. Features

### MVP (*Minimum Viable Product*)

| ID | Nama Fitur |
| :--- | :--- |
| [**F-01**](#f-01) | Login dan register akun |
| [**F-02**](#f-02) | Global Routines |
| [**F-03**](#f-03) | Tampilan timeline |
| [**F-04**](#f-04) | Card Progress |
| [**F-05**](#f-05) | Tambah, ubah, dan hapus Activity |
| [**F-06**](#f-06) | Pengaturan urutan Activity |
| [**F-12**](#f-12) | Pengelolaan banyak Activity sekaligus |
| [**F-13**](#f-13) | Penambahan beberapa Activity sekaligus |

### Post-MVP

| ID | Nama Fitur |
| :--- | :--- |
| [**F-07**](#f-07) | Custom Routines |
| [**F-08**](#f-08) | Pilihan jenis Activity saat menambah |

### Backlog

| ID | Nama Fitur |
| :--- | :--- |
| **F-09** | Decision Block |
| **F-10** | Condition Block |
| **F-11** | Push notifikasi dan reminder |

<br>

---

<br>
<br>

## 4. Feature Details

<a id="f-01"></a>
### F-01 Login dan Register Akun

**Spesifikasi Fungsional:**
* Pengguna dapat melakukan pendaftaran (*register*) dan masuk (*login*) menggunakan email dan kata sandi melalui **Supabase Auth**.
* Jika Supabase tidak mengembalikan sesi (*session*) saat registrasi:
  * Sistem tidak menganggap pengguna telah login.
  * Sistem menampilkan instruksi untuk mengonfirmasi email.
  * Sistem mengarahkan pengguna kembali ke halaman **Login**.
* Akses ke halaman **Dasbor** hanya diizinkan setelah pengguna terautentikasi (*login*).
* Pengguna yang belum terautentikasi wajib diarahkan otomatis (*redirect*) ke halaman **Login**.

**Aturan Validasi:**
* **Nama panggilan (registrasi):** Opsional, maksimal 60 karakter.
* **Kata sandi:** Wajib diisi, minimal 6 karakter.

<br>

---

<a id="f-02"></a>
### F-02 Global Routines

**Spesifikasi Fungsional:**
* Sistem menyediakan tepat satu **Global Routines** untuk setiap pengguna.
* *Global Routines* dibuat secara otomatis ketika sesi pengguna tersedia setelah proses *register* atau *login*.
* Saat pertama kali dibuat, daftar *Activity* di dalam *Global Routines* berada dalam keadaan kosong.
* *Global Routines* wajib berjalan dalam **Mode checklist** dan ditampilkan di halaman **Dasbor** dalam bentuk lini masa (*timeline*).

<br>

---

<a id="f-03"></a>
### F-03 Tampilan Timeline

**Spesifikasi Fungsional:**
* Daftar *Activity* di dalam sebuah *Routines* ditampilkan secara vertikal berurutan ke bawah sebagai *timeline*.
* Jika suatu *Activity* memiliki **Jam mulai**, informasi waktu tersebut ditampilkan pada blok aktivitasnya.
* **Perilaku Mode Tampilan:**
  * **Mode checklist:** Pengguna dapat mencentang atau membatalkan centang pada setiap *Activity*.
  * **Mode non-checklist:** Kontrol centang tidak ditampilkan.
* **Aturan Status Selesai:**
  * Status selesai hanya berubah melalui interaksi langsung pengguna (mencentang atau membatalkan centang).
  * Sistem tidak boleh mereset status selesai secara otomatis (termasuk saat pergantian hari).
  * Nilai **Jam mulai** tidak memengaruhi status selesai suatu *Activity*.

<br>

---

<a id="f-04"></a>
### F-04 Card Progress

**Spesifikasi Fungsional:**
* Menampilkan perbandingan jumlah *Activity* yang selesai terhadap total *Activity* pada *Global Routines* dalam format angka dan persentase.
* Nilai pada *Card Progress* diperbarui secara langsung (*real-time*) setiap kali status selesai suatu *Activity* berubah.

**Contoh Tampilan:**
> Jika *Global Routines* memiliki 4 *Activity* dan 1 di antaranya telah selesai, *Card Progress* menampilkan **"1 dari 4"** dan **"25%"**.

<br>

---

<a id="f-05"></a>
### F-05 Tambah, Ubah, dan Hapus Activity

**Spesifikasi Fungsional:**
* Pengguna dapat menambah, mengubah (*edit*), dan menghapus *Activity*.
* **Formulir Tambah (*Add*):**
  * Memuat bidang **Nama** dan **Jam mulai**.
  * Nilai `isCompleted` diinisialisasi sebagai `false` saat *Activity* dibuat.
  * Perubahan status selesai dilakukan melalui kontrol *checklist* atau aksi terpisah pada formulir ubah (*edit*) *Activity*.
* **Penghapusan:** Setiap aksi hapus *Activity* wajib memunculkan dialog konfirmasi sebelum data dihapus.

**Struktur & Validasi Data (*Field*):**

| Nama Field | Tipe / Sifat | Aturan & Keterangan |
| :--- | :--- | :--- |
| **Nama** | Wajib (*Default Activity*) | Maksimal 120 karakter. Formulir wajib menolak pengiriman jika kosong. |
| **Jam mulai** | Opsional | Hanya berfungsi sebagai penanda tampilan; dapat dikosongkan. |
| **`isCompleted`** | Opsional | Status penyelesaian aktivitas; hanya berlaku pada *Mode checklist*. |

<br>

---

<a id="f-06"></a>
### F-06 Pengaturan Urutan Activity

**Spesifikasi Fungsional:**
* Pengguna dapat mengubah urutan *Activity* menggunakan interaksi seret-lepas (*drag-and-drop*).
* Fitur *drag-and-drop* wajib mendukung perangkat layar sentuh (*touch screen* / *mobile*).
* Perubahan urutan disimpan ke basis data sehingga susunan tetap bertahan setelah halaman dimuat ulang (*reload*).

**Contoh Skenario:**
> Urutan awal adalah **A, B, C**. Pengguna menyeret **C** ke posisi pertama, sehingga urutan berubah dan tersimpan menjadi **C, A, B**.

<br>

---

<a id="f-07"></a>
### F-07 Custom Routines

**Ketergantungan (*Dependencies*):** [F-02](#f-02), [F-03](#f-03), [F-05](#f-05)

**Spesifikasi Fungsional:**
* Pengguna dapat membuat *Custom Routines* baru.
* *Custom Routines* beroperasi sesuai dengan mode yang dipilih saat pembuatan (*Mode checklist* atau *Mode non-checklist*).

**Struktur & Validasi Data (*Field*):**

| Nama Field | Sifat | Keterangan |
| :--- | :--- | :--- |
| **Nama** | Wajib diisi | Nama pengenal rutinitas buatan pengguna. |
| **Waktu terjadi** | Opsional | Keterangan waktu pelaksanaan rutinitas. |
| **Jenis** | Wajib dipilih | Pilihan mode tampilan: **checklist** atau **non-checklist**. |

<br>

---

<a id="f-08"></a>
### F-08 Pilihan Jenis Activity saat Menambah

**Ketergantungan (*Dependencies*):** [F-05](#f-05)

**Spesifikasi Fungsional:**
* Tombol **Add** menampilkan pilihan jenis *Activity* yang akan dibuat: **Default Activity** atau **Time Activity**.

**Aturan Validasi:**
* Pada **Time Activity**, bidang **Jam mulai** bersifat wajib diisi dan harus divalidasi oleh formulir sebelum dikirim.

<br>

---

<a id="f-12"></a>
### F-12 Pengelolaan Banyak Activity Sekaligus

**Spesifikasi Fungsional:**
* Pengguna dapat memilih lebih dari satu *Activity* secara bersamaan saat berada dalam mode edit (*multi-select*).
* Pengguna dapat menandai selesai seluruh *Activity* yang terpilih dalam satu aksi massal.
* Pengguna dapat menghapus seluruh *Activity* yang terpilih dalam satu aksi massal.
* Ketika seluruh *Activity* dalam rutinitas telah berstatus selesai, pengguna dapat menghapus semuanya sekaligus menggunakan tombol **Clear All**.

<br>

---

<a id="f-13"></a>
### F-13 Penambahan Beberapa Activity Sekaligus

**Spesifikasi Fungsional:**
* Pengguna dapat menambahkan beberapa *Activity* (maksimal hingga **10 Activity**) sekaligus dalam satu formulir pengiriman.

<br>

---

<br>
<br>

## 5. Data

### Tabel `routines`

| Kolom | Tipe Supabase | Nullability | Default | Keterangan |
| --- | --- | --- | --- | --- |
| id | uuid | NOT NULL | `gen_random_uuid()` | Primary key. |
| user_id | uuid | NOT NULL | — | Relasi ke `auth.users`. |
| name | text | NOT NULL | — | Wajib diisi. |
| kind | text | NOT NULL | — | Saat ini hanya `global`. |
| mode | text | NOT NULL | — | Saat ini hanya `checklist`. |
| start_time | time without time zone | NULLABLE | `NULL` | Opsional. |
| created_at | timestamptz | NOT NULL | `now()` | Waktu baris dibuat. |

#### Rule

- Indeks unik parsial pada `(user_id)` memastikan setiap pengguna hanya memiliki satu Routines dengan `kind = 'global'`.

### Tabel `activities`

| Kolom | Tipe Supabase | Nullability | Default | Keterangan |
| --- | --- | --- | --- | --- |
| id | uuid | NOT NULL | `gen_random_uuid()` | Primary key. |
| routine_id | uuid | NOT NULL | — | Relasi ke `routines`. |
| user_id | uuid | NOT NULL | — | Relasi ke `auth.users`, untuk kebijakan RLS. |
| name | text | NOT NULL | — | Wajib diisi. |
| start_time | time without time zone | NULLABLE | `NULL` | Opsional. Wajib diisi pada Time Activity. |
| is_completed | boolean | NOT NULL | `false` | Hanya bermakna pada mode checklist. Diubah secara manual oleh pengguna. |
| position | integer | NOT NULL | `0` | Urutan dalam Routines. Diperbarui melalui drag-and-drop. |
| created_at | timestamptz | NOT NULL | `now()` | Waktu baris dibuat. |

### RPC

- `reorder_activities(uuid[])` memperbarui urutan Activity dalam satu transaksi.
- Fungsi menggunakan `SECURITY INVOKER`, hanya memperbarui baris dengan `user_id = auth.uid()`, dan membatalkan seluruh operasi jika jumlah baris yang diperbarui tidak sama dengan jumlah ID yang dikirim.

### Access Policy

- Tabel `activities` memiliki RLS aktif.
- Tabel `routines` memiliki policy pengelolaan yang terdaftar pada hasil Supabase.
- Policy `Pengguna hanya bisa mengelola routines miliknya` berlaku untuk operasi `ALL` pada tabel `routines`, dengan `auth.uid() = user_id` sebagai pembatas baca dan pengecekan baris baru/ubah.
- Policy `Pengguna hanya bisa mengelola activities miliknya` berlaku untuk operasi `ALL` pada tabel `activities`, dengan `auth.uid() = user_id` sebagai pembatas baca dan pengecekan baris baru/ubah.