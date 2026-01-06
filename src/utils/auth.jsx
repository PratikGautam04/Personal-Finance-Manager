// src/utils/auth.jsx
// NOTE: This file contains NO JSX UI, only logic.
// Using .jsx is allowed and will work fine.

const USERS_KEY = "pf_users";
const CURRENT_USER_KEY = "pf_current_user";

// get all users
export function getUsers() {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// register user
export function registerUser(name, mobile, email, password) {
  const users = getUsers();

  const exists = users.find(
    (u) => u.email === email || u.mobile === mobile
  );

  if (exists) {
    return {
      success: false,
      message: "User already exists",
    };
  }

  const newUser = { name, mobile, email, password };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
}

// login user (email OR mobile)
export function loginUser(identity, password) {
  const users = getUsers();

  const user = users.find(
    (u) =>
      (u.email === identity || u.mobile === identity) &&
      u.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email/mobile or password",
    };
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return { success: true };
}

// logout user
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// get logged-in user
export function getCurrentUser() {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
}
