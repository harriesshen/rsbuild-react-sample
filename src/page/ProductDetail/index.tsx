import { useMemo } from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { type Product } from '@/APIs';
import { useCartStore } from '@/store/cartStore';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { productDetailSchema, type ProductDetailFormSchema } from './schema';

// 商品詳細頁 (Page 元件)
export const Component = () => {
  const product = useLoaderData() as Product;
  const { cartItemId } = useParams(); // <-- 獲取 URL 中的 cartItemId
  const navigate = useNavigate();
  const { t } = useTranslation(['productDetail']);

  // 2. 獲取 Zustand 狀態和 actions
  const { items: cartItems, addItem, updateItem } = useCartStore();

  // 3. 判斷模式
  const isEditMode = !!cartItemId;

  const schema = useMemo(() => {
    return productDetailSchema(t);
  }, [t]);
  const defaultValues = useMemo(() => {
    if (isEditMode) {
      const itemToEdit = cartItems.find(i => i.cartItemId === cartItemId);
      return {
        quantity: itemToEdit?.quantity || 1,
        notes: itemToEdit?.notes || '',
      };
    }
    // "新增" 模式的預設值
    return { quantity: 1, notes: '' };
  }, [isEditMode, cartItemId, cartItems]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  });

  const onSubmit: SubmitHandler<ProductDetailFormSchema> = data => {
    if (isEditMode) {
      // "編輯" 模式：呼叫 updateItem
      updateItem(cartItemId!, data.quantity, data.notes);
    } else {
      // "新增" 模式：呼叫 addItem
      addItem(product, data.quantity, data.notes);
    }
    navigate('/cart'); // 統一導向到購物車
  };
  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* --- 商品圖片 (左側) --- */}
      <div className="md:w-1/2 p-8 ...">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-96 object-contain"
        />
      </div>

      {/* --- 商品資訊與表單 (右側) --- */}
      <div className="md:w-1/2">
        <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
          {isEditMode ? t('productDetail:editTitle') : product.title}
        </Typography>
        {isEditMode && (
          <Typography variant="h6" component="h2" gutterBottom>
            {product.title}
          </Typography>
        )}
        <p className="text-3xl font-extrabold text-blue-600 my-4">
          ${product.price}
        </p>

        {/* RHF 表單 (不變) */}
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ mt: 3 }}
        >
          <TextField
            {...register('quantity', { valueAsNumber: true })}
            type="number"
            label={t('productDetail:fields.quantity')}
            error={!!errors.quantity}
            helperText={errors.quantity?.message}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            {...register('notes')}
            label={t('productDetail:fields.notes')}
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}
          >
            {isEditMode
              ? t('productDetail:button.updateCart')
              : t('productDetail:button.addToCart')}
          </Button>
        </Box>
      </div>
    </div>
  );
};
