import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, query, onSnapshot, orderBy } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "community-problem-sharing.firebaseapp.com",
  projectId: "community-problem-sharing",
  storageBucket: "community-problem-sharing.appspot.com",
  messagingSenderId: "906531718465",
  appId: "1:906531718465:web:4fcf92babed5b540340dc0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const userData = JSON.parse(localStorage.getItem("communityUser"));
if (!userData) window.location.href = "signup.html";
document.getElementById("welcome").textContent = `Welcome, ${userData.name} 👋`;

window.addProblem = async function () {
  const category = document.getElementById("category").value;
  const text = document.getElementById("problem").value.trim();
  if (!text) return alert("Please describe the issue.");

  await addDoc(collection(db, "problems"), {
    user: userData.name,
    category,
    text,
    created: new Date()
  });

  document.getElementById("problem").value = "";
};

const q = query(collection(db, "problems"), orderBy("created", "desc"));
onSnapshot(q, (snapshot) => {
  const list = document.getElementById("problemsList");
  list.innerHTML = "";
  snapshot.forEach(doc => {
    const p = doc.data();
    const div = document.createElement("div");
    div.className = `problem-card ${p.category}`;
    div.innerHTML = `<b>${p.user}</b> reported a <b>${p.category}</b> issue:<br>${p.text}`;
    list.appendChild(div);
  });
});

window.logout = function () {
  localStorage.removeItem("communityUser");
  window.location.href = "signup.html";
};
