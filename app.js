(function () {
  "use strict";

  var APPS = [
    {
      id: "breezemac",
      name: "BreezeMac",
      version: "v1.1.1",
      category: "utilities",
      tech: "SwiftUI · C / AppleSMC",
      platform: {
        es: "macOS 13+ · Universal (Intel + Apple Silicon)",
        en: "macOS 13+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Control gratuito de ventiladores y monitor de temperaturas AppleSMC en tiempo real con curvas térmicas personalizadas.",
        en: "Free macOS fan control & real-time AppleSMC temperature monitor with custom thermal curves and menu bar controls."
      },
      highlights: {
        es: [
          "Lectura directa de sensores AppleSMC (CPU, GPU, SSD, batería y chasis)",
          "Curvas térmicas automáticas por sensor con seguridad térmica integrada",
          "Perfiles en un clic, barra de menú en vivo, ES/EN y modo Claro/Oscuro"
        ],
        en: [
          "Direct AppleSMC sensor readings (CPU, GPU, SSD, battery & chassis)",
          "Automatic sensor-based fan curves with built-in thermal safety",
          "One-click profiles, live menu bar popover, EN/ES & Light/Dark mode"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/BreezeMac/main/docs/app-icon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/BreezeMac/main/docs/screenshots/dashboard-dark-es.png",
          caption: { es: "Panel principal — Modo Oscuro", en: "Main Dashboard — Dark Mode" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/BreezeMac/main/docs/screenshots/dashboard-light-en.png",
          caption: { es: "Panel principal — Modo Claro", en: "Main Dashboard — Light Mode" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/BreezeMac/main/docs/screenshots/fan-curve-dark.png",
          caption: { es: "Curvas térmicas por sensor", en: "Custom Sensor Thermal Curves" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/BreezeMac/main/docs/screenshots/menubar-popover.png",
          caption: { es: "Barra de menú en vivo", en: "Live Menu Bar Popover" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/BreezeMac/releases/latest/download/BreezeMac-1.1.1-Universal.dmg",
      downloadLabel: { es: "Descargar .dmg (2.9 MB)", en: "Download .dmg (2.9 MB)" },
      websiteUrl: "https://ormayjcapote.github.io/BreezeMac/",
      repoUrl: "https://github.com/ormayjcapote/BreezeMac"
    },
    {
      id: "worldtopmusic",
      name: "WorldTopMusic",
      version: "v1.0.0",
      category: "network",
      tech: "SwiftUI · AVPlayer",
      platform: {
        es: "macOS 13+ · Universal (Intel + Apple Silicon)",
        en: "macOS 13+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Explora los rankings oficiales de música de más de 29 países en tiempo real y reproduce canciones en 17 plataformas gratis o de pago.",
        en: "Explore real-time global music charts across 29+ countries and play songs instantly across 17 free & paid streaming services."
      },
      highlights: {
        es: [
          "Rankings oficiales en vivo en 29+ países con filtro por continente",
          "10 listas: Top 10/25/50, Álbumes, Videos y géneros (Pop, Latin, Rock, etc.)",
          "Vista previa de audio de 30 s integrada + Spotify, YouTube, Apple Music y más"
        ],
        en: [
          "Live official charts across 29+ countries with continent filtering",
          "10 chart types: Top 10/25/50, Albums, Videos & genres (Pop, Latin, Rock, etc.)",
          "Built-in 30s audio preview + Spotify, YouTube, Apple Music & 14 more"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/WorldTopMusic/main/Assets/AppIcon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/WorldTopMusic/main/Assets/screenshot.jpg",
          caption: { es: "Rankings musicales globales en macOS", en: "Global Music Charts on macOS" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/WorldTopMusic/releases/latest/download/WorldTopMusic-1.0.dmg",
      downloadLabel: { es: "Descargar .dmg (2.4 MB)", en: "Download .dmg (2.4 MB)" },
      websiteUrl: null,
      repoUrl: "https://github.com/ormayjcapote/WorldTopMusic"
    },
    {
      id: "netscan-local",
      name: "NetScan Local",
      version: "v2.0.0",
      category: "network",
      tech: "Python 3 · Swift macOS",
      platform: {
        es: "macOS Universal (Intel + Apple Silicon) · Win · Linux",
        en: "macOS Universal (Intel + Apple Silicon) · Win · Linux"
      },
      tagline: {
        es: "Escáner de red local (LAN y Wi-Fi) multiplataforma con descubrimiento mDNS, NetBIOS, SSDP, detección de intrusos y Wake-on-LAN.",
        en: "Cross-platform LAN & Wi-Fi network scanner with mDNS, NetBIOS, SSDP, intruder alerts, port scanning, and Wake-on-LAN."
      },
      highlights: {
        es: [
          "Descubrimiento en vivo con resolución mDNS, NetBIOS, SSDP y fabricante MAC",
          "App nativa Swift (.dmg) para macOS y paquete universal para Win/Linux",
          "Wake-on-LAN, escaneo profundo de puertos y funcionamiento 100 % local"
        ],
        en: [
          "Live device discovery with mDNS, NetBIOS, SSDP & MAC vendor lookup",
          "Native macOS Swift app (.dmg) plus zero-dependency universal bundle",
          "Wake-on-LAN, deep port scanning, and 100% local private operation"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/netscan-local/main/docs/app-icon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/netscan-local/main/docs/screenshots/macos-dark.png",
          caption: { es: "macOS Nativa — Modo Oscuro", en: "Native macOS — Dark Mode" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/netscan-local/main/docs/screenshots/macos-light.png",
          caption: { es: "macOS Nativa — Modo Claro", en: "Native macOS — Light Mode" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/netscan-local/main/docs/screenshots/deep-scan.png",
          caption: { es: "Escaneo profundo de dispositivos", en: "Deep Device Scan" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/netscan-local/releases/latest/download/NetScan_Local_v2.0.0_macOS.dmg",
      downloadLabel: { es: "macOS Universal .dmg (2.8 MB)", en: "macOS Universal .dmg (2.8 MB)" },
      secondaryDownloadUrl: "https://github.com/ormayjcapote/netscan-local/releases/latest/download/NetScan_Local_Universal.zip",
      secondaryDownloadLabel: { es: "Win/Linux .zip", en: "Win/Linux .zip" },
      websiteUrl: "https://ormayjcapote.github.io/netscan-local/",
      repoUrl: "https://github.com/ormayjcapote/netscan-local"
    },
    {
      id: "speedpulse",
      name: "SpeedPulse",
      version: "v1.0.0",
      category: "network",
      tech: "SwiftUI · Native",
      platform: {
        es: "macOS 13+ · Universal (Intel + Apple Silicon)",
        en: "macOS 13+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Test de velocidad de internet nativo y gratuito para macOS con velocímetro animado, Ping, Jitter, historial local y exportación CSV.",
        en: "100% free native macOS internet speed test app with live 250° speedometer, Download, Upload, Ping, Jitter & CSV history."
      },
      highlights: {
        es: [
          "Medición multi-hilo en tiempo real de Descarga, Subida, Ping y Jitter",
          "Detecta ISP, interfaz (Wi-Fi/Ethernet), IP pública ocultable y aptitud 4K/Gaming",
          "Historial local con exportación a CSV, ES/EN y tema Claro/Oscuro"
        ],
        en: [
          "Real-time multi-stream Download, Upload, Ping & Jitter measurement",
          "Detects ISP, interface (Wi-Fi/Ethernet), maskable IP & 4K/Gaming readiness",
          "Local test history with one-click CSV export, EN/ES & Light/Dark mode"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/SpeedPulse/main/docs/assets/icon-512.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/SpeedPulse/main/docs/assets/screenshot-dark-en.png",
          caption: { es: "Modo Oscuro — Velocímetro en vivo", en: "Dark Mode — Live Speedometer" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/SpeedPulse/main/docs/assets/screenshot-light-es.png",
          caption: { es: "Modo Claro — Español", en: "Light Mode — Spanish" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/SpeedPulse/releases/latest/download/SpeedPulse-1.0.0-macOS.dmg",
      downloadLabel: { es: "Descargar .dmg (2.6 MB)", en: "Download .dmg (2.6 MB)" },
      websiteUrl: "https://ormayjcapote.github.io/SpeedPulse/",
      repoUrl: "https://github.com/ormayjcapote/SpeedPulse"
    },
    {
      id: "cleanuninstall",
      name: "CleanUninstall",
      version: "v1.0.0",
      category: "utilities",
      tech: "SwiftUI · macOS Native",
      platform: {
        es: "macOS 13+ · Universal (Intel + Apple Silicon)",
        en: "macOS 13+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Desinstalador completo para macOS que detecta y limpia cachés, preferencias, LaunchAgents y dependencias sin dejar rastros.",
        en: "Complete macOS app uninstaller that finds and safely removes caches, preferences, LaunchAgents, and leftover traces."
      },
      highlights: {
        es: [
          "Escaneo profundo en Application Support, Caches, Containers, Preferences y Receipts",
          "Inspecciona y descarga LaunchAgents / LaunchDaemons automáticamente",
          "Protege apps críticas de macOS (SIP) y permite Papelera o borrado permanente"
        ],
        en: [
          "Deep scan across Application Support, Caches, Containers, Preferences & Receipts",
          "Inspects and automatically unloads LaunchAgents & LaunchDaemons",
          "Protects critical Apple system apps (SIP) with Trash or permanent delete"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/CleanUninstall/main/docs/images/icon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/CleanUninstall/main/docs/images/screenshot.png",
          caption: { es: "Escaneo profundo de rastros en macOS", en: "Deep Leftover Trace Scanner on macOS" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/CleanUninstall/releases/latest/download/CleanUninstall-1.0.0.dmg",
      downloadLabel: { es: "Descargar .dmg (2.3 MB)", en: "Download .dmg (2.3 MB)" },
      websiteUrl: "https://ormayjcapote.github.io/CleanUninstall/",
      repoUrl: "https://github.com/ormayjcapote/CleanUninstall"
    },
    {
      id: "intel-mac-revive",
      name: "IntelMac Revive",
      version: "v1.0.0",
      category: "utilities",
      tech: "Python 3 · Native WebView",
      platform: {
        es: "macOS 12+ · Universal (Intel + Apple Silicon)",
        en: "macOS 12+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Diagnostica, optimiza, limpia y extiende la vida útil de Macs Intel y Apple Silicon, con asistente OpenCore Legacy Patcher (OCLP).",
        en: "Diagnose, optimize, clean, and maintain Intel & Apple Silicon Macs with an integrated OpenCore Legacy Patcher (OCLP) assistant."
      },
      highlights: {
        es: [
          "Panel de salud en tiempo real: CPU Intel, RAM, SSD, batería y procesos",
          "Asistente paso a paso para OpenCore Legacy Patcher (Sonoma / Sequoia)",
          "Limpieza segura de SSD, gestor de LaunchAgents y optimización GPU Intel"
        ],
        en: [
          "Real-time health dashboard: Intel CPU, RAM, SSD, battery cycles & top processes",
          "Step-by-step OpenCore Legacy Patcher (OCLP) readiness & upgrade assistant",
          "Safe SSD cache cleanup, LaunchAgents manager & Intel GPU optimizations"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/intel-mac-revive/main/assets/icon.png",
      screenshots: [],
      downloadUrl: "https://github.com/ormayjcapote/intel-mac-revive/releases/latest/download/IntelMac-Revive-1.0.0-Universal.dmg",
      downloadLabel: { es: "Descargar .dmg (2.6 MB)", en: "Download .dmg (2.6 MB)" },
      websiteUrl: null,
      repoUrl: "https://github.com/ormayjcapote/intel-mac-revive"
    },
    {
      id: "pacman-macos",
      name: "Pac-Man 10 Niveles",
      version: "v1.1.0",
      category: "games",
      tech: "Swift · AppKit (60 FPS)",
      platform: {
        es: "macOS 12+ · Universal (Intel + Apple Silicon)",
        en: "macOS 12+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Juego arcade nativo tipo Pac-Man con 10 laberintos únicos, 4 fantasmas con IA clásica a 60 FPS y soporte bilingüe.",
        en: "Native 60 FPS Pac-Man arcade game for macOS featuring 10 unique mazes, 4 classic AI ghosts, and full EN/ES support."
      },
      highlights: {
        es: [
          "10 niveles únicos: Clásico, Corredores, Laberinto, Fortaleza, Volcán e Infinito",
          "4 fantasmas con IA auténtica (Blinky, Pinky, Inky y Clyde)",
          "Escrito 100 % en Swift + AppKit sin dependencias externas"
        ],
        en: [
          "10 handcrafted levels: Classic, Corridors, Labyrinth, Fortress, Volcano & Infinity",
          "4 classic AI ghosts (Blinky, Pinky, Inky & Clyde) with scatter/chase modes",
          "Pure Swift + AppKit running smoothly at 60 FPS with zero dependencies"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/pacman-macos/main/docs/images/icon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/pacman-macos/main/docs/images/screenshot-level1.jpg",
          caption: { es: "Nivel 1 — Clásico", en: "Level 1 — Classic" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/pacman-macos/main/docs/images/screenshot-level3.jpg",
          caption: { es: "Nivel 3 — Laberinto", en: "Level 3 — Labyrinth" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/pacman-macos/main/docs/images/screenshot-level5.jpg",
          caption: { es: "Nivel 5 — La Ciudadela", en: "Level 5 — The Citadel" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/pacman-macos/releases/latest/download/PacMan-10Niveles.dmg",
      downloadLabel: { es: "Descargar .dmg (2.3 MB)", en: "Download .dmg (2.3 MB)" },
      websiteUrl: "https://ormayjcapote.github.io/pacman-macos/",
      repoUrl: "https://github.com/ormayjcapote/pacman-macos"
    },
    {
      id: "supermariomac",
      name: "Super Mario Mac",
      version: "v1.0.0",
      category: "games",
      tech: "Swift · SpriteKit",
      platform: {
        es: "macOS 12+ · Universal (Intel + Apple Silicon)",
        en: "macOS 12+ · Universal (Intel + Apple Silicon)"
      },
      tagline: {
        es: "Plataformas retro nativo de 5 mundos con pixel-art procedural, audio 8-bit sintetizado y opciones completas de accesibilidad.",
        en: "Native 5-level retro platformer in Swift & SpriteKit with procedural pixel art, synthesized 8-bit audio, and built-in accessibility."
      },
      highlights: {
        es: [
          "5 mundos diseñados a mano desde la Pradera Verde hasta el Castillo de Lava",
          "Audio chiptune 8-bit sintetizado en tiempo real y arte pixel-art procedural",
          "Accesibilidad integrada (Alto Contraste, Modo Asistencia, VoiceOver) y ES/EN"
        ],
        en: [
          "5 handcrafted worlds from Green Meadow to Lava Castle & Boss fight",
          "Synthesized real-time 8-bit chiptune audio & procedural pixel art",
          "Built-in accessibility (High Contrast, Assist Mode, VoiceOver) & EN/ES"
        ]
      },
      icon: "https://raw.githubusercontent.com/ormayjcapote/SuperMarioMac/main/docs/assets/icon.png",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/SuperMarioMac/main/docs/assets/title_screen.png",
          caption: { es: "Pantalla de inicio", en: "Title Screen" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/SuperMarioMac/main/docs/assets/level1_meadow.png",
          caption: { es: "Nivel 1 — Pradera Verde", en: "Level 1 — Green Meadow" }
        },
        {
          url: "https://raw.githubusercontent.com/ormayjcapote/SuperMarioMac/main/docs/assets/level5_castle.png",
          caption: { es: "Nivel 5 — Castillo de Lava", en: "Level 5 — Lava Castle" }
        }
      ],
      downloadUrl: "https://github.com/ormayjcapote/SuperMarioMac/releases/latest/download/SuperMarioMac-1.0.dmg",
      downloadLabel: { es: "Descargar .dmg (2.0 MB)", en: "Download .dmg (2.0 MB)" },
      websiteUrl: "https://ormayjcapote.github.io/SuperMarioMac/",
      repoUrl: "https://github.com/ormayjcapote/SuperMarioMac"
    }
  ];

  var I18N = {
    es: {
      brand_sub: "macOS & Open Source",
      nav_apps: "Aplicaciones",
      nav_matrix: "Comparativa",
      nav_install: "Instalación",
      nav_donate: "♥ Donar",
      hero_badge: "✨ 8 Apps · Universal (Intel + Apple Silicon) · 100 % Gratuitas · ES / EN · Claro / Oscuro",
      hero_title: "Todas mis aplicaciones nativas para macOS en un solo lugar.",
      hero_sub: "Utilidades rápidas del sistema, herramientas de red, rankings musicales en tiempo real y juegos retro nativos. Sin suscripciones, sin anuncios y con código abierto.",
      btn_explore: "⬇ Explorar y descargar apps",
      btn_github: "Ver perfil en GitHub",
      btn_donate: "♥ Apoyar con PayPal",
      hero_meta: "Binarios Universales (x86_64 Intel + arm64 Apple Silicon) · Swift / SwiftUI & Python · Privacidad 100 % local",
      stat_apps: "Apps publicadas",
      stat_free: "Gratis y Open Source",
      stat_bilingual: "Interfaz bilingüe",
      stat_tracking: "Anuncios o telemetría",
      apps_title: "Catálogo unificado de aplicaciones",
      apps_sub: "Filtra por categoría, explora las capturas reales o descarga el instalador oficial directamente desde GitHub Releases.",
      cat_all: "Todas (8)",
      cat_utilities: "Utilidades macOS (3)",
      cat_network: "Red y Música (3)",
      cat_games: "Juegos (2)",
      search_placeholder: "Buscar app, función o tecnología...",
      empty_state: "No se encontraron aplicaciones con ese criterio.",
      matrix_title: "Resumen rápido y descargas directas",
      matrix_sub: "Acceso directo a la última versión estable, plataforma compatible y código fuente de cada proyecto.",
      th_app: "Aplicación",
      th_category: "Categoría",
      th_platform: "Plataforma",
      th_version: "Versión",
      th_links: "Enlaces",
      phil_title: "Diseñadas bajo una misma filosofía",
      phil_sub: "Cada aplicación comparte los mismos principios de rendimiento nativo, claridad visual y respeto por el usuario.",
      phil_1_t: "⚡ Nativas y ligeras",
      phil_1_d: "Construidas con Swift, SwiftUI, AppKit, SpriteKit o Python sin dependencias externas pesadas. Arranque instantáneo y consumo mínimo.",
      phil_2_t: "🌗 Modo Claro y Oscuro",
      phil_2_d: "Interfaces limpias inspiradas en macOS con soporte nativo para modo claro y oscuro, diseñadas para sentirse parte del sistema.",
      phil_3_t: "🌎 Bilingües (ES / EN)",
      phil_3_d: "Pensadas desde el primer día en Español e Inglés para que cualquier persona pueda usarlas sin barreras de idioma.",
      phil_4_t: "🔒 100 % Locales y Libres",
      phil_4_d: "Sin cuentas obligatorias, sin telemetría oculta y sin suscripciones. Todo el código es auditable en GitHub bajo licencia abierta.",
      install_title: "Instalación en macOS en 3 pasos",
      install_sub: "Todas las apps de macOS se distribuyen en instaladores .dmg limpios y listos para usar.",
      step_1_t: "Descarga el archivo .dmg",
      step_1_d: "Pulsa el botón de descarga de cualquier aplicación para obtener su versión más reciente desde GitHub Releases y arrastra la app a Applications.",
      step_2_t: "Primer inicio en macOS",
      step_2_d: "Al ser software independiente gratuito (sin firma pagada de Apple), la primera vez haz clic derecho → Abrir sobre la aplicación (o permítela en Ajustes → Privacidad y Seguridad).",
      step_3_t: "Disfruta sin límites",
      step_3_d: "Todas las funciones están desbloqueadas desde el primer segundo. Si alguna app te resulta útil, deja una estrella ★ en GitHub.",
      donate_title: "Apoya el desarrollo independiente ♥",
      donate_sub: "Todas estas aplicaciones son 100 % gratuitas y de código abierto. Si te ayudan en tu día a día, puedes apoyar futuros proyectos y actualizaciones con una donación voluntaria vía PayPal.",
      btn_copy: "Copiar",
      btn_copied: "¡Copiado!",
      btn_paypal: "♥ Donar con PayPal",
      footer_text: "Ormay Jimenez · 8 Aplicaciones Gratuitas y Open Source · Hecho para macOS y escritorio",
      btn_details: "Ver detalles",
      btn_website: "Sitio Web",
      btn_repo: "GitHub",
      btn_download_short: "Descargar",
      preview_zoom: "Ver capturas ↗",
      preview_info: "Ver ficha ↗",
      cat_label_utilities: "Utilidades macOS",
      cat_label_network: "Red y Música",
      cat_label_games: "Juegos"
    },
    en: {
      brand_sub: "macOS & Open Source",
      nav_apps: "Applications",
      nav_matrix: "Overview",
      nav_install: "Install",
      nav_donate: "♥ Donate",
      hero_badge: "✨ 8 Apps · Universal (Intel + Apple Silicon) · 100% Free · EN / ES · Light / Dark",
      hero_title: "All my native macOS apps, unified in one place.",
      hero_sub: "Lightweight system utilities, network tools, real-time global music charts, and native retro games. Zero subscriptions, zero ads, and open source.",
      btn_explore: "⬇ Explore & Download Apps",
      btn_github: "View GitHub Profile",
      btn_donate: "♥ Support via PayPal",
      hero_meta: "Universal Binaries (x86_64 Intel + arm64 Apple Silicon) · Swift / SwiftUI & Python · 100% local privacy",
      stat_apps: "Published Apps",
      stat_free: "Free & Open Source",
      stat_bilingual: "Bilingual UI",
      stat_tracking: "Ads or Telemetry",
      apps_title: "Unified Application Catalog",
      apps_sub: "Filter by category, inspect real screenshots, or download the official installer directly from GitHub Releases.",
      cat_all: "All (8)",
      cat_utilities: "macOS Utilities (3)",
      cat_network: "Network & Music (3)",
      cat_games: "Games (2)",
      search_placeholder: "Search app, feature, or tech...",
      empty_state: "No applications matched your search.",
      matrix_title: "Quick Comparison & Direct Downloads",
      matrix_sub: "Direct links to the latest stable release, supported platforms, and source code for every project.",
      th_app: "Application",
      th_category: "Category",
      th_platform: "Platform",
      th_version: "Version",
      th_links: "Links",
      phil_title: "Built Around One Philosophy",
      phil_sub: "Every app shares the same commitment to native speed, visual clarity, and user respect.",
      phil_1_t: "⚡ Native & Lightweight",
      phil_1_d: "Built with Swift, SwiftUI, AppKit, SpriteKit, or zero-dependency Python. Instant launch and tiny system footprint.",
      phil_2_t: "🌗 Light & Dark Mode",
      phil_2_d: "Clean macOS-inspired interfaces with full Light and Dark appearance support designed to feel right at home.",
      phil_3_t: "🌎 Bilingual (EN / ES)",
      phil_3_d: "Thoughtfully crafted in both English and Spanish from day one so anyone can jump right in.",
      phil_4_t: "🔒 100% Local & Free",
      phil_4_d: "No accounts required, no hidden telemetry, and no paywalls. Every line of code is open on GitHub.",
      install_title: "Install on macOS in 3 Steps",
      install_sub: "Every macOS app ships in a clean, ready-to-use .dmg installer.",
      step_1_t: "Download the .dmg",
      step_1_d: "Click Download on any app to grab the latest release directly from GitHub Releases, then drag the app into Applications.",
      step_2_t: "First Launch on macOS",
      step_2_d: "Because these are free indie apps without a paid Apple notarization certificate, right-click → Open the first time (or allow in System Settings → Privacy & Security).",
      step_3_t: "Enjoy Without Limits",
      step_3_d: "Every feature is unlocked from second one. If an app saves you time, consider leaving a ★ star on GitHub.",
      donate_title: "Support Indie Open-Source Development ♥",
      donate_sub: "All of these apps are 100% free and open source. If they help you every day, you can support ongoing updates and new tools with a voluntary PayPal donation.",
      btn_copy: "Copy",
      btn_copied: "Copied!",
      btn_paypal: "♥ Donate via PayPal",
      footer_text: "Ormay Jimenez · 8 Free & Open-Source Applications · Crafted for macOS & Desktop",
      btn_details: "Details",
      btn_website: "Website",
      btn_repo: "GitHub",
      btn_download_short: "Download",
      preview_zoom: "View screenshots ↗",
      preview_info: "View details ↗",
      cat_label_utilities: "macOS Utilities",
      cat_label_network: "Network & Music",
      cat_label_games: "Games"
    }
  };

  var savedLang = null;
  var savedTheme = null;
  try {
    savedLang = localStorage.getItem("ormay_apps_lang");
    savedTheme = localStorage.getItem("ormay_apps_theme");
  } catch (e) {}

  var currentLang = savedLang || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  var currentCat = "all";
  var currentQuery = "";
  var activeModalAppId = null;

  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
  }

  function getCategoryLabel(cat) {
    return t("cat_label_" + cat);
  }

  function renderDock() {
    var dock = document.getElementById("hero-dock");
    if (!dock) return;
    dock.innerHTML = APPS.map(function (app) {
      return (
        '<button type="button" class="dock-item" data-open-modal="' + app.id + '" aria-label="' + app.name + '">' +
          '<span class="dock-tooltip">' + app.name + " · " + app.version + "</span>" +
          '<img src="' + app.icon + '" alt="' + app.name + '" loading="eager" />' +
        "</button>"
      );
    }).join("");
  }

  function buildIntelMockup() {
    return (
      '<div class="native-mockup">' +
        '<div class="win-dots"><span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span></div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
          '<div>' +
            '<div style="font-weight:800;font-size:1.02rem;">IntelMac Revive · Health &amp; OCLP</div>' +
            '<div style="font-size:0.78rem;color:#9aa7bd;">Universal (Intel + Apple Silicon) · 100% Local</div>' +
          '</div>' +
          '<span class="tag">OCLP Ready</span>' +
        '</div>' +
        '<div class="mockup-metrics">' +
          '<div class="mockup-box"><div class="mockup-k">CPU / GPU</div><div class="mockup-v">Optimized</div><div class="mockup-bar"><span style="width:76%;"></span></div></div>' +
          '<div class="mockup-box"><div class="mockup-k">SSD Clean</div><div class="mockup-v">Safe Mode</div><div class="mockup-bar"><span style="width:88%;"></span></div></div>' +
          '<div class="mockup-box"><div class="mockup-k">macOS</div><div class="mockup-v">Sonoma / 15</div><div class="mockup-bar"><span style="width:94%;"></span></div></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderApps() {
    var grid = document.getElementById("apps-grid");
    var empty = document.getElementById("empty-state");
    if (!grid) return;

    var q = currentQuery.trim().toLowerCase();
    var filtered = APPS.filter(function (app) {
      if (currentCat !== "all" && app.category !== currentCat) return false;
      if (!q) return true;
      var haystack = [
        app.name,
        app.tech,
        app.version,
        app.platform[currentLang],
        app.tagline[currentLang],
        app.highlights[currentLang].join(" ")
      ].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filtered.map(function (app) {
      var hasShots = app.screenshots.length > 0;
      var previewHtml = hasShots
        ? '<img src="' + app.screenshots[0].url + '" alt="' + app.name + ' screenshot" loading="lazy" />' +
          '<span class="preview-overlay">' + t("preview_zoom") + "</span>"
        : buildIntelMockup() + '<span class="preview-overlay">' + t("preview_info") + "</span>";

      var highlightsHtml = app.highlights[currentLang].map(function (item) {
        return "<li>" + item + "</li>";
      }).join("");

      var websiteBtn = app.websiteUrl
        ? '<a class="btn-sm btn-sm-ghost" href="' + app.websiteUrl + '" target="_blank" rel="noopener">🌐 ' + t("btn_website") + "</a>"
        : "";

      var secondaryDl = app.secondaryDownloadUrl
        ? '<a class="btn-sm btn-sm-ghost" href="' + app.secondaryDownloadUrl + '">⬇ ' + app.secondaryDownloadLabel[currentLang] + "</a>"
        : "";

      return (
        '<article class="app-card" id="app-' + app.id + '">' +
          '<div class="app-card-head">' +
            '<img class="app-icon" src="' + app.icon + '" alt="' + app.name + ' icon" loading="lazy" />' +
            '<div class="app-head-info">' +
              '<div class="app-title-row">' +
                "<h3>" + app.name + "</h3>" +
                '<span class="tag">' + app.version + "</span>" +
                '<span class="tag tag-blue">' + app.tech + "</span>" +
              "</div>" +
              '<div class="app-platform">' + app.platform[currentLang] + "</div>" +
            "</div>" +
          "</div>" +
          '<p class="app-desc">' + app.tagline[currentLang] + "</p>" +
          '<div class="app-preview" data-open-modal="' + app.id + '" role="button" tabindex="0" aria-label="' + app.name + '">' +
            previewHtml +
          "</div>" +
          '<ul class="app-highlights">' + highlightsHtml + "</ul>" +
          '<div class="app-actions">' +
            '<a class="btn-sm btn-sm-primary" href="' + app.downloadUrl + '">⬇ ' + app.downloadLabel[currentLang] + "</a>" +
            secondaryDl +
            '<button type="button" class="btn-sm btn-sm-ghost" data-open-modal="' + app.id + '">' + t("btn_details") + "</button>" +
            websiteBtn +
            '<a class="btn-sm btn-sm-ghost" href="' + app.repoUrl + '" target="_blank" rel="noopener">' + t("btn_repo") + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderTable() {
    var tbody = document.getElementById("summary-tbody");
    if (!tbody) return;
    tbody.innerHTML = APPS.map(function (app) {
      var webLink = app.websiteUrl
        ? '<a href="' + app.websiteUrl + '" target="_blank" rel="noopener">' + t("btn_website") + "</a>"
        : "";
      return (
        "<tr>" +
          '<td><div class="table-app-cell"><img src="' + app.icon + '" alt="' + app.name + '" loading="lazy" /><span>' + app.name + "</span></div></td>" +
          "<td>" + getCategoryLabel(app.category) + "</td>" +
          "<td>" + app.platform[currentLang] + "</td>" +
          '<td><span class="tag">' + app.version + "</span></td>" +
          '<td><div class="table-links">' +
            '<a href="' + app.downloadUrl + '">⬇ ' + t("btn_download_short") + "</a>" +
            webLink +
            '<a href="' + app.repoUrl + '" target="_blank" rel="noopener">GitHub</a>' +
          "</div></td>" +
        "</tr>"
      );
    }).join("");
  }

  function openModal(appId) {
    var app = APPS.find(function (a) { return a.id === appId; });
    if (!app) return;
    activeModalAppId = appId;

    var modal = document.getElementById("app-modal");
    var body = document.getElementById("modal-body");

    var galleryHtml = "";
    if (app.screenshots.length > 0) {
      var thumbsHtml = app.screenshots.length > 1
        ? '<div class="modal-thumbs">' +
            app.screenshots.map(function (s, idx) {
              return (
                '<button type="button" class="modal-thumb' + (idx === 0 ? " active" : "") + '" data-shot-idx="' + idx + '">' +
                  '<img src="' + s.url + '" alt="' + s.caption[currentLang] + '" />' +
                "</button>"
              );
            }).join("") +
          "</div>"
        : "";

      galleryHtml =
        '<img id="modal-main-img" class="modal-gallery-main" src="' + app.screenshots[0].url + '" alt="' + app.screenshots[0].caption[currentLang] + '" />' +
        '<p id="modal-img-caption" style="font-size:0.84rem;color:var(--muted);margin-bottom:12px;text-align:center;">' + app.screenshots[0].caption[currentLang] + "</p>" +
        thumbsHtml;
    } else {
      galleryHtml = '<div style="height:220px;border-radius:14px;overflow:hidden;border:1px solid var(--border);margin-bottom:16px;">' + buildIntelMockup() + "</div>";
    }

    var featuresHtml = app.highlights[currentLang].map(function (item) {
      return '<div class="modal-feat">✓ ' + item + "</div>";
    }).join("");

    var webBtn = app.websiteUrl
      ? '<a class="btn-secondary" href="' + app.websiteUrl + '" target="_blank" rel="noopener">🌐 ' + t("btn_website") + "</a>"
      : "";

    var secondaryDl = app.secondaryDownloadUrl
      ? '<a class="btn-secondary" href="' + app.secondaryDownloadUrl + '">⬇ ' + app.secondaryDownloadLabel[currentLang] + "</a>"
      : "";

    body.innerHTML =
      '<div class="modal-head">' +
        '<img src="' + app.icon + '" alt="' + app.name + '" />' +
        "<div>" +
          '<div class="app-title-row"><h2 id="modal-title" style="font-size:1.5rem;">' + app.name + '</h2><span class="tag">' + app.version + '</span><span class="tag tag-blue">' + app.tech + "</span></div>" +
          '<div class="app-platform" style="margin-top:4px;">' + app.platform[currentLang] + "</div>" +
        "</div>" +
      "</div>" +
      '<p style="color:var(--muted);margin-bottom:16px;">' + app.tagline[currentLang] + "</p>" +
      galleryHtml +
      '<div class="modal-features">' + featuresHtml + "</div>" +
      '<div class="cta-row" style="justify-content:flex-start;margin-bottom:0;">' +
        '<a class="btn-primary" href="' + app.downloadUrl + '">⬇ ' + app.downloadLabel[currentLang] + "</a>" +
        secondaryDl +
        webBtn +
        '<a class="btn-secondary" href="' + app.repoUrl + '" target="_blank" rel="noopener">' + t("btn_repo") + "</a>" +
      "</div>";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    body.querySelectorAll("[data-shot-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-shot-idx"), 10);
        var shot = app.screenshots[idx];
        if (!shot) return;
        document.getElementById("modal-main-img").src = shot.url;
        document.getElementById("modal-main-img").alt = shot.caption[currentLang];
        document.getElementById("modal-img-caption").textContent = shot.caption[currentLang];
        body.querySelectorAll(".modal-thumb").forEach(function (el) { el.classList.remove("active"); });
        btn.classList.add("active");
      });
    });
  }

  function closeModal() {
    var modal = document.getElementById("app-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeModalAppId = null;
  }

  function applyLang() {
    var dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = currentLang === "es" ? "EN" : "ES";
    document.documentElement.lang = currentLang;

    renderApps();
    renderTable();
    if (activeModalAppId) {
      openModal(activeModalAppId);
    }
  }

  function syncThemeIcon() {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = isLight ? "☾" : "☀︎";
  }

  window.toggleLang = function () {
    currentLang = currentLang === "es" ? "en" : "es";
    try { localStorage.setItem("ormay_apps_lang", currentLang); } catch (e) {}
    applyLang();
  };

  window.toggleTheme = function () {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var next = isLight ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("ormay_apps_theme", next); } catch (e) {}
    syncThemeIcon();
  };

  window.copyPayPal = function (btn) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText("ormayjcapote@gmail.com").then(function () {
      btn.textContent = t("btn_copied");
      setTimeout(function () {
        btn.textContent = t("btn_copy");
      }, 2000);
    });
  };

  // Event listeners
  document.getElementById("filter-pills").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-pill");
    if (!btn) return;
    currentCat = btn.getAttribute("data-cat");
    document.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active");
    renderApps();
  });

  document.getElementById("search-input").addEventListener("input", function (e) {
    currentQuery = e.target.value || "";
    renderApps();
  });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      openModal(trigger.getAttribute("data-open-modal"));
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && activeModalAppId) {
      closeModal();
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute("data-open-modal")) {
      if (document.activeElement.tagName !== "BUTTON") {
        e.preventDefault();
        openModal(document.activeElement.getAttribute("data-open-modal"));
      }
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("app-modal").addEventListener("click", function (e) {
    if (e.target.id === "app-modal") closeModal();
  });

  renderDock();
  syncThemeIcon();
  applyLang();
})();
