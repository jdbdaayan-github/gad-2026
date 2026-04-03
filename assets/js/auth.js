import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBr_QO0TLV1Z9piI7CsqSXb8LwFSAHN32U",
  authDomain: "gad-2026.firebaseapp.com",
  projectId: "gad-2026",
  storageBucket: "gad-2026.firebasestorage.app",
  messagingSenderId: "329417780049",
  appId: "1:329417780049:web:571a77cc6261d070a88170"
};

// initializeApp check (para iwas Duplicate Error)
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// SECURITY GUARD: Bantay sa Admin Page
onAuthStateChanged(auth, (user) => {
    const path = window.location.pathname;
    const isAdminPage = path.includes("admin.html");

    if (isAdminPage && !user) {
        // Kapag nasa admin.html pero hindi naka-login, balik sa login.html
        window.location.href = "login.html";
    } else if (document.body) {
        // Pakita ang page kapag safe na
        document.body.style.opacity = "1";
    }
});