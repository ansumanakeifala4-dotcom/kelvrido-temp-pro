import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
const statusEl=document.querySelector('#status');
if(!window.FIREBASE_CONFIG || window.FIREBASE_CONFIG.apiKey==='YOUR_API_KEY') { statusEl.textContent='Setup required: create public/firebase-config.js from firebase-config.example.js and add your Firebase web app settings.'; }
else {
 const app=initializeApp(window.FIREBASE_CONFIG), auth=getAuth(app), db=getFirestore(app);
 const email=()=>document.querySelector('#email').value.trim(), password=()=>document.querySelector('#password').value;
 document.querySelector('#register').onclick=async()=>{try{await createUserWithEmailAndPassword(auth,email(),password());}catch(e){statusEl.textContent=e.message}};
 document.querySelector('#login').onclick=async()=>{try{await signInWithEmailAndPassword(auth,email(),password())}catch(e){statusEl.textContent=e.message}};
 document.querySelector('#logout').onclick=()=>signOut(auth);
 onAuthStateChanged(auth,u=>statusEl.textContent=u?`Signed in as ${u.email}`:'Please sign in or create an account.');
 document.querySelector('#submitPayment').onclick=async()=>{const u=auth.currentUser,ref=document.querySelector('#paymentRef').value.trim();if(!u){statusEl.textContent='Please log in first.';return}if(!ref){statusEl.textContent='Enter your transaction reference.';return}try{await addDoc(collection(db,'payments'),{userId:u.uid,plan:document.querySelector('#plan').value,transactionReference:ref,status:'pending',createdAt:serverTimestamp()});statusEl.textContent='Reference submitted. An administrator must verify the payment.'}catch(e){statusEl.textContent=e.message}};
}
