// import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
// import {
//   getDatabase,
//   ref,
//   set,
//   onValue,
//   child,
//   push,
//   update,
//   runTransaction,
// } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

import { initializeApp } from 'firebase/app';
import {
  getDatabase,
  ref,
  set,
  onValue,
  child,
  push,
  update,
  runTransaction,
} from 'firebase/database';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase();

export {
  app,
  database,
  ref,
  set,
  onValue,
  child,
  push,
  update,
  runTransaction,
};

// // WRITE
// set(ref(database, 'test2/'), {
//   user: ['a', 'b'],
//   age: 12,
// });

// // READ
// const readTest = ref(database, 'test2/');
// onValue(readTest, (snapshot) => {
//   const data = snapshot.val();
//   console.log('data');
//   console.log(data);
// });

// // UPDATE
// const updateInfo = {
//   username: '최현우',
//   age: 20,
// };

// const newPostKey = push(child(ref(database), 'test')).key;
// console.log('newPostKey :: ' + newPostKey);

// const testKey = push(child(ref(database), 'users')).key;
// console.log('testKey :: ' + testKey);

// update(ref(database), {
//   test: updateInfo,
// }).then(() => {
//   const readTest = ref(database, 'test/');
//   onValue(readTest, (snapshot) => {
//     const data = snapshot.val();
//     console.log('data');
//     console.log(data);
//   });
// });
