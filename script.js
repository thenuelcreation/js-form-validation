function registerUser() {
  let fullName = prompt("Enter your username:");
  while (
    !fullName ||
    fullName
      .trim()
      .split(" ")
      .filter((w) => w.length >= 2).length !== 2
  ) {
    alert("Full Name must be at least two words.");
    fullName = prompt("Enter your username:");
  }

  let email = prompt("Enter your email:");
  while (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address.");
    email = prompt("Enter your email:");
  }

  let password = prompt(
    "Enter your password (minimum 8 characters, 1uppercase, 1 number, 1 special character):"
  );
  while (
    !password ||
    password.length < 8 ||
    password[0] !== password[0].toUpperCase() ||
    !/\d/.test(password) ||
    !/[!@#$%^&*]/.test(password)
  ) {
    alert(
      "Password must at least be 8 characters long, Include 1 uppercase letter, 1 number and 1 special character."
    );
    password = prompt("Enter your password:");
  }

  let confirmPassword = prompt("Confirm your password:");
  while (confirmPassword !== password) {
    alert("Password do not match. Try Again.");
    confirmPassword = prompt("Confirm your password:");
  }

  let age = prompt("Enter your age:");
  while (isNaN(age) || age < 18) {
    alert("You must be 18 years or older.");
    age = prompt("Enter your age:");
  }

  alert("Registration Successful!");
}

registerUser();
