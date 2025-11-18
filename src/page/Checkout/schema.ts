import { z } from 'zod';
import { type TFunction } from 'i18next';

export interface CheckoutFormSchema {
  lastName: string;
  firstName: string;
  email: string;
  phone?: string;
}

export const checkoutSchema = (t: TFunction) => {
  return z.object({
    lastName: z.string().min(1, t('validation:required.lastName')),
    firstName: z.string().min(1, t('validation:required.firstName')),
    email: z
      .string()
      .email(t('validation:invalid.email'))
      .min(1, t('validation:required.email')),
    phone: z.string().optional(), // 電話為選填
  });
};
