const emailPattern = /^[A-Za-z][A-Za-z0-9]*@[A-Za-z][A-Za-z0-9]*(?:\.[A-Za-z]{2,})+$/;
const namePattern = /^[A-Za-z ]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
const mobilePattern = /^[6-9]\d{9}$/;
 
export function validateLogin(form) {
  const errors = {};
 
  if (!form.userEmail.trim()) {
    errors.userEmail = 'Email is required.';
  } else if (!emailPattern.test(form.userEmail.trim())) {
    errors.userEmail = 'Enter a valid email address.';
  }
 
  if (!form.password) {
    errors.password = 'Password is required.';
  }
 
  return errors;
}
 
export function validateRegistration(form) {
  const errors = {};
  const name = form.userName.trim();
 
  if (!name) {
    errors.userName = 'Name is required.';
  } else if (name.length < 6) {
    errors.userName = 'Name must be at least 6 characters.';
  } else if (!namePattern.test(name)) {
    errors.userName = 'Name can contain letters and spaces only.';
  }
 
  if (!form.userEmail.trim()) {
    errors.userEmail = 'Email is required.';
  } else if (!emailPattern.test(form.userEmail.trim())) {
    errors.userEmail = 'Enter a valid email address.';
  }
 
  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (!passwordPattern.test(form.password)) {
    errors.password =
      'Use 8+ characters with uppercase, lowercase, number, and special character.';
  }
 
  if (!form.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required.';
  } else if (!mobilePattern.test(form.mobileNumber.trim())) {
    errors.mobileNumber = 'Enter 10 digits starting with 6, 7, 8, or 9.';
  }
 
  return errors;
}
 
export function validateQuantity(value, availableQuantity) {
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    return 'Quantity must be a positive whole number.';
  }
  if (Number.isFinite(Number(availableQuantity)) && quantity > Number(availableQuantity)) {
    return `Only ${availableQuantity} available.`;
  }
  return '';
}