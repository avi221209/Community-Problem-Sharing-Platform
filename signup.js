import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "community-problem-sharing.firebaseapp.com",
  projectId: "community-problem-sharing",
  storageBucket: "community-problem-sharing.appspot.com",
  messagingSenderId: "906531718465",
  appId: "1:906531718465:web:4fcf92babed5b540340dc0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.signup = async function () {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) return alert("All fields required.");

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    localStorage.setItem("communityUser", JSON.stringify({ name, email }));
    window.location.href = "home.html";
  } catch (err) {
    alert(err.message);
  }
};

window.login = async function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);
    const name = email.split("@")[0];
    localStorage.setItem("communityUser", JSON.stringify({ name, email }));
    window.location.href = "home.html";
  } catch (err) {
    alert(err.message);
  }
};
