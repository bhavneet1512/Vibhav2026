import React from "react";
import { useState } from "react";
import Link from "next/link";
import { RiTeamLine } from "react-icons/ri";
import { AiOutlineTeam } from "react-icons/ai";
import { HiPresentationChartBar } from "react-icons/hi";
import { MdWork } from "react-icons/md";
import { useEffect } from "react";
import { useRouter } from "next/router";
import {
  AudioLines,
  BookMarked,
  Box,
  Cpu,
  History,
  Home,
  LinkIcon,
  Mail,
  Slack,
  User,
  Wifi,
} from "lucide-react";
import { Bot } from "lucide-react";
import { useRef } from "react";
import { faL } from "@fortawesome/free-solid-svg-icons";

const projects = [
  {
    name: "AI/ML",
    href: "/projects/ai-ml",
    icon: Bot,
  },
  {
    name: "AR/VR",
    href: "/projects/ar-vr",
    icon: Box,
  },
   {
    name: "BLOCKCHAIN",
    href: "/projects/blockchain",
    icon: LinkIcon,
  },

  {
    name: "IoT",
    href: "/projects/iot",
    icon: Wifi,
  },
  {
    name: "DSP",
    href: "/projects/dsp",
    icon: AudioLines,
  },
  {
    name: "EMBEDDED SYSTEMS",
    href: "/projects/embedded",
    icon: Cpu,
  },

  {
    name: "QUANTUM COMPUTING",
    href: "/projects/quantum",
    icon: Slack,
  },
];
const ourwork = [
  {
    name: "Current Year",
    href: "/work/current-year",
    icon: MdWork,
  },
  {
    name: "Previous Year",
    href: "/work/previous-year",
    icon: HiPresentationChartBar,
  },
];
const ourteam = [
  {
    name: "Current Team",
    href: "/team/current-team",
    icon: RiTeamLine,
  },
  {
    name: "Alumni",
    href: "/team/alumni",
    icon: AiOutlineTeam,
  },
];

export default function Navigation() {
  const [isMobile, setIsMobile] = useState(false);
  const [ProjectVisible, setProjectVisible] = useState(false);
  const [WorkVisible, setWorkVisible] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const [TeamVisible, setTeamVisible] = useState(false);
  const navRef = useRef(null);
  const router = useRouter();
  const [activeRoute, setActiveRoute] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const scrollToBottom = () => {
    
    setTimeout(() => {
      if (window.innerWidth <= 640) {
        window.scrollTo({
          top: document.body.scrollHeight - window.innerHeight - 100,
          behavior: "smooth",
        });
      } else {
        window.scrollTo({
          top: document.body.scrollHeight - window.innerHeight - 400,
          behavior: "smooth",
        });
      }
    }, 800);
  };

  const toggleNavbar = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    if (!showNavbar) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);

    setShowNavbar(() => !showNavbar);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); 
    };
    setActiveRoute(router.asPath);

    handleResize(); 
    window.addEventListener("resize", handleResize);
    


    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [router.asPath]); 

  const toggleProjectVisibility = () => {
    setProjectVisible(!ProjectVisible);
  };

  const handleProjectClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (ProjectVisible) {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    } else {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    }
    toggleProjectVisibility();
    setWorkVisible(false);
    setTeamVisible(false);
  };

  const toggleWorkVisibility = () => {
    setWorkVisible(!WorkVisible);
  };

  const handleWorkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (WorkVisible) {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    } else {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    }
    toggleWorkVisibility();
    setProjectVisible(false);
    setTeamVisible(false);
   
  };

  const toggleTeamVisibility = () => {
    setTeamVisible(!TeamVisible);
  };

  const handleTeamClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (TeamVisible) {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    } else {
      document.documentElement.style.setProperty(
        "--border-radius--menu-wrapper",
        "10px"
      );
      document.documentElement.style.setProperty(
        "--border-radius--menu-link",
        "10px"
      );
    }
    toggleTeamVisibility();
    setProjectVisible(false);
    setWorkVisible(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setProjectVisible(false);
        setWorkVisible(false);
        setTeamVisible(false);
      }
    };
    const handleScroll = () => {
    
      if (
        window.scrollY > window.scrollY / 2 &&
        (ProjectVisible || WorkVisible || TeamVisible)
      ) {
        setProjectVisible(false);
        setWorkVisible(false);
        setTeamVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ProjectVisible, WorkVisible, TeamVisible]); 

  const handleSubmenuClick = () => {
    setProjectVisible(false);
    setWorkVisible(false);
    setTeamVisible(false);
  };

  const handleScroll = () => {
    if (typeof window !== "undefined") {
      if (window.scrollY > 300) {
        if (window.scrollY > lastScrollY) {
        
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      setLastScrollY(window.scrollY);
    }
  };
  
useEffect(() => {
  const handleRouteChange = () => {
    
    setProjectVisible(false);
    setWorkVisible(false);
    setTeamVisible(false);
    setShowNavbar(false);
    if (typeof document !== 'undefined') {
      document.body.classList.remove("overflow-hidden");
    }
  };

  
  router.events.on('routeChangeComplete', handleRouteChange);

  return () => {
    router.events.off('routeChangeComplete', handleRouteChange);
  };
}, [router.events]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, [lastScrollY]);

  return isMobile ? (
    <div
      className={`navbar fixed font-chakra  z-[100] inset-0 flex flex-col w-full h-fit  top-0 z-90 transition-colors duration-300
      ease-in-out  `}
      
    >
      <ul className={`flex items-center   bg-black/20 backdrop-blur-lg justify-between px-3 py-1 mx-auto w-full transition-all duration-500 delay-100 ease-out ${showNavbar? "bg-black/90 bg-blur-xl": "bg-black/20"}`}>
        <li className="z-40 p-1 flex items-center gap-2">
          <Link href="/" className="block">
            <img src="/Assets/Yellow.png" className="h-10  " />
          </Link>
          <div className="h-10 w-[1px] bg-white"></div>

          <Link href="https://festnimbus.nith.ac.in">
            <div className="pl-3 z-50">
              <img src="/Assets/nimbusLogo.png" className="h-10"></img>
            </div>
          </Link>
        </li>

        <li>
          <button
            onClick={toggleNavbar}
            className="relative w-6 h-6 flex flex-col justify-center items-center group"
          >
            <span
              className={`block w-full h-[3px] bg-cyan-400 rounded-md transition-all duration-300 ease-in-out ${showNavbar ? "rotate-45 translate-y-2" : ""
                }`}
            ></span>

            <span
              className={`block w-full h-[3px] bg-cyan-400 rounded-md my-1 transition-all duration-300 ease-in-out ${showNavbar ? "opacity-0" : ""
                }`}
            ></span>

            <span
              className={`block w-full h-[3px] bg-cyan-400 rounded-md transition-all duration-300 ease-in-out ${showNavbar ? "-rotate-45 -translate-y-2" : ""
                }`}
            ></span>
          </button>
        </li>
      </ul>

      <div
        className={` transition-all duration-700 delay-100 ease-in-out fixed top-14 bg-black/85 backdrop-blur-lg w-[100%] overflow-y-auto ${showNavbar ? " h-full" : " h-0"
          } `}
      >
        <div className="flex h-screen flex-col justify-between border-e text-gray-100">
          <div className="px-4 py-6">
            <ul className="mt-6 space-y-1 ">
              <li>
                <Link
                  href="/"
                  className="block rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-800/30 hover:text-cyan-400"
                  onClick={() => {
                    document.body.classList.remove("overflow-hidden");
                    setShowNavbar(false);
                  }}
                >
                  Home
                </Link>
              </li>

              <li>
                <details className="group menu [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-2  hover:bg-gray-800/30 hover:text-cyan-400">
                    <span className="text-sm font-medium"> Projects </span>

                    <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </summary>

                  <ul className="mt-2 space-y-1 px-4">
                    <li>
                      <Link
                        href="/projects/ai-ml"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        AI/ML
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/projects/ar-vr"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400 hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        AR/VR
                      </Link>
                    </li>

                      <li>
                      
                      <Link
                        href="/projects/blockchain"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        BLOCKCHAIN
                      </Link>
                    </li>

                    <li>

                      <Link
                        href="/projects/iot"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        IOT
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/projects/dsp"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        DSP
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/projects/embedded"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        EMBEDDED SYSTEMS
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/projects/quantum"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        QUANTAM COMPUTING
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>

              <li>
                <details className="group menu [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-2  hover:bg-gray-800/30 hover:text-cyan-400">
                    <span className="text-sm font-medium"> Team </span>

                    <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </summary>

                  <ul className="mt-2 space-y-1 px-4">
                    <li>
                      <Link
                        href="/team/current-team"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        Current
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/team/alumni"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        Alumni
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>

              <li>
                <details className="group menu [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-2  hover:bg-gray-800/30 hover:text-cyan-400">
                    <span className="text-sm font-medium"> Work </span>

                    <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </summary>

                  <ul className="mt-2 space-y-1 px-4">
                    <li>
                      <Link
                        href="/work/current-year"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        Current Year
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/work/previous-year"
                        className="block rounded-lg px-4 py-1 text-sm font-medium text-gray-400  hover:bg-gray-800/30 hover:text-cyan-400"
                        onClick={() => {
                          document.body.classList.remove("overflow-hidden");
                          setShowNavbar(false);
                        }}
                      >
                        Previous Year
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>

              <li
                onClick={() => {
                  document.body.classList.remove("overflow-hidden");
                  setShowNavbar(false);
                  setTimeout(() => {
                    scrollToBottom();
                  }, 800);
                }}
              ><Link href='/' className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-100  hover:bg-gray-800/30 hover:text-cyan-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className={`fixed inset-0 z-[9999] pointer-events-none transition-all duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
      {/* Top Left - Yellow Logo */}
      <Link href="/">
        <div className="fixed top-4 left-6 lg:left-8 z-50 pointer-events-auto">
          <img src="/Assets/Yellow.png" className="h-12 sm:h-14" />
        </div>
      </Link>

      {/* Top Right - Nimbus Logo */}
      <Link href="https://festnimbus.nith.ac.in">
        <div className="fixed top-4 right-6 lg:right-8 z-50 pointer-events-auto">
          <img src="/Assets/nimbusLogo.png" className="h-12 sm:h-14" />
        </div>
      </Link>

      <nav
        ref={navRef}
        className="fixed right-6 lg:right-8 top-1/2 transform -translate-y-1/2 z-[9999] pointer-events-auto flex flex-col gap-4 sm:gap-6 items-center"
      >
          {/* PROJECT Icon Button with Tooltip */}
          <button
            onClick={handleProjectClick}
            className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.6)] hover:text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] hover:scale-110 transition-all duration-300"
            title="Projects"
          >
            <Box className="w-5 h-5 sm:w-6 sm:h-6" />
            <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-cyan-900/95 border border-cyan-400/50 rounded-lg px-3 py-1.5 text-cyan-300 text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              PROJECTS
            </div>
          </button>

          {/* WORK Icon Button with Tooltip */}
          <button
            onClick={handleWorkClick}
            className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.6)] hover:text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] hover:scale-110 transition-all duration-300"
            title="Work"
          >
            <MdWork className="w-5 h-5 sm:w-6 sm:h-6" />
            <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-cyan-900/95 border border-cyan-400/50 rounded-lg px-3 py-1.5 text-cyan-300 text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              WORK
            </div>
          </button>

          {/* HOME Icon Button with Tooltip */}
          <Link href="/">
            <button className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.6)] hover:text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] hover:scale-110 transition-all duration-300"
            title="Home">
              <Home className="w-5 h-5 sm:w-6 sm:h-6" />
              <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-cyan-900/95 border border-cyan-400/50 rounded-lg px-3 py-1.5 text-cyan-300 text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                HOME
              </div>
            </button>
          </Link>

          {/* TEAM Icon Button with Tooltip */}
          <button
            onClick={handleTeamClick}
            className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.6)] hover:text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] hover:scale-110 transition-all duration-300"
            title="Team"
          >
            <RiTeamLine className="w-5 h-5 sm:w-6 sm:h-6" />
            <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-cyan-900/95 border border-cyan-400/50 rounded-lg px-3 py-1.5 text-cyan-300 text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              TEAM
            </div>
          </button>

          {/* CONTACT Icon Button with Tooltip */}
          <button
            onClick={scrollToBottom}
            className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.6)] hover:text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] hover:scale-110 transition-all duration-300"
            title="Contact"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-cyan-900/95 border border-cyan-400/50 rounded-lg px-3 py-1.5 text-cyan-300 text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              CONTACT
            </div>
          </button>

        {/* Dropdowns */}
        {ProjectVisible && (
          <div className="bg-cyan-400/15 border border-cyan-300/50 rounded-xl p-3 sm:p-4 backdrop-blur-xl shadow-2xl shadow-cyan-400/20 flex flex-col gap-2 sm:gap-3 pointer-events-auto w-fit">
            {projects.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[10px] sm:text-xs text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5 sm:gap-2 no-underline"
                onClick={handleSubmenuClick}
              >
                <item.icon className="w-3 h-3 sm:w-4 sm:h-4 transition-colors group-hover:text-purple-500" />
                <span className="whitespace-nowrap">{item.name}</span>
              </Link>
            ))}
          </div>
        )}

        {WorkVisible && (
          <div className="bg-cyan-400/15 border border-cyan-300/50 rounded-xl p-3 sm:p-4 backdrop-blur-xl shadow-2xl shadow-cyan-400/20 flex flex-col gap-2 sm:gap-3 pointer-events-auto w-fit">
            {ourwork.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[10px] sm:text-xs text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5 sm:gap-2 no-underline"
                onClick={handleSubmenuClick}
              >
                <item.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="whitespace-nowrap">{item.name}</span>
              </Link>
            ))}
          </div>
        )}

        {TeamVisible && (
          <div className="bg-cyan-400/15 border border-cyan-300/50 rounded-xl p-3 sm:p-4 backdrop-blur-xl shadow-2xl shadow-cyan-400/20 flex flex-col gap-2 sm:gap-3 pointer-events-auto w-fit">
            {ourteam.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[10px] sm:text-xs text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5 sm:gap-2 no-underline"
                onClick={handleSubmenuClick}
              >
                <item.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="whitespace-nowrap">{item.name}</span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
