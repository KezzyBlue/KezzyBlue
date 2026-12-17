import Header from "../header/Header.jsx";
import Navbar from "../navbar/Navbar.jsx";
import Footer from "../footer/Footer.jsx";
import Music from "../music/Music.jsx";
import ChristmasDecorations from "./ChristmasDecorations.jsx";
import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, TreePine, ChevronDown } from "lucide-react";
import "../../styles/theme.css";
import "./MainLayout.css";

import AnimatedOutlet from "./AnimatedOutlet.jsx";

const UI_MODES = [
    { id: "show", label: "Show UI", Icon: Eye },
    { id: "hide", label: "Hide UI", Icon: EyeOff },
    { id: "christmas", label: "Christmas UI", Icon: TreePine },
];

function isChristmasSeason(date = new Date()) {
    const month = date.getMonth(); // 11 = December
    const day = date.getDate();
    return month === 11 && day >= 1 && day < 30;
}

function getInitialUiMode() {
    const now = new Date();
    const currentYear = String(now.getFullYear());
    const storedMode = localStorage.getItem("uiMode") || "show";
    const autoYear = localStorage.getItem("christmasAutoYear");

    if (isChristmasSeason(now)) {
        if (autoYear !== currentYear) {
            localStorage.setItem("christmasAutoYear", currentYear);
            return "christmas";
        }
        return storedMode;
    }

    if (autoYear === currentYear) {
        localStorage.removeItem("christmasAutoYear");
        if (storedMode === "christmas") {
            return "show";
        }
    }

    return storedMode;
}

function MainLayout() {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );
    const [uiMode, setUiMode] = useState(getInitialUiMode);
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleRef = useRef(null);

    const showUi = uiMode !== "hide";
    const isChristmas = uiMode === "christmas";
    const currentMode = UI_MODES.find((m) => m.id === uiMode) || UI_MODES[0];
    const CurrentIcon = currentMode.Icon;

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem("uiMode", uiMode);
        if (uiMode === "christmas") {
            document.documentElement.setAttribute("data-festive", "christmas");
        } else {
            document.documentElement.removeAttribute("data-festive");
        }
        return () => {
            document.documentElement.removeAttribute("data-festive");
        };
    }, [uiMode]);

    useEffect(() => {
        const checkChristmasSchedule = () => {
            const now = new Date();
            const currentYear = String(now.getFullYear());
            const autoYear = localStorage.getItem("christmasAutoYear");

            if (isChristmasSeason(now)) {
                if (autoYear !== currentYear) {
                    localStorage.setItem("christmasAutoYear", currentYear);
                    setUiMode("christmas");
                }
            } else if (autoYear === currentYear) {
                localStorage.removeItem("christmasAutoYear");
                setUiMode((prev) => (prev === "christmas" ? "show" : prev));
            }
        };

        const interval = setInterval(checkChristmasSchedule, 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (toggleRef.current && !toggleRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <div className="uiToggleWrapper" ref={toggleRef}>
                <button
                    type="button"
                    className={`uiToggle ${isChristmas ? "festive" : ""}`}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    aria-label="Chế độ hiển thị UI"
                >
                    <CurrentIcon size={20} />
                    <ChevronDown
                        size={15}
                        className={`uiToggleChevron ${menuOpen ? "open" : ""}`}
                    />
                </button>

                {menuOpen && (
                    <div className="uiToggleMenu" role="menu">
                        {UI_MODES.map(({ id, label, Icon }) => (
                            <button
                                key={id}
                                type="button"
                                role="menuitem"
                                className={`uiToggleOption ${uiMode === id ? "activeMode" : ""} ${id === "christmas" ? "christmasOption" : ""}`}
                                onClick={() => {
                                    setUiMode(id);
                                    setMenuOpen(false);
                                }}
                            >
                                <Icon size={17} />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <video
                className="backgroundVideo"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="/video/background2.mp4" type="video/mp4" />
            </video>
            <Music />
            <div className="backgroundOverlay" />
            {isChristmas && <ChristmasDecorations />}
            {
                showUi && (
                    <div className="layoutContainer">
                        <Header />

                        <Navbar theme={theme} setTheme={setTheme} />

                        <AnimatedOutlet />

                        <Footer />
                    </div>
                )
            }
        </>
    );
}

export default MainLayout;
