import { z } from 'zod';
import { type TFunction } from 'i18next';
export interface ProductDetailFormSchema {
  quantity: number;
  notes?: string;
}

export const productDetailSchema = (t: TFunction) => {
  return z.object({
    quantity: z
      .number({ message: t('validation:invalid.number') })
      .int(t('validation:invalid.integer'))
      .min(1, t('validation:min.quantity')),
    notes: z.string().optional(),
  });
};
