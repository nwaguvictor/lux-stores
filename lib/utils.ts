import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const convertToPlainObject = <T>(value: T): T => {
  return JSON.parse(JSON.stringify(value));
};

export const formatNumberWithDecimal = (value: number): string => {
  const [int, decimal] = value.toString().split('.');
  return decimal ? `${int}.${decimal.padEnd(2, '0')}` : `${int}.00`;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const formatError = (error: any): string => {
  if (error.name === 'ZodError') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fieldErrors = error.issues.map((e: any) => e.message);
    return fieldErrors.join(', ');
  }

  if (
    error.name === 'PrismaClientKnownRequestError' &&
    error.code === 'P2002'
  ) {
    const target = error.meta?.target?.join(', ') || 'Field';
    return `A record with this ${target} already exists.`;
  }

  if (error.message) {
    return error.message;
  }

  return 'An unexpected error occurred.';
};
