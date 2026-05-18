import React, { useState, useEffect, useRef } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import "./RootLayout.css";
import "../styles/pretendard.css";
import sunIcon from "/img/sun.svg";
import moonIcon from "/img/moon.svg";

const RootLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  // Darkmode on/off
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // 특정 경로에서만 다크모드 스타일 적용
  useEffect(() => {
    const darkModePages = ["/", "/mainhome"];
    const isDarkPage = darkModePages.includes(location.pathname.toLowerCase());

    if (isDarkPage && isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode, location]);

  const hideHeader = location.pathname === "/add-project";
  const showFooter =
    location.pathname === "/" ||
    location.pathname === "/Curriculum" ||
    location.pathname === "/Students" ||
    isMobile;

  const [logoSrc, setLogoSrc] = useState("/degreeshow/2024/img/Logo-000.svg");
  const [textColor, setTextColor] = useState("#000");
  const [lineColor, setLineColor] = useState("#000");
  const [instaSrc, setInstaSrc] = useState("/degreeshow/2024/img/footer/insta.svg");
  const [youtubeSrc, setYoutubeSrc] = useState("/degreeshow/2024/img/footer/youtube.svg");
  const [blogSrc, setBlogSrc] = useState("/degreeshow/2024/img/footer/blog.svg");

  // 헤더, 푸터 스타일 변경
  useEffect(() => {
    const darkModePages = ["/", "/mainhome"];
    const isDarkPage = darkModePages.includes(location.pathname.toLowerCase());

    if (isDarkPage && isDarkMode) {
      setLogoSrc("/degreeshow/2024/img/Logo-fff.svg");
      setTextColor("#fff");
      setLineColor(menuOpen ? "#000" : "#fff");
      setInstaSrc("/degreeshow/2024/img/footer/insta-fff.svg");
      setYoutubeSrc("/degreeshow/2024/img/footer/youtube-fff.svg");
      setBlogSrc("/degreeshow/2024/img/footer/blog-fff.svg");
    } else {
      setLogoSrc("/degreeshow/2024/img/Logo-000.svg");
      setTextColor("#000");
      setLineColor("#000");
      setInstaSrc("/degreeshow/2024/img/footer/insta.svg");
      setYoutubeSrc("/degreeshow/2024/img/footer/youtube.svg");
      setBlogSrc("/degreeshow/2024/img/footer/blog.svg");
    }
  }, [isDarkMode, location, menuOpen]);

  const handleMenuClick = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      setLineColor("#000");
    }
  };

  useEffect(() => {
    setMenuOpen(false);
    setSubmenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    };
  }, [menuOpen]);

  // Submenu toggle with click and close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setSubmenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleSubmenu = () => setSubmenuOpen((prev) => !prev);

  return (
    <div>
      {!hideHeader && (
        <header className="main_header" style={{ color: textColor }}>
          <div className="Logo">
            <Link to="/">
              <img src={logoSrc} alt="Logo" />
            </Link>
          </div>
          {location.pathname === "/" && (
            <div
              className={`dark-mode-toggle ${isDarkMode ? "dark" : ""}`}
              onClick={toggleDarkMode}
            >
              <div className={`toggle-slider ${isDarkMode ? "dark" : ""}`}>
                <img
                  src={isDarkMode ? moonIcon : sunIcon}
                  alt={isDarkMode ? "Moon Icon" : "Sun Icon"}
                  className="toggle-icon"
                />
              </div>
            </div>
          )}

          <div className="rightMenu">
            <Link
              className="menuLink"
              to="/Projects"
              style={{ color: textColor }}
            >
              Projects
            </Link>
            <Link
              className="menuLink studLink"
              to="/Students"
              style={{ color: textColor }}
            >
              Students
            </Link>

            <div
              className={`hamburger-menu ${menuOpen ? "active" : ""}`}
              onClick={handleMenuClick}
            >
              <div
                className="hamburger-line line1"
                style={{ backgroundColor: lineColor }}
              ></div>
              <div
                className="hamburger-line line2"
                style={{ backgroundColor: lineColor }}
              ></div>
              <div
                className="hamburger-line line3"
                style={{ backgroundColor: lineColor }}
              ></div>
            </div>

            <div className={`dropdown-menu ${menuOpen ? "open" : ""}`}>
              <div className="hamList">
                <div className="leftList">
                  <Link
                    className="dropmenuLink curriculumLink"
                    to="/Curriculum"
                  >
                    <span className="hamburger-number">01 </span>
                    <span className="hamburger-title">Curriculum</span>
                    <img
                      className="LinkBg curriculum-LinkBg"
                      src="/degreeshow/2024/img/LinkBg/curriculum-LinkBg.svg"
                      alt="Img"
                    />
                  </Link>
                  <Link className="dropmenuLink projectLink" to="/Projects">
                    <span className="hamburger-number">02 </span>
                    <span className="hamburger-title">Project</span>
                    <img
                      className="LinkBg project-LinkBg"
                      src="/degreeshow/2024/img/LinkBg/project-LinkBg.svg"
                      alt="Img"
                    />
                  </Link>
                  <Link className="dropmenuLink studentsLink" to="/Students">
                    <span className="hamburger-number">03 </span>
                    <span className="hamburger-title">Students</span>
                    <img
                      className="LinkBg students-LinkBg"
                      src="/degreeshow/2024/img/LinkBg/students-LinkBg.svg"
                      alt="Img"
                    />
                  </Link>
                </div>

                <div className="rightList">
                  <div
                    className="dropmenuLink contentsLink"
                    ref={containerRef}
                    onClick={toggleSubmenu}
                  >
                    <div className="contentsSpan">
                      <span className="hamburger-number">04 </span>
                      <div className="contents-title">
                        <span
                          className={`hamburger-title ${submenuOpen ? "galmuri" : ""}`}
                        >
                          Contents
                        </span>
                        <img
                          className="contentsLinkImg"
                          src="/degreeshow/2024/img/contentsLinkImg.svg"
                          alt="Contents Image"
                        />
                      </div>
                      <img
                        className="LinkBg contents-LinkBg"
                        src="/degreeshow/2024/img/LinkBg/contents-LinkBg.svg"
                        alt="Background Image"
                      />
                    </div>
                    {submenuOpen && (
                      <div className="contentsSub">
                        <Link to="/RollingPaper">Rolling in the BE</Link>
                        <Link to="/ClickerGame">Clicker Game</Link>
                      </div>
                    )}
                  </div>

                  <Link className="dropmenuLink guestbookLink" to="/Guestbook">
                    <span className="hamburger-number">05 </span>
                    <span className="hamburger-title">Guestbook</span>
                    <img
                      className="LinkBg guestbook-LinkBg"
                      src="/degreeshow/2024/img/LinkBg/guestbook-LinkBg.svg"
                      alt="Img"
                    />
                  </Link>
                  <Link className="dropmenuLink creditLink" to="/Credit">
                    <span className="hamburger-number">06 </span>
                    <span className="hamburger-title">Credit</span>
                    <img
                      className="LinkBg credit-LinkBg"
                      src="/degreeshow/2024/img/LinkBg/credit-LinkBg.svg"
                      alt="Img"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      <main className="main_main">
        <Outlet context={{ isDarkMode }} />
      </main>

      <footer
        className={`main_footer ${showFooter ? "" : "hidden-footer"}`}
        style={{ color: textColor }}
      >
        <div className="LeftFooter">
          <Link to="/">
            <img src={logoSrc} alt="Logo" />
          </Link>

          <p className="address">
            경기도 의왕시 계원대학로 66(내손동) 계원예술대학교 16038
            <br />
            kaywondaehangno(Naeson-Dong), Uiwang-Si, Gyeonggi-DO, Korea
          </p>
          <p className="copyright">
            ⓒ 2024. Delight Insight BE[biː] All Rights Reserved.
          </p>
        </div>

        <div className="RightFooter">
          <div className="LinkComponent">
            <Link to="https://www.instagram.com/kw_dmd?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
              <img src={instaSrc} alt="Insta" />
            </Link>
            <Link to="https://www.youtube.com/channel/UCvBHbAzqP_XkBv9FPxSp41A">
              <img src={youtubeSrc} alt="Youtube" />
            </Link>
            <Link to="https://cafe.naver.com/kwdmd">
              <img className="blog_img" src={blogSrc} alt="Blog" />
            </Link>
          </div>

          <div className="Contact">
            <table>
              <tbody>
                <tr>
                  <td className="ContactTitle">Tell</td>
                  <td className="ContactTxt">031-424-7509</td>
                </tr>
                <tr>
                  <td className="ContactTitle">Fax</td>
                  <td className="ContactTxt">1899-5823</td>
                </tr>
                <tr>
                  <td className="ContactTitle">E-mail</td>
                  <td className="ContactTxt">kaywon@kaywon.ac.kr</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RootLayout;
