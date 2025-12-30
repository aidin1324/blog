import type {
    ExpressiveCodeConfig,
    LicenseConfig,
    NavBarConfig,
    ProfileConfig,
    SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
    title: "Aidin Khan",
    subtitle: "Founding Engineer & AI Researcher",
    lang: "en", 
    themeColor: {
        hue: 250, // Оставляем 250 (Deep Blue/Purple) - выглядит строго и технологично
        fixed: false,
    },
    banner: {
        enable: false, // Отключаем баннер для чистого, минималистичного вида
        src: "assets/images/demo-banner.png",
        position: "center",
        credit: {
            enable: false,
            text: "",
            url: "",
        },
    },
    toc: {
        enable: true,
        depth: 2,
    },
    favicon: [
        // Сюда позже добавишь свою иконку, если захочешь
    ],
};

export const navBarConfig: NavBarConfig = {
    links: [
        LinkPreset.Home,
        {
            name: 'Projects',
            url: '/projects/',
        },
        {
            name: 'Blog',
            url: '/blog/',
        },
        {
            name: 'Resume',
            url: '/resume.pdf',
            external: true,
        },
    ],
};

export const profileConfig: ProfileConfig = {
    avatar: "assets/images/avatar.png", 
    name: "Aidin Khan",
    bio: "Founding Engineer at FusionAI. Building Agentic Systems", 
    links: [
        {
            name: "GitHub",
            icon: "fa6-brands:github",
            url: "https://github.com/aidin1324", 
        },
        {
            name: "Telegram",
            icon: "fa6-brands:telegram",
            url: "https://t.me/aidin1324", 
        },
        {
            name: "Email",
            icon: "fa6-solid:envelope",
            url: "mailto:aidinror@gmail.com", 
        },
    ],
};

export const licenseConfig: LicenseConfig = {
    enable: true,
    name: "CC BY-NC-SA 4.0",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
    theme: "github-dark",
};