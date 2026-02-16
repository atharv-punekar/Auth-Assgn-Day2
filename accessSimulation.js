// accessSimulation.js

const readline = require("readline");

// ----------------------------
// In-memory documents
// ----------------------------
const documents = [
  { id: 1, owner: "userA", content: "A's secret" },
  { id: 2, owner: "userB", content: "B's secret" },
];

// ----------------------------
// In-memory users with roles
// ----------------------------
const users = [
  { username: "userA", role: "user" },
  { username: "userB", role: "user" },
  { username: "admin", role: "admin" },
];

// ----------------------------
// Setup input interface
// ----------------------------
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ----------------------------
// Ask for username
// ----------------------------
rl.question("Enter your username: ", (username) => {

  const user = users.find(u => u.username === username);

  if (!user) {
    console.log("User not found");
    rl.close();
    return;
  }

  // Ask for document ID
  rl.question("Enter document ID to access: ", (docIdInput) => {

    const docId = parseInt(docIdInput);
    const document = documents.find(doc => doc.id === docId);

    if (!document) {
      console.log("Document not found");
      rl.close();
      return;
    }

    // ----------------------------
    // Authorization Logic
    // ----------------------------

    // Admin can access everything
    if (user.role === "admin") {
      console.log("Access Granted (Admin)");
      console.log("Content:", document.content);
    }

    // Normal user must be owner
    else if (document.owner === user.username) {
      console.log("Access Granted");
      console.log("Content:", document.content);
    }

    else {
      console.log("Access Denied");
    }

    rl.close();
  });
});
