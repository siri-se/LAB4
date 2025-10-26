import { Outlet, Link } from 'react-router-dom';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">MyShop</h1>
        <ul className="flex space-x-4">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </nav>

      {/* Content */}
      <main className="flex-1 p-6">
        <Outlet /> {/* ใช้แสดงเนื้อหาของแต่ละหน้า */}
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 text-center py-3">
        <p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;