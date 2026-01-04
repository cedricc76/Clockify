import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
  return (
    <>
      <div className="flex aspect-square size-14 items-center justify-center rounded-md">
        <AppLogoIcon className="size-5 text-black dark:text-white" />
      </div>
      <div className="ml-1 grid flex-1 text-left text-sm">
        <span className="relative top-1 mb-0.5 truncate leading-tight font-semibold text-xl">
          Winnicode
        </span>
      </div>
    </>
  );
}
