import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {

  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (

    <div className="max-w-[100%] bg-[#15041d] p-6 sticky top-0 z-50">

      <div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* HEADER TOP */}
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <h1 className="text-[26px] font-[600] text-white flex items-center gap-2">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ae4cdc"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-swords"
            >
              <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
              <line x1="13" x2="19" y1="19" y2="13" />
              <line x1="16" x2="20" y1="16" y2="20" />
              <line x1="19" x2="21" y1="21" y2="19" />
              <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5" />
              <line x1="5" x2="9" y1="14" y2="18" />
              <line x1="7" x2="4" y1="17" y2="20" />
              <line x1="3" x2="5" y1="19" y2="21" />
            </svg>

            VASANTHA

            <span className="text-[#ae4cdc]">
              KUMAR
            </span>

          </h1>

          {/* MOBILE TOGGLE */}
          <div
            onClick={() => setOpen(!open)}
            className="cursor-pointer md:hidden"
          >

            {open ? (

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>

            ) : (

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="none"
                stroke="#ae4cdc"
                strokeWidth="2"
              >
                <path d="M7 8h10" />
                <path d="M7 12h10" />
                <path d="M7 16h10" />
              </svg>

            )}

          </div>

        </div>

        {/* NAVBAR */}
        <div
          className={`

          overflow-hidden transition-all duration-500 ease-in-out

          ${open
              ? "max-h-[400px] opacity-100"
              : "max-h-0 opacity-0"
            }

          md:max-h-full
          md:opacity-100
          md:overflow-visible
          md:block

        `}
        >

          <ul
            className="flex flex-col md:flex-row
            items-center justify-end
            gap-6 py-4 md:py-0"
          >

            {navItems.map((item) => (

              <li key={item.name}>

                <Link
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="relative inline-block

                  text-white text-[20px] font-[500]

                  transition-all duration-300

                  hover:text-[#ae4cdc]

                  after:content-['']
                  after:absolute
                  after:left-0
                  after:bottom-[-4px]

                  after:h-[2px]
                  after:w-full

                  after:bg-[#ae4cdc]

                  after:scale-x-0
                  after:origin-left

                  after:transition-transform
                  after:duration-300

                  hover:after:scale-x-100"
                >

                  {item.name}

                </Link>

              </li>

            ))}

          </ul>

        </div>

      </div>

    </div>
  );
};

export default Header;