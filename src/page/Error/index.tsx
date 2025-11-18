import { useRouteError, isRouteErrorResponse, Link } from 'react-router';

// 這是一個專門用來顯示 loader 錯誤的元件
export const Error = () => {
  const error = useRouteError(); // 獲取 loader 拋出的錯誤
  let status = 500;
  let message = '發生了一個未預期的錯誤。';

  // 判斷是否為 react-router 拋出的 Response 錯誤
  if (isRouteErrorResponse(error)) {
    status = error.status;
    message = error.statusText;
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Oops! {status}</h1>
      <p>{message}</p>
      <Link to="/">回到首頁</Link>
    </div>
  );
};
