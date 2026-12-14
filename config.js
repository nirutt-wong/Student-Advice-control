// config.js — ใช้ร่วมกันทั้ง form.html และ show.html
// (ใช้แบบตัวแปร global เพราะทั้งสองหน้าโหลด Firebase แบบ compat ผ่านแท็ก <script>)

const firebaseConfig = {
  apiKey: "AIzaSyD7XFbFOEJqyOse0yRQVR5qT6LDBs5pBDE",
  authDomain: "student-advice-control-ef7f4.firebaseapp.com",
  projectId: "student-advice-control-ef7f4",
  storageBucket: "student-advice-control-ef7f4.firebasestorage.app",
  messagingSenderId: "581239976815",
  appId: "1:581239976815:web:4a539150e83bedeed82e9a"
};

// ชื่อ collection ใน Firestore ที่เก็บข้อมูลการลงคุมแถว
const COLLECTION = "lineup_records";

// URL ของ Web app จาก Google Apps Script (ถ้า Deploy ใหม่แล้วได้ URL ใหม่ ให้เปลี่ยนตรงนี้)
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyKXXb50rJM8zQU_roBguMC6xPoq12fIuyBWnxk8O44HxYi-7PD5IT3EwzekE8gCrBW_A/exec";
