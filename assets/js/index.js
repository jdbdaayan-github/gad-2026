// BURAHIN ang lahat ng Firebase Config dito! 
// Palitan ng isang line na ito:
import { auth } from "./auth.js"; 
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

const analytics = getAnalytics(auth.app);

console.log("✅ Index page is public and ready.");