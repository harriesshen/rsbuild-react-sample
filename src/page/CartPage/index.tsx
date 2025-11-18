// src/pages/CartPage.tsx
import { useCartStore } from '@/store/cartStore';
import { Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

export const Component = () => {
  const { items, removeItem, clearCart } = useCartStore();
  const navigate = useNavigate();
  const { t } = useTranslation(['cartPage', 'common']);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const handleEdit = (item: (typeof items)[0]) => {
    // 導向到我們的新路由
    navigate(`/product/${item.id}/edit/${item.cartItemId}`);
  };
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t('cartPage:title')}</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">{t('cartPage:emptyMessage')}</p>
      ) : (
        <div>
          <div className="space-y-4">
            {items.map((item, index) => (
              // 使用 index 作為 key 的一部分，因為 ID + notes 可能重複
              <div
                key={`${item.id}-${index}`}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-contain mr-4"
                />
                <div className="grow">
                  <h2 className="font-semibold ...">{item.title}</h2>
                  {item.notes && (
                    <p className="text-sm text-gray-500 ...">
                      {t('cartPage:item.notesPrefix')} "{item.notes}"
                    </p>
                  )}
                  <p className="text-sm text-gray-500">
                    {t('cartPage:item.quantityPrefix')} {item.quantity}
                  </p>
                </div>
                <p className="text-lg font-semibold w-24 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <div>
                  <Button
                    variant="text"
                    onClick={() => handleEdit(item)} // 4. 綁定編輯函式
                  >
                    {t('cartPage:button.edit')}
                  </Button>
                  <Button
                    variant="text"
                    color="error"
                    onClick={() => removeItem(item.cartItemId)} // 5. 綁定 removeItem
                  >
                    {t('cartPage:button.delete')}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* ... (總計和按鈕 ... ) */}
          <div className="mt-8 text-right">
            <h2 className="text-2xl font-bold">
              {t('common:label.total')}: ${totalPrice.toFixed(2)}
            </h2>
            <button
              onClick={clearCart}
              className="mt-4 bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 mr-2 cursor-pointer"
            >
              {t('cartPage:button.clearCart')}
            </button>
            <button
              onClick={() => navigate('/checkout')}
              className="mt-4 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              {t('cartPage:button.checkout')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* *註：我們在 store 中修改了邏輯，
允許「相同商品、不同備註」作為獨立項目存在。
因此 'removeItem' 的邏輯也應該更新，
使其能透過一個唯一的 ID（例如陣列索引或 uuid）來移除，
而不僅僅是 productId。
為保持範例簡單，此處暫未修改。
*/
