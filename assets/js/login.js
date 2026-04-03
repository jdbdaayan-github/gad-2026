import { auth } from "./auth.js"; 
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const db = getFirestore(auth.app);
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = loginForm.querySelector('input[type="text"]').value;
    const password = document.getElementById('login-pass').value;

    try {
        // Hanapin ang email gamit ang username sa Firestore 'users' collection
        const q = query(collection(db, "users"), where("username", "==", username));
        const snap = await getDocs(q);

        if (snap.empty) { alert("User not found!"); return; }

        let email = "";
        snap.forEach(doc => email = doc.data().email);

        // Login na gamit ang nahanap na email
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "admin.html"; // O kung saan mo gusto
    } catch (err) {
        alert("Login failed: " + err.message);
    }
});