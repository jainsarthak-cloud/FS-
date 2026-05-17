export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePassword = (password) => password.length >= 6;

export const validateRegister = ({ name, email, password }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!validateEmail(email)) errors.email = "Invalid email address";
  if (!validatePassword(password)) errors.password = "Password must be at least 6 characters";
  return errors;
};

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!validateEmail(email)) errors.email = "Invalid email address";
  if (!password) errors.password = "Password is required";
  return errors;
};

export const validateJournal = ({ topicName, description, studyDuration, difficultyLevel }) => {
  const errors = {};
  if (!topicName || topicName.trim().length < 2) errors.topicName = "Topic name is required";
  if (!description || description.trim().length < 5) errors.description = "Description is required";
  if (!studyDuration || isNaN(studyDuration) || Number(studyDuration) <= 0) errors.studyDuration = "Valid study duration required";
  if (!difficultyLevel) errors.difficultyLevel = "Select a difficulty level";
  return errors;
};