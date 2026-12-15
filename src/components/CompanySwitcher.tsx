import { NavLink } from "react-router";

const companies = [
  { to: "/", label: "Construction Company" },
  { to: "/foodstuff", label: "Foodstuff Company" },
  { to: "/manpower", label: "Manpower Company" },
];

export function CompanySwitcher() {
  return (
    <nav className="company-switcher" aria-label="Conceptive companies">
      <div className="container company-switcher-inner">
        <span className="company-switcher-label">Our companies</span>
        <div className="company-switcher-links">
          {companies.map((company) => (
            <NavLink
              key={company.to}
              to={company.to}
              end={company.to === "/"}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {company.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
