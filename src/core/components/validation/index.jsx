// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phoneNumber) => {
  const phoneNumberRegex = /^\d{10}$/; 
  return phoneNumberRegex.test(phoneNumber);
};


export const validateUsername = (username) => {
  return validateEmail(username) || validatePhoneNumber(username);
};


export const validatePassword = (password) => {
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
  return passwordRegex.test(password);
};

// Form validation for login
export const validateFormLogin = (username, password) => {
  let usernameError = '';
  let passwordError = '';
  let isValid = true;

  if (username.trim() === '') {
    usernameError = 'Username or phone number is required';
    isValid = false;
  } else if (!validateUsername(username)) {
    usernameError = 'Username must be a valid email address or phone number';
    isValid = false;
  }

  if (password.trim() === '') {
    passwordError = 'Password is required';
    isValid = false;
  } else if (!validatePassword(password)) {
    passwordError =
      'Password must be at least 8 characters long, include capital letters, numbers, and special characters';
    isValid = false;
  }

  return { isValid, usernameError, passwordError };
};

//Form validation for Customer
export const validateForm = (custname, email) => {
  let nameError = '';
  let emailError = '';
  let isValid = true;

  if (custname.trim() === '') {
    nameError = 'Name is required';
    isValid = false;
  }

  if (email.trim() === '') {
    emailError = 'Email is required';
    isValid = false;
  } else if (!validateEmail(email)) {
    emailError = 'Email is not valid';
    isValid = false;
  }

  return { isValid, nameError, emailError };
};

//Form validation for Vendor
export const validateFormVendor = (vendname, vendmail, equipmentNumber) => {
  let nameError = '';
  let emailError = '';
  let equipmentError = '';
  let isValid = true;

  
  if (vendname.trim() === '') {
    nameError = 'Name is required';
    isValid = false;
  }

  
  if (vendmail.trim() === '') {
    emailError = 'Email is required';
    isValid = false;
  } else if (!validateEmail(vendmail)) {  
    emailError = 'Email is not valid';
    isValid = false;
  }

  
  if (equipmentNumber === '' || isNaN(equipmentNumber)) {
    equipmentError = 'Equipment number is required and must be a valid number';
    isValid = false;
  }

  return { isValid, nameError, emailError, equipmentError };
};
