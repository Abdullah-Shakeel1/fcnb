export function generateApplicationNumber(): string {
  const year = new Date().getFullYear().toString().slice(-2);
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  
  return `FCNB${year}${month}${random}`;
}

export function validateApplicationNumber(appNumber: string): boolean {
  const pattern = /^FCNB\d{8}$/;
  return pattern.test(appNumber);
}
