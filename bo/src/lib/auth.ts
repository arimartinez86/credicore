export function getStoredUser() {
  const user = localStorage.getItem('bo_user');
  return user ? JSON.parse(user) : null;
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem('bo_token');
}

export function logout() {
  localStorage.removeItem('bo_token');
  localStorage.removeItem('bo_refresh_token');
  localStorage.removeItem('bo_user');
}
