---
title: Frequently Asked Questions
description: Answers to common questions about installing and using Reaparr, Plex accounts, troubleshooting, and community support.
seo:
  title: Frequently Asked Questions
  description: Find answers about Reaparr installation, Plex setup, troubleshooting, and support.
---

::faq-search
::

## Getting Started

::faq-accordion
---
items:
  - label: Where can I run Reaparr?
    slot: platforms
    value: platforms
  - label: What are the default Reaparr username and password?
    slot: default-creds
    value: default-creds
  - label: How do I reset a forgotten Reaparr password?
    slot: forgot-creds
    value: forgot-creds
  - label: Why was PlexRipper renamed to Reaparr?
    slot: name-change
    value: name-change
  - label: How is Reaparr spelled?
    slot: spelling
    value: spelling
  - label: What is the difference between Stable and Dev?
    slot: stable-dev
    value: stable-dev
  - label: How do I switch between Stable and Dev?
    slot: switching-channels
    value: switching-channels
  - label: How do I turn off analytics?
    slot: analytics
    value: analytics
---

#platforms
Use the [Download page](/download) for desktop installers or choose a setup guide below. On iOS and Android, use your browser to control Reaparr running on another device.

- [Docker](/docs/installation/docker)
- [Unraid](/docs/installation/unraid)
- [Windows](/docs/installation/windows)
- [Linux](/docs/installation/linux)
- [macOS](/docs/installation/macos)
- [Synology](/docs/installation/synology)
- [Umbrel App Store](https://apps.umbrel.com/app/reaparr) (umbrelOS 1.1 or later)

#default-creds
Use these to sign in to Reaparr, then change the default password.

:::default-credentials
:::

#forgot-creds
Stop Reaparr. In your [configuration directory](/docs/configuration/environment-variables#storage-paths), open the following file:

:::copyable-value{label="Settings file name" value="ReaparrSettings.json" copy-label="Copy file name"}
:::

Set `ResetCredentials` to `true`, save the file and start Reaparr again. Sign in with the [default username and password](#default-creds), then choose a new password.

#analytics
Under **Settings → Advanced → Analytics**, turn off **Usage data and error reports**. 

You can also set [`REAPARR_DISABLE_TELEMETRY=true`](/docs/configuration/environment-variables#logging-and-diagnostics) before starting Reaparr.

#name-change
**PlexRipper is now Reaparr.** The project changed its name after a trademark complaint from Plex Inc. For current installation options, see [Getting Started](/docs/getting-started).

The name combines "Reaper" with the "arr" naming style used by projects such as Sonarr and Radarr. Reaparr can integrate with Sonarr and Radarr; see the [integration guide](/docs/integration/sonarr-radarr).

#spelling
**Reaparr**. Think “Reap” followed by “arr”, with two r’s at the end.

#stable-dev
**Stable** is recommended for everyday use. **Dev** includes changes before they reach Stable, so it may be less reliable.

#switching-channels
**Back up your configuration first.** Stop Reaparr and copy the entire [configuration directory](/docs/configuration/environment-variables) to separate storage. For Docker, copy the host folder mounted at `/Config`.

**Switching to Dev:** Follow the Dev instructions in your [installation guide](/docs/getting-started#choose-an-installation-method). For Docker, change the image tag from `latest` to `dev` and recreate the container with the same folder mappings.

**Returning to Stable:** Some database migrations are one-way. Do not open a database used by a newer Dev build with an older Stable build. Stop Reaparr, restore your pre-switch configuration backup, then start the Stable version that created it. Changes made since that backup will not be restored.

::

## Plex Account & Authentication

::faq-accordion
---
items:
  - label: Why can't I sign in to Plex with my username?
    slot: username-setup
    value: username-setup
  - label: How do I find my Plex account authentication token?
    slot: auth-token
    value: auth-token
  - label: Can Plex server owners see that I use Reaparr?
    slot: detectable
    value: detectable
  - label: Could using Reaparr get my Plex account banned?
    slot: ban-risk
    value: ban-risk
---

#username-setup
Enable **Allow username to be used when signing in** in your Plex account settings:

1. Sign in at [plex.tv](https://www.plex.tv/).
2. Open **Settings**, then **Account**.
3. Enable **Allow username to be used when signing in** and save the change.

Back in Reaparr, enter your Plex username in the **Username & Password** tab.

![Plex account sign-in form in Reaparr](/img/screenshots/silver-nova-settings-add-account.avif)

#auth-token
Plex's official guide explains how to [find an authentication token](https://support.plex.tv/articles/204059436-finding-an-authentication-token-x-plex-token/). This reveals an existing account token; it does not create a new one.

Reaparr can also generate a token for sharing:

1. Add your Plex account in Reaparr.
2. Open that account in Reaparr.
3. Select **Generate Token**.

#detectable
Server owners may be able to associate activity with your Plex account or network connection. Ask the owner before downloading from a shared library.

#ban-risk
Plex controls its account policies, and Reaparr cannot guarantee whether Plex will take action. Use Reaparr in line with Plex's terms and the server owner's permissions.

::

## Troubleshooting

::faq-accordion
---
items:
  - label: How do I fix permission errors when downloading files?
    slot: permission-denied
    value: permission-denied
  - label: Why are Plex library poster images missing?
    slot: no-images
    value: no-images
  - label: Which browsers are supported?
    slot: browsers
    value: browsers
  - label: Why does the Reaparr interface look dark gray?
    slot: dark-background
    value: dark-background
  - label: Where can I find Reaparr logs?
    slot: log-files
    value: log-files
  - label: Where are Reaparr settings and data stored?
    slot: config-location
    value: config-location
---

#permission-denied
Permission errors mean Reaparr cannot write to the selected destination. The fix depends on how you installed Reaparr:

- **Docker:** Check that the host directory is mounted to the path selected in Reaparr and is writable by the container's user. The [Docker guide](/docs/installation/docker) explains the container user and folder mappings. If your image uses `PUID` and `PGID`, set them to a host user and group with write access.
- **Windows, macOS, or Linux desktop:** Check that the selected download folder exists and that your operating-system account can write to it. Choose a different writable destination if needed.
- **Unraid or Synology:** Check the share or folder mapping and its permissions in your NAS configuration, then verify the container can write to that mapped path.

Restart the app or recreate the container after changing its configuration.

#no-images
If Plex library posters are missing, first confirm the Plex server is online and the library can load. Browser extensions or privacy settings may also block image requests; temporarily disable them for Reaparr to check. If images still do not load, inspect the browser console and contact the Reaparr community with the error details.

#browsers
Use a current version of Chrome, Firefox, or another Chromium-based browser. If something only fails in one browser, [report the issue](#bug-report) with the browser name, version, and steps to reproduce it.

#dark-background
The interface uses a dark background. If it looks different from the Reaparr website, check whether a browser extension such as [Dark Reader](https://darkreader.org/) is changing the page.

#log-files
Logs are in Reaparr's configuration directory. For Docker, the default container path is `/Config/Logs`; see [where Reaparr stores its configuration and data](/docs/configuration/environment-variables) for desktop and container paths.

#config-location
The configuration directory contains Reaparr settings, database, and logs. Desktop builds use the user's Reaparr configuration directory; Docker uses `/Config` inside the container, which should be mapped to persistent host storage. See [environment variables and paths](/docs/configuration/environment-variables).

::

## Community & Support

::faq-accordion
---
items:
  - label: How can I help with Reaparr?
    slot: how-to-help
    value: how-to-help
  - label: How can I show my appreciation?
    slot: appreciation
    value: appreciation
  - label: How can I donate to Reaparr?
    slot: donate
    value: donate
  - label: How do I report a bug or request a feature?
    slot: bug-report
    value: bug-report
  - label: Where can I find project updates?
    slot: project-status
    value: project-status
  - label: Can I hire the Reaparr developer?
    slot: hire
    value: hire
---

#how-to-help
See the [Contributing page](/docs/contributing/overview) for ways to help.

#appreciation
Bug reports, feedback, code contributions, documentation improvements, and sharing the project all help Reaparr.

- Star the [Reaparr](https://github.com/Reaparr/Reaparr) and [Docs](https://github.com/Reaparr/Docs) GitHub repositories.
- Star the [Reaparr Docker image](https://hub.docker.com/r/reaparr/reaparr/).

#donate
Sponsor the Reaparr project through [GitHub Sponsors](https://github.com/sponsors/Reaparr) or send a personal tip to Jason Landbridge on [Ko-fi](https://ko-fi.com/jasonlandbridge). The [Donate page](/donate) explains what your support helps pay for.

You can also star the GitHub repositories, contribute code or documentation, report bugs, suggest features, or join the [Discord community](https://discord.com/invite/k2KvDJbnNm).

#bug-report
- Open an issue on [Reaparr Issues](https://github.com/Reaparr/Reaparr/issues).
- Include steps to reproduce, expected and actual behavior, and relevant logs or screenshots.
- You can also discuss the issue in the [Discord community](https://discord.com/invite/k2KvDJbnNm).

#project-status
Check the [changelog](/changelog) for Stable and Dev release notes or join the [Discord community](https://discord.com/invite/k2KvDJbnNm) for project updates.

#hire
Yes. [JasonLandbridge](https://github.com/JasonLandbridge) works as a freelance Vue.js and .NET developer. Reaparr is a personal project, so client work can affect its development pace.

::
