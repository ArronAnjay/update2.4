// Data Jadwal Pelajaran
// Minggu ganjil (1, 3, 5, ...) = Teori
// Minggu genap (2, 4, 6, ...) = Praktek

// Tanggal awal semester (untuk menghitung minggu ke berapa)
// Ubah tanggal ini sesuai dengan awal semester/periode jadwal
export const SEMESTER_START_DATE = new Date("2025-01-06") // Contoh: 6 Januari 2025

// Fungsi untuk menghitung minggu ke berapa sejak awal semester
export const getWeekNumber = () => {
  const now = new Date()
  const diffTime = now - SEMESTER_START_DATE
  const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7))
  return diffWeeks + 1 // Minggu pertama = 1
}

// Fungsi untuk menentukan tipe minggu (teori/praktek)
export const getWeekType = () => {
  const weekNumber = getWeekNumber()
  return weekNumber % 2 === 1 ? "teori" : "praktek"
}

// Jadwal Piket (sama untuk semua minggu)
export const piketSchedule = {
  monday: ["Naila", "Nova", "Nabigh", "Riski", "Alifian", "Wirasena", "Faida"],
  tuesday: ["Izzudin", "Syahkilla", "GIO", "Sabila", "Syakur", "Resa", "Abid"],
  wednesday: ["Helga", "Yolan", "Divana", "Isna", "Naufal", "Cristian","Andin"],
  thursday: ["Kaila", "Pino", "Adib", "Aceng", "Adit", "Fadhil", "Fatiha"],
  friday: ["Haddad", "Sofyan", "Pranawira", "Jaya", "Irsyad", "Rafiq"],
}

// Jadwal Pelajaran
export const scheduleData = {
  // ===== MINGGU TEORI =====
  teori: {
    monday: [
      { subject: "Upacara", time: "07:15-07:55", highlight: true },
      { subject: "IPAS", time: "07:55-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "MTK", time: "10:10-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "SENBUD", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "PENJAS", time: "14:40-16:00", highlight: true },
    ],
    tuesday: [
      { subject: "IPAS", time: "07:15-09:15", highlight: true },
      { subject: "PENJAS", time: "09:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "PENJAS", time: "10:10-10:50", highlight: true },
      { subject: "SENBUD", time: "10:50-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "PP", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "SEJARAH", time: "14:40-16:00", highlight: true },
    ],
    wednesday: [
      { subject: "SEJARAH", time: "07:15-08:35", highlight: true },
      { subject: "KODING", time: "08:35-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "PP", time: "10:10-11:30", highlight: true },
      { subject: "MTK", time: "11:30-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "MTK", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "AGAMA", time: "14:40-16:00", highlight: true },
    ],
    thursday: [
      { subject: "AGAMA", time: "07:15-09:15", highlight: true },
      { subject: "PENJAS", time: "09:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "PENJAS", time: "10:10-10:50", highlight: true },
      { subject: "BIG", time: "10:50-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "BIN", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "BIN", time: "14:40-16:00", highlight: true },
    ],
    friday: [
      { subject: "BIG", time: "07:15-09:15", highlight: true },
      { subject: "AGAMA", time: "09:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "MTK", time: "10:10-11:30", highlight: true },
    ],
  },

  // ===== MINGGU PRAKTEK =====
  
  praktek: {
    monday: [
      { subject: "Upacara", time: "07:15-07:55", highlight: true },
      { subject: "BIN", time: "07:55-09:15", highlight: true },
      { subject: "INFOR", time: "09:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "INFOR", time: "10:10-10:50", highlight: true },
      { subject: "DPK4", time: "10:50-11:30", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "DPK4", time: "13:05-13:45", highlight: true },
      { subject: "DPK1", time: "13:45-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "DPK1", time: "14:40-16:00", highlight: true },
    ],
    tuesday: [
      { subject: "INFOR", time: "07:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "Praktek DPK2", time: "10:10-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "Praktek DPK2", time: "13:05-13:45", highlight: true },
      { subject: "Praktek DPK1", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "Praktek DPK1", time: "14:40-16:00", highlight: true },
    ],
    wednesday: [
      { subject: "INFOR", time: "07:15-08:35", highlight: true },
      { subject: "DPK4", time: "08:35-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "Koding", time: "10:10-11:30", highlight: true },
      { subject: "IPAS", time: "11:30-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "IPAS", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "BIN", time: "14:40-16:00", highlight: true },
    ],
    thursday: [
      { subject: "IPAS", time: "07:15-09:15", highlight: true },
      { subject: "DPK3", time: "09:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "DPK3", time: "10:10-12:10", highlight: true },
      { subject: "Istirahat", time: "12:10-13:05", highlight: true },
      { subject: "DPK3", time: "13:05-14:25", highlight: true },
      { subject: "Istirahat", time: "14:25-14:40", highlight: true },
      { subject: "BIG", time: "14:40-16:00", highlight: true },
    ],
    friday: [
      { subject: "DPK 4", time: "07:15-09:55", highlight: true },
      { subject: "Istirahat", time: "09:55-10:10", highlight: true },
      { subject: "BIG", time: "10:10-11:30", highlight: true },
    ],
  },
}

// Helper untuk mendapatkan key hari dalam bahasa Inggris
export const getDayKey = (dayIndex) => {
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
  return days[dayIndex]
}

// Helper untuk mendapatkan nama hari dalam bahasa Indonesia
export const getDayName = (dayIndex) => {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]
  return days[dayIndex]
}
