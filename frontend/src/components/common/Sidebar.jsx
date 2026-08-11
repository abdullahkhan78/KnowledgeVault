import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * Generic sidebar used by both user Dashboard and Admin Panel.
 * `items` = [{ label, path, icon: <Icon/> }]
 */
const Sidebar = ({ items, title = "Menu" }) => {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="glass-card p-4 lg:sticky lg:top-24">
        <p className="text-xs font-semibold text-vault-muted uppercase tracking-wider px-2 mb-3 font-mono">
          {title}
        </p>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "text-white bg-vault-primary/10 border border-vault-primary/30"
                    : "text-vault-muted hover:text-white hover:bg-vault-surface border border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-vault-primary to-vault-accent rounded-full"
                    />
                  )}
                  {item.icon}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
