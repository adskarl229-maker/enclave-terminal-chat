// 1. Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
// 2. Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// 3. DOM Elements
const commandInput = document.getElementById('command');
const output = document.getElementById('output');

// 4. Prompt for username
let username = prompt("Enter your Enclave username:");
if (!username) username = "Guest";

// 5. Send message on Enter
commandInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const msg = commandInput.value.trim();
    if (msg) {
      db.ref('messages').push({
        user: username,
        text: msg,
        timestamp: Date.now()
      });
      commandInput.value = '';
    }
  }
});

// 6. Listen for new messages in real-time
db.ref('messages').on('child_added', snapshot => {
  const data = snapshot.val();
  const time = new Date(data.timestamp).toLocaleTimeString();
  output.innerHTML += `[${time}] ${data.user}: ${data.text}\n`;
  output.scrollTop = output.scrollHeight; // Scroll down automatically
});






const commandInput = document.getElementById('command');
const output = document.getElementById('output');

commandInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const command = commandInput.value.trim();
    if (command) {
      processCommand(command);
      commandInput.value = '';
    }
  }
});

function processCommand(cmd) {
  let response = '';
  
  switch(cmd.toUpperCase()) {
    case 'HELP':
      response = 'Available commands: HELP, CLEAR, STATUS';
      break;
    case 'CLEAR':
      output.innerHTML = '';
      return;
    case 'STATUS':
      response = 'Terminal online. Communication active.';
      break;
    default:
      response = `> ${cmd}`;
  }
  
  output.innerHTML += response + '\n';
  output.scrollTop = output.scrollHeight; // Scroll to bottom
}


const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
