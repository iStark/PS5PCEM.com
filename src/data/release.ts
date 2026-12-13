export type ReleaseAsset = {
  /** Human readable name shown on the download card. */
  label: string;
  /** File name exactly as published on the GitHub release. */
  fileName: string;
  url: string;
  /** Size in bytes, as reported by the GitHub release API. */
  size: number;
  sha256?: string;
  description: string;
  primary?: boolean;
};

export type Release = {
  version: string;
  tag: string;
  publishedAt: string;
  prerelease: boolean;
  notesUrl: string;
  releaseUrl: string;
  assets: ReleaseAsset[];
};

const TAG = "v0.3.7";

export const latestRelease: Release = {
  "version": "0.3.7",
  "tag": "v0.3.7",
  "publishedAt": "2026-12-12T21:26:48Z",
  "prerelease": false,
  "notesUrl": "https://github.com/iStark/PS5PCEM/blob/v0.3.7/docs/release-notes/v0.3.7.md",
  "releaseUrl": "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.7",
  "assets": [
    {
      "label": "Windows portable ZIP",
      "fileName": "PS5PCEM-0.3.7-windows-x64-portable.zip",
      "size": 389565719,
      "sha256": "019c30d18523596dec07b010e72f6a08e7f3456725a3f26b791c3b3d3bd2ef87",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-windows-x64-portable.zip",
      "description": "Extract and run ps5pcem.exe. Settings and saves stay beside the application.",
      "primary": true
    },
    {
      "label": "Windows per-user installer",
      "fileName": "PS5PCEM-0.3.7-windows-x64-setup.exe",
      "size": 379649728,
      "sha256": "2689fa4f53af03cbdfa7450379593770382fc3726578c3322df9a398e2cf5509",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-windows-x64-setup.exe",
      "description": "Installs for the current Windows user. No administrator rights required."
    },
    {
      "label": "Linux DEB",
      "fileName": "PS5PCEM-0.3.7-linux-x64.deb",
      "size": 13493260,
      "sha256": "af9b493ab2a570c411b369fb0f633e2e2d0665eabed2addc92dafc3379484b8a",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-linux-x64.deb",
      "description": "Native GTK 3 launcher, runner and extractor for Debian / Ubuntu."
    },
    {
      "label": "Linux RPM",
      "fileName": "PS5PCEM-0.3.7-linux-x64.rpm",
      "size": 12225817,
      "sha256": "f8278f7529494fcb6bbe5f57e6d2d8a17c95d5a50cea4c0dac9784f941919f31",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-linux-x64.rpm",
      "description": "Native GTK 3 launcher, runner and extractor for Fedora and compatible distributions."
    },
    {
      "label": "Linux Pacman",
      "fileName": "PS5PCEM-0.3.7-linux-x64.pacman",
      "size": 15729336,
      "sha256": "5237cc24d77d3e356f8c4577d7c7147200dcb6f0a42069a56123c85931d7a937",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-linux-x64.pacman",
      "description": "Native GTK 3 launcher, runner and extractor for Arch Linux. Install with pacman -U."
    },
    {
      "label": "Linux AppImage",
      "fileName": "PS5PCEM-0.3.7-linux-x64.AppImage",
      "size": 16652792,
      "sha256": "ecbfcc35eb970cdcf8cfc4e1850edf5fc465df2c3a6ed44b0e79367ded8c3352",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/PS5PCEM-0.3.7-linux-x64.AppImage",
      "description": "Executable Linux image. Requires system GTK 3, X11, PulseAudio and Vulkan libraries."
    },
    {
      "label": "SHA-256 checksums",
      "fileName": "SHA256SUMS.txt",
      "size": 597,
      "sha256": "9e00e99a0ec397c45af3e33e1e212e3c622c30c6b1e086946799cbae760225a4",
      "url": "https://github.com/iStark/PS5PCEM/releases/download/v0.3.7/SHA256SUMS.txt",
      "description": "SHA-256 hashes for all six Windows and Linux packages."
    }
  ]
};

export const releaseHighlights = [
  "A green check marks games with Vulkan cache data. Both launchers can now extract FFPFSC archives, and Linux supports generic gamepads through evdev.",
  "Max Payne gets past the gray loading screen. Vulkan fixes improve ASTRO BOT and OXIDE Room 104. The experimental Windows DirectX 12 renderer handles more startup and menu scenes.",
  "Raiden IV averaged 127.56 FPS over 1,800 frames of Stage 1-1 in one uncapped Windows run at 1080p on an RTX 3070 Ti. The slowest 60 frames averaged 87.72 FPS, so it still dips below 120 FPS.",
  "Windows x64 packages are signed and timestamped. Linux x64 packages include DEB, RPM, Pacman and AppImage."
] as const;

export const releaseHistory: {
  version: string;
  tag: string;
  publishedAt: string;
  url: string;
}[] = [
  {
    version: latestRelease.version,
    tag: TAG,
    publishedAt: latestRelease.publishedAt,
    url: latestRelease.releaseUrl,
  },
  {
    version: "0.3.6",
    tag: "v0.3.6",
    publishedAt: "2026-10-30T10:32:33Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.6",
  },
  {
    version: "0.3.5",
    tag: "v0.3.5",
    publishedAt: "2026-10-16T03:41:24Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.5",
  },
  {
    version: "0.3.4",
    tag: "v0.3.4",
    publishedAt: "2026-10-08T23:26:59Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.4",
  },
  {
    version: "0.3.3",
    tag: "v0.3.3",
    publishedAt: "2026-10-04T23:47:06Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.3",
  },
  {
    version: "0.3.2",
    tag: "v0.3.2",
    publishedAt: "2026-09-24T14:59:54Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.2",
  },
  {
    version: "0.3.1-beta.1",
    tag: "v0.3.1-beta.1",
    publishedAt: "2026-09-15T11:41:55Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.1-beta.1",
  },
  {
    version: "0.3.0-alpha.4",
    tag: "v0.3.0-alpha.4",
    publishedAt: "2026-09-08T03:47:25Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.0-alpha.4",
  },
  {
    version: "0.3.0-alpha.3",
    tag: "v0.3.0-alpha.3",
    publishedAt: "2026-09-04T19:56:27Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.0-alpha.3",
  },
  {
    version: "0.3.0-alpha.2",
    tag: "v0.3.0-alpha.2",
    publishedAt: "2026-08-25T22:57:21Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.0-alpha.2",
  },
  {
    version: "0.3.0-alpha.1",
    tag: "v0.3.0-alpha.1",
    publishedAt: "2026-08-25T22:38:22Z",
    url: "https://github.com/iStark/PS5PCEM/releases/tag/v0.3.0-alpha.1",
  },
];

export const systemRequirements = [
  {
    label: "Operating system",
    value: "Windows 10 version 2004 or newer, or Linux 5.11+ with glibc 2.31+, x86-64",
  },
  {
    label: "Graphics",
    value: "A current Vulkan 1.2-capable driver; experimental DirectX 12 is available on Windows",
  },
  {
    label: "Processor",
    value: "x86-64-v3 with AVX2, BMI2 and FMA. AVX-512 is not required.",
  },
  {
    label: "Reference test host",
    value: "NVIDIA GeForce RTX 3070 Ti — every timing on this site was measured there",
  },
  {
    label: "Game content",
    value:
      "Supplied by you. No games, firmware, keys, or system libraries are included.",
  },
] as const;

export const quickStart = [
  "Install the Windows per-user build, extract the portable ZIP, or install a Linux package.",
  "Start ps5pcem.exe on Windows, or ps5pcem / the AppImage on Linux. The launcher opens its library.",
  "Point it at a directory containing a decrypted title you are legally entitled to use.",
  "Select Launch game.",
] as const;
