import { MessageSquareMore } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Footer = () => (
    <footer className="w-full bg-[oklch(0.88_0.00_67.80/0.1)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-8 py-6 md:px-8 md:py-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 md:gap-0">
                {/* ロゴと説明 */}
                <div className="flex flex-col gap-3 items-center md:items-start">
                    <Link
                        to="/"
                        className="text-xl font-medium tracking-tight text-gray-900"
                    >
                        Nikomaru VRChat
                    </Link>
                </div>

                {/* ナビゲーションリンク */}
                <div className="flex flex-col gap-6 items-center">
                    <div className="flex flex-col items-center">
                        <h3 className="font-semibold text-gray-700 text-center text-lg">
                            Social
                        </h3>
                        <div className="flex justify-center gap-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
                                    aria-label={link.label}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Copyright />
        </div>
    </footer>
);

type SocialLink = {
    href: string;
    icon: React.ReactNode;
    label: string;
};

const socialLinks: SocialLink[] = [
    {
        href: "https://vrchat.com/home/user/usr_ec9db8d2-8f6c-4bb3-97f3-a1d4183dd35c",
        icon: (
            <MessageSquareMore size={20} className="transform-[scale(-1,1)]" />
        ),
        label: "VRChat",
    },
    {
        href: "https://x.com/nikomaru_vrc",
        icon: (
            <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
        label: "Twitter",
    },

    {
        href: "https://github.com/nlkomaru",
        icon: (
            <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
        label: "GitHub",
    },
];

const Copyright = () => {
    return (
        <div className="mt-6 pt-4 text-center md:text-left text-gray-500 text-sm md:text-base">
            <p>
                Written by Nikomaru in 2025.{" "}
                <a
                    href="https://github.com/Nlkomaru/nikomaru-vrc/blob/main/LICENSE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600 underline"
                >
                    No rights reserved.
                </a>
            </p>
        </div>
    );
};
