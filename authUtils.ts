export function isUnauthorizedError(error: any): boolean {
  // Check if error message contains 401 status code
  if (error?.message && typeof error.message === 'string') {
    return error.message.includes('401:') || error.message.includes('Unauthorized');
  }
  
  // Check if error has status property
  if (error?.status === 401) {
    return true;
  }
  
  // Check if error response status is 401
  if (error?.response?.status === 401) {
    return true;
  }
  
  return false;
}
