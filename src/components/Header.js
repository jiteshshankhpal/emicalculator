function Header() {
  return (
    <header>
      <nav>
        <a>
          <img
            src={require("../credit-samadhaan-logo.png")}
            alt="Credit Samadhaan"
          />
        </a>
        <div className="lang mobile-lang">
          <a>हिंदी</a>
        </div>
        <ul>
          <a>
            <li>About</li>
          </a>
          <a>
            <li>Services</li>
          </a>
          <a>
            <li>Blog</li>
          </a>
          <a>
            <li>FAQ</li>
          </a>
          <a>
            <li>Contact</li>
          </a>
        </ul>
        <div className="sub">
          <a>Become a partner</a>
          <a>Repair My Score</a>
        </div>
        <button className="hamburger-btn">
          <svg
            viewBox="0 0 24 24"
            class="hamburger h-6 w-6"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"></path>
          </svg>
        </button>
         <div className="lang desktop-lang">
          <a>हिंदी</a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
