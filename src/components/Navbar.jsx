import React from 'react';

const ROUTES = {
  Home: '/',
  Episodes: '/episodes',
};

function Navbar() {
  return (
    <nav>
      <ul>
        {Object.entries(ROUTES).map(([route, href]) => (
          <li key={route}>
            <a href={href}>{route}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
