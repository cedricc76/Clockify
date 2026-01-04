import { ImgHTMLAttributes } from "react";

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            {...props}
            src="/Winnicode-Logo.png"
            alt="Winnicode Logo"
            className="h-11 w-11 bg-transparent"
        />
    );
}
