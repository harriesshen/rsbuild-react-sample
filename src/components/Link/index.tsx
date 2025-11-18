import { NavLink } from 'react-router';

export const RouteLink = ({ name, to }: { name: string; to: string }) => {
  return (
    <NavLink
      to={to}
      className="border-2 border-amber-200 p-2 font-bold text-xl"
    >
      {({ isActive }) => (
        <span className={isActive ? 'text-red-300' : ''}>{name}</span>
      )}
    </NavLink>
  );
};
