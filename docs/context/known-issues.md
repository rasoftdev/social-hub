# Known issues

- The installer is unsigned according to the README, so Windows SmartScreen may warn. The README also records `EBUSY` during packaging when another program holds a file in `win-unpacked` and possible symlink permission failures when extracting winCodeSign.
- The Windows build references the tracked `build/icon.ico`. Use `npm run icons` to regenerate it when updating the logo.
- An unreadable or invalid `accounts.json` falls back to defaults on load. Save failures are logged while the in-memory change remains. Session cleanup failures are logged and account removal continues. See `accounts.js` and `deleteAccount` in `main.js`.
- Recreating a deleted account generates a new partition and requires sign-in again. Alert audio can be muted globally or per account.
- Unread tracking depends on service titles and the notification APIs wrapped by the service preload. Notification click behavior depends on the service.
- The README describes in-app popups. `createView` actually denies new windows and sends an allowed same-service popup URL to `loadURL` in the existing account view. Main-frame navigations and redirects to other sites are blocked and opened in the system browser.
- Windows reports a 0×0 content size while minimized and restoring fires no resize event, so `layoutViews` skips that size and also runs on `restore`.
- TikTok sometimes answers HTTP 403 with an empty page. A blank page with a status of 400 or higher is requested again after 5 s, up to 3 times; after that use Reload from the account menu.
- A failed main-frame load or a crashed renderer is retried every 5 s (see `createView`). A page that loads but renders blank, or a load that hangs, still needs Reload from the account menu.
- `build/installer.nsh` keeps shortcuts and the taskbar pin on reinstall into the same folder. It relies on electron-builder's NSIS template internals, so recheck it after upgrading electron-builder. Installing into another folder recreates the shortcuts and requires pinning again.
- [PENDING: known service-specific failures verified at runtime.]
