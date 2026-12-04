import teachers from '../data/teachers.json';

const storageKey = 'oxinity.demo-account';
const demoStudent = {
  email: 'student@example.test',
  name: 'Sam Taylor',
  password: 'student-demo',
  role: 'student',
};

export function authenticateDemoAccount(email, password) {
  const normalizedEmail = email.trim().toLocaleLowerCase();
  const teacher = teachers.find((item) => item.email.toLocaleLowerCase() === normalizedEmail);

  if (teacher && password === 'teacher-demo') {
    return {
      email: teacher.email,
      name: teacher.name,
      role: 'teacher',
      teacherId: teacher.id,
    };
  }

  if (normalizedEmail === demoStudent.email && password === demoStudent.password) {
    return {
      email: demoStudent.email,
      name: demoStudent.name,
      role: 'student',
    };
  }

  return null;
}

export function getStoredDemoAccount() {
  const savedAccount = window.localStorage.getItem(storageKey);
  if (!savedAccount) return null;

  let account;
  try {
    account = JSON.parse(savedAccount);
  } catch {
    window.localStorage.removeItem(storageKey);
    return null;
  }

  if (account?.role === 'teacher') {
    const teacher = teachers.find((item) => item.id === account.teacherId);
    if (teacher) {
      return {
        email: teacher.email,
        name: teacher.name,
        role: 'teacher',
        teacherId: teacher.id,
      };
    }
  }

  if (account?.role === 'student' && account.email === demoStudent.email) {
    return {
      email: demoStudent.email,
      name: demoStudent.name,
      role: 'student',
    };
  }

  window.localStorage.removeItem(storageKey);
  return null;
}

export function storeDemoAccount(account) {
  window.localStorage.setItem(storageKey, JSON.stringify(account));
}

export function clearDemoAccount() {
  window.localStorage.removeItem(storageKey);
}
