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
      {navigation.map((item, index) => (
        <li className="app-nav__item">
          <NavLink key={index} to={item.href}>
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
