import { DEFAULT_GLOBAL_ROUTINE_NAME } from "./appConstants";

export const UI_MESSAGES = {
  AUTH: {
    EMAIL_LABEL: "Email",
    EMAIL_PLACEHOLDER: "nama@email.com",
    PASSWORD_LABEL: "Kata Sandi",
    PASSWORD_PLACEHOLDER: "Minimal 6 karakter",
    SHOW_PASSWORD: "Lihat kata sandi",
    HIDE_PASSWORD: "Sembunyikan kata sandi",
    EMAIL_REQUIRED: "Email wajib diisi.",
    EMAIL_INVALID: "Format email tidak valid.",
    PASSWORD_REQUIRED: "Kata sandi wajib diisi.",
    PASSWORD_MIN: "Kata sandi minimal 6 karakter.",
    INVALID_CREDENTIALS:
      "Email atau kata sandi tidak valid. Periksa kembali dan coba lagi.",
    EMAIL_ALREADY_REGISTERED:
      "Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.",
    AUTH_FAILED: "Gagal memproses autentikasi. Silakan coba lagi.",
  },
  DASHBOARD: {
    ROUTINE_SECTION_TITLE: DEFAULT_GLOBAL_ROUTINE_NAME,
    DRAG_ACTIVITY_LABEL: "Geser urutan",
  },
  ACTIVITY: {
    ADD_ACTION: "Tambah Aktivitas",
    CANCEL: "Batal",
    DELETING: "Menghapus...",
    NAME_LABEL: "Nama Aktivitas",
    NAME_PLACEHOLDER: "Contoh: Minum air putih",
    START_TIME_LABEL: "Jam Mulai (Opsional)",
    DELETE_ACTION: "Hapus Aktivitas",
    MARK_DONE_ACTION: "Tandai selesai",
    MARK_UNDONE_ACTION: "Batalkan selesai",
    MUTATION_ERROR: "Terjadi kesalahan saat menyimpan perubahan.",
  },
} as const;
