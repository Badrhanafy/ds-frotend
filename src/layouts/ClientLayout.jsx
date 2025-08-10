// src/layouts/ClientLayout.jsx
import { Outlet } from 'react-router-dom';

export default function ClientLayout() {
  return (
    <div className="client-layout">
      {/* Add any common client layout components here (header, sidebar, etc.) */}
      <main>
        <Outlet /> {/* This renders the child routes */}
      </main>
      {/* Add footer if needed */}
    </div>
  );
}