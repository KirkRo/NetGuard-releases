# NetGuard 2

[Русский](README.md) · **English**

Internet traffic control for Windows where every megabyte costs money: satellite on a
ship, a mobile modem, a plan billed per megabyte.

Windows updates, telemetry, Delivery Optimization, Steam, Epic, EA and Ubisoft patches and
cloud sync are shut off **before** they download. The program does not count the damage
afterwards; it keeps traffic from leaking out unnoticed.

NetGuard 2 replaces NetGuard Marine: it is rewritten from scratch in Rust, with a new
window. Rules, networks, history and the licence move over on their own during the update.

> This repository holds the installers and release notes, on the
> [Releases](https://github.com/KirkRo/NetGuard-releases/releases) page. Prices are on the
> site: [kirkro.github.io/NetGuard-releases](https://kirkro.github.io/NetGuard-releases/).
> The source code is kept in a separate private repository.

![NetGuard 2 overview](docs/screenshots/ng2-overview-en.png)

**[Download NetGuardSetup.exe](https://github.com/KirkRo/NetGuard-releases/releases/latest/download/NetGuardSetup.exe)** ·
[Installation](#installation) · [Upgrading from NetGuard Marine](#upgrading-from-netguard-marine) ·
[Licence](#licence) · [Features](#features) · [Screens](#screens) ·
[If the internet is gone](#if-the-internet-is-gone) · [Security](#security)

---

## Installation

1. Download `NetGuardSetup.exe` (2.8 MB) from the
   [Releases](https://github.com/KirkRo/NetGuard-releases/releases/latest) page.
2. Run it. Windows asks for administrator rights: traffic filters cannot be set without
   them.
3. The installer puts the program in `C:\Program Files\NetGuard 2` and asks whether you
   want a desktop shortcut. The installer's windows are in Russian; the program itself
   speaks English and Russian.

**Requirements:** Windows 10 or 11, x64. The window runs on Microsoft Edge WebView2: it is
built into Windows 11 and arrives with Windows updates on Windows 10. If the window does
not open, install the WebView2 Runtime from Microsoft.

**Updates.** When its window starts, NetGuard 2 asks GitHub once whether a new version is
out (about 9 KB). If one is, a window offers Update or Skip. The start-up check is switched
off in Settings → About, next to the Check and Download and install buttons.
Updating from the window closes NetGuard 2 by itself, and the hotspot login saves its last
balances first. The installer itself saves an encrypted copy of cards,
settings and usage history in `%LOCALAPPDATA%\NetGuard2\Backups`. You can also run a
newer `NetGuardSetup.exe` over the old one. The licence, rules and settings are kept.

**Removal:** Settings → Apps in Windows, or `uninstall.exe` in the installation folder.
Removal lifts the filters and QoS policies, cleans its own block out of `hosts`, and puts
back Windows services, scheduled tasks, browser settings, the Windows metered connection
and DNS. It unloads the WinDivert driver. Data and the licence in `C:\ProgramData\NetGuard2`
stay, so paid days survive a reinstall. Backups in `%LOCALAPPDATA%\NetGuard2\Backups` stay
too; delete that folder to erase them.

## Upgrading from NetGuard Marine

1. In NetGuard Marine: About → Check now → Download and install.
2. Windows asks for administrator rights.
3. NetGuard 2 is installed first, then the old version is removed. If the installation
   fails, the old version stays and is switched back on.
4. Rules, networks, history and paid licence days move to NetGuard 2.

The update button exists from 1.7.8. With an older version, download the installer and run
it once by hand.

To go back: remove NetGuard 2 and install
[1.7.34](https://github.com/KirkRo/NetGuard-releases/releases/tag/v1.7.34). It picks up its
own settings and licence as they were at the moment of the upgrade.

## Licence

**A 30-day trial** with every feature, counted from the first launch. After it the program
keeps working for free, and a key unlocks the rest.

| Without a key | With a key |
|---|---|
| Usage by program and an overall daily quota | Modes: satellite saving, game isolation, allowed only |
| Data package: a daily allowance from what is left and the last day | Call home |
| Why it is slow: a check at the press of a button | While in port: download what was put off |
| Blocking and allowing programs, speed limits | Economy |
| 90 days of history | Protection from bursts and large downloads |
| Update program finder, browser saving | Daily allowances per program, unusual use |
| Choosing DNS, measuring it, Cloudflare WARP | Spending in money |
| Ship hotspot login | Network kinds, automatic switching, Windows metered connection |
| Overlay over a game, Restore internet | Encrypted DNS |

A key works on one computer. Prices and checkout are on the
[site](https://kirkro.github.io/NetGuard-releases/#pricing); questions go to Telegram
**@kirk_ro**. NetGuard Marine keys work in NetGuard 2 too. To enter a key: Settings →
Licence → Enter a key, paste it and press Apply. No internet is needed.

## Features

- **Blocked before the download.** Windows Update, BITS, Delivery Optimization and
  telemetry are blocked by their service SID, so DNS and DHCP inside the same svchost keep
  working. Launcher patch servers are closed while games and matches keep running. Update
  domains go into NetGuard's own block in `hosts`.
- **Modes.** Satellite saving with one button, game isolation (network for the game and
  voice only), allowed only, Economy, no CDN downloads, no Windows updates.
- **Call home.** During a call only the programs you choose stay online, the rest waits.
  When the time is up, everything comes back by itself.
- **Data package.** Enter what is left and the last day: the program works out the allowance
  for today and again tomorrow. Each network has its own package.
- **While in port.** At sea the program remembers what saving stopped. In a Port or Home
  network it offers to download it.
- **Why it is slow.** A check at the press of a button, about 5 KB: Wi-Fi, a program, DNS,
  the hotspot login, a busy line or normal satellite delay.
- **Unexpected use.** Bursts and large downloads are held until you decide. Background
  programs are shown apart, idle ones can be frozen, and the program warns about unusual
  use.
- **Quota and money.** Today is shown as water in a tank: how much is left and how long it
  lasts. Allowances and speed limits for programs, spending in money at your tariff,
  history by day and by hour.
- **Networks.** Ship, port, home and phone: each kind has its own quota, blocks and mode.
  The network is recognised and switched on its own.
- **DNS.** 13 public servers, speed measurement, encryption and Cloudflare WARP through
  your Cloudflare app.
- **Ship hotspot.** Automatic login with your cards, the next one taken on its own, usage by
  day, a report for Navarino, a log of session resets and outages.
- **Overlay over a game:** speed, usage and ping.

## Screens

A dark theme for the night, a light one for the day. The data in the screenshots is made
up.

### Programs

![Programs](docs/screenshots/ng2-programs-en.png)

### History

![History](docs/screenshots/ng2-history-en.png)

### Networks

![Networks](docs/screenshots/ng2-networks-en.png)

### Hotspot

![Hotspot](docs/screenshots/ng2-hotspot-en.png)

### Day

![Overview in the light theme](docs/screenshots/ng2-day-en.png)

## If the internet is gone

First, the **Restore internet** button in the window's top bar. It turns off strict modes,
every block and the quota cut-off, and brings back the previous DNS. Rules stay and can be
switched back on.

If the window does not open, run this in a command prompt as administrator:

```powershell
sc stop NetGuard2
```

The service stops and lifts every restriction: filters, the `hosts` block, speed limits;
Windows services come back. The window starts the service again the next time it opens.
The same command is in Support, with a Copy button.

## Security

- **No telemetry.** The key is checked on the computer. The network is used when you press
  a button: update check, DNS measurement, Why it is slow, WARP. By itself the program goes online once when
  its window starts, to learn about a new version; this is switched off in About. The overlay pings
  while it is shown with its ping line on. The hotspot login talks to the hotspot's login
  page and, while you are on that network, checks once a minute that the internet works.
  Telegram notices go only to your own bot, and only if you set one.
- **Filters vanish with the service.** The WFP session is dynamic: if the service crashes,
  Windows removes every filter itself and the internet comes back.
- **The control channel is closed.** Only `SYSTEM` and administrators can open it;
  otherwise any program could cut the computer off the network.
- **`hosts` is edited only between its own markers** `# >>> NetGuard 2` / `# <<< NetGuard 2`.
  Everything else in it is left alone, and removal cleans the block out completely.
- **Every change is recorded** and put back on removal: Windows services, scheduled tasks,
  DNS, the metered connection.
- **Only a signed update is installed.** The installer runs only if its size and SHA-256
  match the release description signed with an RSA-3072 key, and its version is newer than
  the installed one. The private key stays with the author: even a stolen GitHub account
  cannot make the program install someone else's file.
- **The WinDivert driver** comes from the official release
  ([basil00/WinDivert](https://github.com/basil00/WinDivert)) and is signed by Microsoft.
- **The licence is tied to the computer** by a SHA-256 fingerprint of five hardware
  identifiers. Only the fingerprint is stored, and only on this computer. Details are in the
  [privacy policy](https://kirkro.github.io/NetGuard-releases/privacy.html).
