const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          {/* Dropdown for small screens */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
              <li><a>Home</a></li>
              <li>
                <a>Features</a>
                <ul className="p-2">
                  <li><a>Submenu 1</a></li>
                  <li><a>Submenu 2</a></li>
                </ul>
              </li>
              <li><a>Blogs</a></li>
              <li><a>About</a></li>
            </ul>
          </div>
          <a className="font-bold text-xl text-primary">Vidora</a>
        </div>

        {/* Center menu for large screens */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><a>Home</a></li>
            <li>
              <details>
                <summary>Features</summary>
                <ul className="p-2">
                  <li><a>Submenu 1</a></li>
                  <li><a>Submenu 2</a></li>
                </ul>
              </details>
            </li>
            <li><a>Blogs</a></li>
            <li><a>About</a></li>
          </ul>
        </div>

        {/* Right side buttons */}
        <div className="navbar-end space-x-2 sm:space-x-4">
          <a className="btn btn-outline btn-primary px-4 sm:px-8 rounded-full">Signup</a>
          <a className="btn btn-primary px-4 sm:px-8 rounded-full">Login</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;