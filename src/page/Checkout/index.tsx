// src/pages/CheckoutPage.tsx
import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useCartStore } from '@/store/cartStore'; // 1. 引入 Zustand store
import { useForm, type SubmitHandler } from 'react-hook-form'; // 2. 引入 RHF
import { zodResolver } from '@hookform/resolvers/zod'; // 3. 引入 Zod
import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  Grid,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  checkoutSchema,
  type CheckoutFormSchema,
} from '@/page/Checkout/schema';

export const Component = () => {
  // 5. 獲取 Zustand 狀態和 actions
  const { items, clearCart } = useCartStore();
  const navigate = useNavigate();
  const { t } = useTranslation(['checkoutPage']);
  // const schema = checkoutSchema(t);
  const schema = useMemo(() => checkoutSchema(t), [t]);
  // 6. 初始化 React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      lastName: '',
      firstName: '',
      email: '',
      phone: '',
    },
  });

  // 7. 計算總金額
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // 8. 處理表單提交
  const onSubmit: SubmitHandler<CheckoutFormSchema> = data => {
    // 在真實的應用中，您會將 'data' (客戶資訊) 和 'items' (購物車) 一起發送到後端 API
    console.log('--- 訂單送出 ---');
    console.log('客戶資訊:', data);
    console.log('購買商品:', items);

    alert('感謝您的訂購！');

    // 結帳成功，清空購物車並導回首頁
    clearCart();
    navigate('/');
  };

  // 9. 如果購物車是空的，自動導回首頁
  useEffect(() => {
    if (items.length === 0) {
      navigate('/');
    }
  }, [items, navigate]);

  return (
    <Container maxWidth="lg">
      <Typography variant="h3" component="h1" gutterBottom>
        {t('checkoutPage:title')}
      </Typography>

      {/* 使用 Tailwind 的 grid 系統進行響應式佈局
        lg:grid-cols-3 -> 在大螢幕上分為 3 欄
        col-span-2 -> 表單區域佔 2 欄
      */}
      <Grid container spacing={4}>
        {/* 左側：結帳表單 */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              {t('checkoutPage:customerInfo')}
            </Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <Grid container spacing={2}>
                <Grid container size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('lastName')}
                    label={t('checkoutPage:label.lastName')}
                    fullWidth
                    required
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                  />
                </Grid>
                <Grid container size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('firstName')}
                    label={t('checkoutPage:label.firstName')}
                    fullWidth
                    required
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
                  />
                </Grid>
                <Grid container size={{ xs: 12 }}>
                  <TextField
                    {...register('email')}
                    type="email"
                    label={t('checkoutPage:label.email')}
                    fullWidth
                    required
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                </Grid>
                <Grid container size={{ xs: 12 }}>
                  <TextField
                    {...register('phone')}
                    type="tel"
                    label={t('checkoutPage:label.phone')}
                    fullWidth
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{ mt: 3, py: 1.5, fontWeight: 'bold' }}
              >
                {t('checkoutPage:button.submitOrder')}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* 右側：購物車摘要 */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper elevation={3} sx={{ p: 4, position: 'sticky', top: '100px' }}>
            <Typography variant="h5" component="h2" gutterBottom>
              {t('checkoutPage:orderSummary')}
            </Typography>
            <List disablePadding>
              {items.map(item => (
                <ListItem key={item.cartItemId} divider>
                  <ListItemAvatar>
                    <Avatar
                      variant="square"
                      src={item.image}
                      sx={{ p: 0.5, border: '1px solid #eee' }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.title}
                    secondary={`${t('checkoutPage:quantity')}: ${
                      item.quantity
                    }`}
                  />
                  <Typography variant="body1" fontWeight="bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">{t('checkoutPage:total')}</Typography>
              <Typography variant="h6" fontWeight="bold">
                ${totalPrice.toFixed(2)}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
