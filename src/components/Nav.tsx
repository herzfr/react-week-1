import { NavLink } from "react-router-dom";
import "./CompStyle.css";

type Navigation = {
  name: string;
  href: string;
};

export const Nav = () => {
  const navigation: Navigation[] = [
    { name: "Home", href: "/" },
    { name: "Create", href: "/form?type=create" },
  ];

  return (
    <ul className="app-nav">
      {navigation.map((item) => (
        <li key={item.name} className="app-nav__item">
          <NavLink
            className={({ isActive }) =>
              isActive ? "app-nav__item__active" : ""
            }
            to={item.href}
          >
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
