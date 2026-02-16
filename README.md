---

# In-Memory Resource Protection Simulation

A tiny backend-like simulation demonstrating **resource authorization**, **ownership validation**, and **role-based access control (RBAC)** using pure Node.js.

This project does **not use Express or a server**.
It simulates backend access logic via terminal input.

# Project Overview

This program simulates how backend systems protect resources using:

* Ownership checks
* Role-based access
* In-memory data storage
* Authorization decision logic

It demonstrates how access to protected documents is controlled based on:

* Username
* Role (user / admin)
* Document ownership

---

# Documents (In-Memory Database)

```js
[
  { id: 1, owner: "userA", content: "A's secret" },
  { id: 2, owner: "userB", content: "B's secret" }
]
```

Each document contains:

* `id` → Unique identifier
* `owner` → Username of document owner
* `content` → Protected data

---

# Users (With Roles)

```js
[
  { username: "userA", role: "user" },
  { username: "userB", role: "user" },
  { username: "admin", role: "admin" }
]
```

Roles:

* `user` → Can access only their own documents
* `admin` → Can access all documents

---

# 🔐 Authorization Logic

The program:

1. Asks for username
2. Asks for document ID
3. Fetches document
4. Applies authorization rules

### Access Rules

| Role  | Condition                      | Result         |
| ----- | ------------------------------ | -------------- |
| admin | Always allowed                 | Access Granted |
| user  | If document.owner === username | Access Granted |
| user  | Otherwise                      | Access Denied  |

---



# Example Execution

### Case 1 — Owner Access

```
Enter your username: userA
Enter document ID to access: 1
Access Granted
Content: A's secret
```

---

### Case 2 — Unauthorized Access

```
Enter your username: userA
Enter document ID to access: 2
Access Denied
```

---

### Case 3 — Admin Access

```
Enter your username: admin
Enter document ID to access: 2
Access Granted (Admin)
Content: B's secret
```

---
