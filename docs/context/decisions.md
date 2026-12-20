# Decisions

| Implementation | Rationale visible in the repo | Alternative excluded by the implementation |
| --- | --- | --- |
| Persistent Chromium partition per account | Keeps logins, cookies and cache separate for multiple accounts on one service. | Shared browser session. |
| Sandboxed local shell and separate service views | The local shell uses a narrow IPC bridge and a strict CSP. Service preload reports notification events without exposing an account API. | Raw Electron IPC exposed to the UI or a privileged API for remote pages. |
| Single instance, close to tray, staggered startup | Keeps accounts able to notify in the background. Views start 1200 ms apart while Home remains visible. | Independent app instances, quitting on window close, or loading only the selected account. |
| Optional per-account suspension, off by default | The context menu lets an account load on demand and unload after 5 minutes out of sight (kept while playing audio). The partition keeps the login; no alerts arrive while unloaded. | Suspending every account, which would silently drop notifications. |
| Hidden account pages over 800 MB of private memory are reloaded (checked every 2 minutes, at most once per 30 minutes per account) | Feeds grow while a page stays open. The login is kept and alerts resume after the reload. Skips the account in view, loading or playing audio; an unsent draft is lost. | Letting memory grow, or suspending every account. |
| Chromium spare renderer and back/forward cache disabled | Saves memory across many accounts; going back or opening a page may load slightly slower. | Keeping Chromium defaults. |
| Same-service and sign-in HTTPS popup and navigation targets in the existing view | Keeps flows such as sign-in in that account (service domains plus Google, Apple and Microsoft sign-in hosts). Other HTTP(S) URLs, including link shims such as `l.facebook.com`, go to the system browser. | Creating a separate Electron window for every popup. |
| Camera, microphone and location are asked per site and account | `permissions.js` shows a native prompt for HTTPS origins and remembers the answer until the app closes. Location uses the Windows provider, so it needs Windows to be able to fix a position. | Granting by service without asking, or the network location provider, which needs a Google API key. |
| Windows NSIS with `oneClick: false` | Lets the user select the installation directory. | One-click install. |
| Installer keeps shortcuts on manual updates and taskbar pins match the installer | `build/installer.nsh` (auto-included by electron-builder) undefines `allowToChangeInstallationDirectory` after the directory page is declared, so updates keep desktop, Start and taskbar shortcuts while the directory page stays. Without it, electron-builder removes shortcuts unless the installer gets `--updated`. `src/main/main.js` calls `app.setAppUserModelId` with the same value as `build.appId`. Re-check `installer.nsh` when upgrading electron-builder, since it relies on its NSIS templates. | Dropping the directory chooser. |

[PENDING: historical rationale for choosing Electron and NSIS over other stacks.]
