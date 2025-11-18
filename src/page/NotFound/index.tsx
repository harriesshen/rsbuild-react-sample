import { Link } from 'react-router';

export const Component = () => {
  return (
    <div className="flex justify-center items-center flex-col gap-5">
      <span className="text-5xl font-bold">Not Found</span>
      <Link to="/">回到首頁</Link>
    </div>
  );
};
