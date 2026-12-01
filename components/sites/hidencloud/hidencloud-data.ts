export const HC_ORIGIN = "https://www.hidencloud.com";

export interface HcGame {
  slug: string;
  title: string;
  image: string;
  label: string;
  contentHtml: string;
}

export interface HcPlanSpec {
  icon: string;
  label: string;
  value: string;
}

export interface HcPlan {
  id: "lite" | "standard" | "performance";
  icon: string;
  name: string;
  monthly: number;
  weekly: number;
  subtitle: string;
  featured?: boolean;
  baseSpecs: HcPlanSpec[];
  moreSpecs: HcPlanSpec[];
}

export interface HcFaq {
  question: string;
  answer: string;
}

export const HC_PLANS: HcPlan[] = [
  {
    "id": "lite",
    "icon": "/sites/hidencloud/images/lightning.svg",
    "name": "Lite",
    "monthly": 1.99,
    "weekly": 0.6,
    "subtitle": "Best for small projects",
    "baseSpecs": [
      {
        "icon": "/sites/hidencloud/images/performance.svg",
        "label": "Performance",
        "value": "Low"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "CPU",
        "value": "AMD Ryzen 5"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "CPU-Cores",
        "value": "From 1"
      },
      {
        "icon": "/sites/hidencloud/images/ram.svg",
        "label": "RAM",
        "value": "From 1GB DDR5"
      },
      {
        "icon": "/sites/hidencloud/images/storage.svg",
        "label": "Disk",
        "value": "From 10GB"
      }
    ],
    "moreSpecs": [
      {
        "icon": "/sites/hidencloud/images/swap.svg",
        "label": "SWAP",
        "value": "1GB"
      },
      {
        "icon": "/sites/hidencloud/images/backup.svg",
        "label": "Backup",
        "value": "From 10GB"
      },
      {
        "icon": "/sites/hidencloud/images/database.svg",
        "label": "Database",
        "value": "From 1"
      },
      {
        "icon": "/sites/hidencloud/images/ports.svg",
        "label": "Port",
        "value": "From 1"
      }
    ],
    "featured": false
  },
  {
    "id": "standard",
    "icon": "/sites/hidencloud/images/fire.svg",
    "name": "Standard",
    "monthly": 4.99,
    "weekly": 1.5,
    "subtitle": "Most popular plan",
    "baseSpecs": [
      {
        "icon": "/sites/hidencloud/images/performance.svg",
        "label": "Performance",
        "value": "Medium"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "CPU",
        "value": "AMD Ryzen 7"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "CPU-Cores",
        "value": "From 2"
      },
      {
        "icon": "/sites/hidencloud/images/ram.svg",
        "label": "RAM",
        "value": "From 4GB DDR5"
      },
      {
        "icon": "/sites/hidencloud/images/storage.svg",
        "label": "Disk",
        "value": "From 30GB"
      }
    ],
    "moreSpecs": [
      {
        "icon": "/sites/hidencloud/images/swap.svg",
        "label": "SWAP",
        "value": "1.5GB"
      },
      {
        "icon": "/sites/hidencloud/images/backup.svg",
        "label": "Backup",
        "value": "From 30GB"
      },
      {
        "icon": "/sites/hidencloud/images/database.svg",
        "label": "Databases",
        "value": "From 2"
      },
      {
        "icon": "/sites/hidencloud/images/ports.svg",
        "label": "Ports",
        "value": "From 2"
      }
    ],
    "featured": true
  },
  {
    "id": "performance",
    "icon": "/sites/hidencloud/images/star.svg",
    "name": "Performance",
    "monthly": 9.99,
    "weekly": 3,
    "subtitle": "Best for big projects",
    "baseSpecs": [
      {
        "icon": "/sites/hidencloud/images/performance.svg",
        "label": "Performance",
        "value": "High"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "CPU",
        "value": "AMD Ryzen 9 @5GHz"
      },
      {
        "icon": "/sites/hidencloud/images/cpu.svg",
        "label": "Dedicated-CPU-Cores",
        "value": "From 3"
      },
      {
        "icon": "/sites/hidencloud/images/ram.svg",
        "label": "RAM",
        "value": "From 6GB DDR5"
      },
      {
        "icon": "/sites/hidencloud/images/storage.svg",
        "label": "Disk",
        "value": "From 50GB"
      }
    ],
    "moreSpecs": [
      {
        "icon": "/sites/hidencloud/images/swap.svg",
        "label": "SWAP",
        "value": "2GB"
      },
      {
        "icon": "/sites/hidencloud/images/backup.svg",
        "label": "Backup",
        "value": "From 50GB"
      },
      {
        "icon": "/sites/hidencloud/images/database.svg",
        "label": "Databases",
        "value": "From 3"
      },
      {
        "icon": "/sites/hidencloud/images/ports.svg",
        "label": "Ports",
        "value": "From 3"
      }
    ],
    "featured": false
  }
];

export const HC_GAMES: HcGame[] = [
  {
    "slug": "minecraft-java",
    "title": "Minecraft",
    "image": "/sites/hidencloud/games/minecraft.png",
    "label": "Java",
    "contentHtml": "Minecraft Java Edition is compatible with various platforms like: <br> - <b>Paper</b>, <b>Spigot</b>, and <b>CraftBukkit</b> for enhanced performance. <br> - <b>BungeeCord</b> and <b>Waterfall</b> for server proxies.<br> - <b>Fabric</b>, <b>Quilt</b>, and <b>Forge</b> for mods. <br> - <b>SpongeVanilla</b> for plugins.<br> - <b>CustomJar</b> for advanced customization."
  },
  {
    "slug": "minecraft-bedrock",
    "title": "Minecraft",
    "image": "/sites/hidencloud/games/minecraft.png",
    "label": "Bedrock",
    "contentHtml": "Minecraft Bedrock Edition is compatible with:<br> - <b>Bedrock Dedicated Server (BDS)</b> for official hosting.<br> - <b>GeyserMC</b> for Java/Bedrock compatibility.<br> - <b>Proxy</b> solutions like Floodgate for multi-platform management.<br> - <b>Add‑ons</b> via the Marketplace and custom packs."
  },
  {
    "slug": "cs2",
    "title": "Counter-Strike 2",
    "image": "/sites/hidencloud/games/cs2.png",
    "label": "Tactical FPS",
    "contentHtml": "Source 2 competitive shooter on HidenCloud CS2 servers. 128-tick capable, anti-DDoS, low ping."
  },
  {
    "slug": "ark-survival-ascended",
    "title": "ARK",
    "image": "/sites/hidencloud/games/ark-asa.png",
    "label": "Survival Ascended",
    "contentHtml": "Conquer prehistoric worlds reborn in Unreal Engine 5. Next-gen ARK hosting on HidenCloud — fast, stable, anti-DDoS."
  },
  {
    "slug": "rust",
    "title": "Rust",
    "image": "/sites/hidencloud/games/rust.png",
    "label": "Standalone",
    "contentHtml": "Rust is compatible with:<br> - <b>Oxide (uMod)</b> for plugins.<br> - <b>RustAdmin</b> for remote administration.<br> - <b>Rust:IO</b> for interactive maps.<br> - <b>Custom Config</b> for advanced settings."
  },
  {
    "slug": "palworld",
    "title": "Palworld",
    "image": "/sites/hidencloud/games/palworld.png",
    "label": "Steam",
    "contentHtml": "Palworld supports:<br> - <b>Steam Workshop</b> for future mods.<br> - <b>Dedicated Server</b> optimization.<br> - <b>Advanced Config</b> via YAML files.<br> - <b>DDoS Protection</b> built‑in."
  },
  {
    "slug": "ark-survival-evolved",
    "title": "ARK",
    "image": "/sites/hidencloud/games/ark.png",
    "label": "Survival Evolved",
    "contentHtml": "ARK: Survival Evolved supports:<br> - <b>ARK Server Manager</b> for deployment.<br> - <b>BattleMetrics</b> for player tracking.<br> - <b>ARKMods</b> for custom mods.<br> - <b>Proxy</b> solutions for multi-instance setups."
  },
  {
    "slug": "dayz",
    "title": "DayZ",
    "image": "/sites/hidencloud/games/dayz.png",
    "label": "Survival",
    "contentHtml": "Endure Chernarus on HidenCloud DayZ servers. Mods, persistence and hardcore survival at top performance."
  },
  {
    "slug": "valheim",
    "title": "Valheim",
    "image": "/sites/hidencloud/games/valheim.png",
    "label": "Steam",
    "contentHtml": "Valheim supports:<br> - <b>BepInEx</b> for mods.<br> - <b>valheim-server-tools</b> for administration.<br> - <b>Scheduled Backups</b>.<br> - <b>Proxy</b> for multi-instance hosting."
  },
  {
    "slug": "terraria",
    "title": "Terraria",
    "image": "/sites/hidencloud/games/terraria.png",
    "label": "Steam",
    "contentHtml": "Terraria supports:<br> - <b>TShock</b> for plugins.<br> - <b>tModLoader</b> for mods.<br> - <b>Multi-world</b> support.<br> - <b>Automated Backups</b>."
  },
  {
    "slug": "sons-of-the-forest",
    "title": "Sons of The Forest",
    "image": "/sites/hidencloud/games/sons-of-the-forest.png",
    "label": "Survival",
    "contentHtml": "Continue The Forest saga. Reliable co-op survival servers powered by HidenCloud."
  },
  {
    "slug": "the-forest",
    "title": "The Forest",
    "image": "/sites/hidencloud/games/theforest.png",
    "label": "Standalone",
    "contentHtml": "The Forest supports:<br> - <b>ForestMP</b> for multiplayer.<br> - <b>CustomConfig</b> for server settings.<br> - <b>Automatic Backups</b> built‑in.<br> - <b>DDoS Protection</b> included."
  },
  {
    "slug": "enshrouded",
    "title": "Enshrouded",
    "image": "/sites/hidencloud/games/enshrouded.png",
    "label": "Voxel RPG",
    "contentHtml": "Co-op survival voxel RPG. Build, fight and explore on HidenCloud Enshrouded hardware."
  },
  {
    "slug": "v-rising",
    "title": "V Rising",
    "image": "/sites/hidencloud/games/v-rising.png",
    "label": "Vampires",
    "contentHtml": "Build your vampire castle and reign the night on HidenCloud V Rising servers."
  },
  {
    "slug": "7-days-to-die",
    "title": "7 Days To Die",
    "image": "/sites/hidencloud/games/7daystodie.png",
    "label": "Standalone",
    "contentHtml": "7 Days To Die offers:<br> - <b>7d2d Mod Launcher</b> for mods.<br> - <b>ServerTools</b> for administration.<br> - <b>Proxy</b> for multi-instance hosting.<br> - <b>Automated Backups</b> on schedule."
  },
  {
    "slug": "squad",
    "title": "Squad",
    "image": "/sites/hidencloud/games/squad.png",
    "label": "Milsim",
    "contentHtml": "Coordinated 50v50 modern combat on HidenCloud Squad servers. Crisp tickrate and low-latency hosting."
  },
  {
    "slug": "arma-reforger",
    "title": "ARMA Reforger",
    "image": "/sites/hidencloud/games/arma-reforger.png",
    "label": "Milsim",
    "contentHtml": "Tactical milsim reborn on Enfusion engine. HidenCloud ARMA Reforger servers ready for community ops."
  },
  {
    "slug": "conan-exiles",
    "title": "Conan Exiles",
    "image": "/sites/hidencloud/games/conan-exiles.png",
    "label": "Survival",
    "contentHtml": "Conan Exiles supports:<br> - <b>Mods via Steam Workshop</b>.<br> - <b>Dedicated Server</b>.<br> - <b>Admin Tools</b>.<br> - <b>Exiled Lands & Isle of Siptah</b> expansions."
  },
  {
    "slug": "fivem",
    "title": "FiveM",
    "image": "/sites/hidencloud/games/fivem.png",
    "label": "GTA V",
    "contentHtml": "FiveM works with:<br> - <b>Cfx.re Framework</b> for Lua/JS scripting.<br> - <b>EssentialMode</b> and <b>ESX</b> for economy and roleplay.<br> - <b>vMenu</b> for server administration.<br> - <b>Proxy</b> for multi-server failover."
  },
  {
    "slug": "garrys-mod",
    "title": "Garry&#039;s Mod",
    "image": "/sites/hidencloud/games/garrysmod.png",
    "label": "Steam",
    "contentHtml": "Garry’s Mod supports:<br> - <b>ULX</b> for permissions management.<br> - <b>DarkRP</b> for roleplay servers.<br> - <b>AdvDupe2</b> for object backups.<br> - <b>SourceMod</b> for advanced plugins."
  },
  {
    "slug": "team-fortress-2",
    "title": "Team Fortress 2",
    "image": "/sites/hidencloud/games/tf2.png",
    "label": "Steam",
    "contentHtml": "TF2 is compatible with:<br> - <b>MetaMod</b> and <b>SourceMod</b> for plugins.<br> - <b>TF2Maps.net</b> for custom maps.<br> - <b>VAC</b> and integrated anti-cheat.<br> - <b>Proxy</b> for load balancing."
  },
  {
    "slug": "mordhau",
    "title": "Mordhau",
    "image": "/sites/hidencloud/games/mordhau.png",
    "label": "Medieval PvP",
    "contentHtml": "Medieval melee at full tickrate on HidenCloud Mordhau servers. Slash, parry and conquer the battlefield."
  },
  {
    "slug": "beam-mp",
    "title": "BeamMP",
    "image": "/sites/hidencloud/games/beam-mp.png",
    "label": "BeamNG Multiplayer",
    "contentHtml": "Soft-body multiplayer mayhem on HidenCloud BeamMP servers. Drive, crash and rebuild with your friends."
  },
  {
    "slug": "bannerlord",
    "title": "Mount and Blade II",
    "image": "/sites/hidencloud/games/bannerlord.png",
    "label": "Bannerlord",
    "contentHtml": "Lead armies in Calradia on HidenCloud Bannerlord servers. Co-op campaigns and PvP battles, no lag spikes."
  },
  {
    "slug": "dont-starve-together",
    "title": "Don&#039;t Starve Together",
    "image": "/sites/hidencloud/games/dont-starve-together.png",
    "label": "Co-op Survival",
    "contentHtml": "Hardcore survival co-op on HidenCloud Don't Starve Together servers. Caves, seasons and bosses await."
  },
  {
    "slug": "core-keeper",
    "title": "Core Keeper",
    "image": "/sites/hidencloud/games/core-keeper.png",
    "label": "Co-op Adventure",
    "contentHtml": "Co-op pixel survival adventures on HidenCloud Core Keeper servers. Up to 8 players, no lag."
  },
  {
    "slug": "soulmask",
    "title": "Soulmask",
    "image": "/sites/hidencloud/games/soulmask.png",
    "label": "Tribal Survival",
    "contentHtml": "Tame tribes and survive on HidenCloud Soulmask servers. High-performance NPC-heavy worlds."
  },
  {
    "slug": "foundry",
    "title": "Foundry",
    "image": "/sites/hidencloud/games/foundry.png",
    "label": "Automation",
    "contentHtml": "Co-op factory game on HidenCloud Foundry servers. Industry building with smooth performance."
  },
  {
    "slug": "path-of-titans",
    "title": "Path of Titans",
    "image": "/sites/hidencloud/games/path-of-titans.png",
    "label": "Dinosaurs",
    "contentHtml": "Lead a dinosaur pack on HidenCloud Path of Titans servers. Cross-platform, low ping."
  },
  {
    "slug": "multi-theft-auto",
    "title": "Multi Theft Auto",
    "image": "/sites/hidencloud/games/multi-theft-auto.png",
    "label": "GTA Multiplayer",
    "contentHtml": "Multi Theft Auto supports:<br> - <b>Custom Servers</b>.<br> - <b>LUA Scripting</b>.<br> - <b>Mods & Resources</b>.<br> - <b>Built-in Map Editor</b>."
  },
  {
    "slug": "assetto-corsa",
    "title": "Assetto Corsa",
    "image": "/sites/hidencloud/games/assetto-corsa.png",
    "label": "Racing Sim",
    "contentHtml": "Assetto Corsa est compatible avec :<br> - <b>Content Manager</b> pour la gestion avancée du jeu et des serveurs.<br> - <b>Custom Shaders Patch (CSP)</b> pour des améliorations graphiques et techniques.<br> - <b>Sol</b> pour les effets météorologiques et cycles jour/nuit.<br> - <b>Server Manager</b> pour l'hébergement et la configuration de serveurs dédiés."
  },
  {
    "slug": "space-engineers",
    "title": "Space Engineers",
    "image": "/sites/hidencloud/games/space-engineers.png",
    "label": "Sandbox",
    "contentHtml": "Build, mine and conquer space on HidenCloud Space Engineers servers. Persistent worlds, smooth physics."
  },
  {
    "slug": "among-us",
    "title": "Among Us",
    "image": "/sites/hidencloud/games/amongus.png",
    "label": "Steam",
    "contentHtml": "Among Us works with:<br> - <b>Impostor Mods</b>.<br> - <b>ServerAPI</b> for customization.<br> - <b>Regular Backups</b>.<br> - <b>Built‑in Web Console</b>."
  },
  {
    "slug": "satisfactory",
    "title": "Satisfactory",
    "image": "/sites/hidencloud/games/satisfactory.png",
    "label": "Epic",
    "contentHtml": "Satisfactory supports:<br> - <b>Awesome Mod Loader</b>.<br> - <b>Dedicated Server Manager</b>.<br> - <b>Scheduled Backups</b>.<br> - <b>Proxy</b> for multi-server setups."
  },
  {
    "slug": "vintage-story",
    "title": "Vintage Story",
    "image": "/sites/hidencloud/games/vintage-story.png",
    "label": "Sandbox",
    "contentHtml": "Survival sandbox with depth and mods on HidenCloud Vintage Story servers. Reliable, low-latency hosting."
  },
  {
    "slug": "scpsl",
    "title": "SCP",
    "image": "/sites/hidencloud/games/scpsl.png",
    "label": "Secret Laboratory",
    "contentHtml": "Containment breach co-op horror. SCP:SL servers on HidenCloud with low latency and zero downtime."
  },
  {
    "slug": "factorio",
    "title": "Factorio",
    "image": "/sites/hidencloud/games/factorio.png",
    "label": "Automation",
    "contentHtml": "Build sprawling factories on HidenCloud Factorio servers. Smooth tickrate, persistent worlds, ready for mods."
  },
  {
    "slug": "hytale",
    "title": "Hytale",
    "image": "/sites/hidencloud/games/hytale.png",
    "label": "Adventure",
    "contentHtml": "Hytale supports:<br> - Official <b>Dedicated Server</b>.<br> - <b>Mods</b> and custom content.<br> - Built-in <b>creation tools</b>.<br> - <b>Procedural worlds</b> and epic adventures."
  },
  {
    "slug": "unturned",
    "title": "Unturned",
    "image": "/sites/hidencloud/games/unturned.png",
    "label": "Steam",
    "contentHtml": "Unturned is compatible with:<br> - <b>RocketMod</b> & <b>OpenMod</b>.<br> - <b>uMod</b> for plugins.<br> - <b>Automated Backups</b>.<br> - <b>Built‑in Web Console</b>."
  },
  {
    "slug": "insurgency",
    "title": "Insurgency",
    "image": "/sites/hidencloud/games/insurgency.webp",
    "label": "Steam",
    "contentHtml": "Insurgency supports:<br> - <b>Insurgency Mod Tools</b>.<br> - <b>MetaMod</b> & <b>SourceMod</b>.<br> - <b>VAC</b> anti-cheat.<br> - <b>Proxy</b> for load balancing."
  },
  {
    "slug": "custom-source-engine-game",
    "title": "Custom Source Engine Game",
    "image": "/sites/hidencloud/games/sourcengine.png",
    "label": "Source",
    "contentHtml": "Custom Source game supports:<br> - <b>MetaMod</b> & <b>SourceMod</b>.<br> - <b>Proxy</b> for multi-server setups.<br> - <b>Config</b> in YAML/JSON.<br> - <b>Automated Backups</b> and snapshots."
  },
  {
    "slug": "counter-strike-global-offensive",
    "title": "Counter-Strike",
    "image": "/sites/hidencloud/games/csgo.png",
    "label": "Global Offensive",
    "contentHtml": "CS:GO works with:<br> - <b>MetaMod</b> and <b>SourceMod</b> for plugins.<br> - <b>VAC</b> anti-cheat.<br> - <b>Automatic Mapcycle</b>.<br> - <b>Proxy</b> for load balancing."
  },
  {
    "slug": "minecraft-pocketmine-mp",
    "title": "Minecraft",
    "image": "/sites/hidencloud/games/minecraft.png",
    "label": "PocketMine-MP",
    "contentHtml": "PocketMine-MP is compatible with:<br> - <b>Plugins</b> via PEPM.<br> - <b>Multi-world</b> support.<br> - <b>Automated Backups</b>.<br> - <b>Built‑in Web Console</b>."
  }
];

export const HC_FAQS: HcFaq[] = [
  {
    "question": "What is Cloudy AI and is it included with my plan?",
    "answer": "Cloudy AI is our built-in intelligent assistant included with every plan at no extra cost. It can automatically diagnose and fix server crashes, install plugins and mods, optimize your server performance, manage files and configurations, and answer any question about your server instantly. Just click the AI Assistant button in your control panel to get started."
  },
  {
    "question": "What games does HidenCloud support for server hosting?",
    "answer": "We support over 40 games including Minecraft (Java, Bedrock, PocketMine-MP), Rust, ARK: Survival Evolved, FiveM, Garry's Mod, Counter-Strike: GO, Team Fortress 2, Palworld, Valheim, Terraria, and many more. Check our full game list for complete compatibility."
  },
  {
    "question": "How quickly can I deploy a game server?",
    "answer": "Game servers are deployed instantly within seconds of purchase. Once payment is confirmed, you'll receive access credentials and can start configuring your server immediately through our intuitive control panel."
  },
  {
    "question": "Can I install mods and plugins on my game server?",
    "answer": "Yes! Our game servers support popular modding frameworks like Paper, Spigot, Forge, Fabric for Minecraft, Oxide for Rust, SourceMod for Source games, and many others. You have full control to customize your server experience."
  },
  {
    "question": "What kind of performance can I expect from game servers?",
    "answer": "Our game servers run on high-performance hardware with low latency, DDoS protection, and 24/7 uptime. We use enterprise-grade SSDs, powerful CPUs, and global network infrastructure to ensure smooth gameplay for your players."
  },
  {
    "question": "Do you provide automatic backups for game servers?",
    "answer": "Yes, we perform regular automatic backups of your game server data. However, we also recommend creating your own backups before major changes. You can easily restore from backups through the control panel if needed."
  },
  {
    "question": "Can I upgrade or downgrade my game server plan?",
    "answer": "Absolutely! You can upgrade your server resources at any time to accommodate more players or better performance. For downgrades, contact our support team and we'll help you transition smoothly while preserving your data."
  },
  {
    "question": "What are the hardware specifications of your game servers?",
    "answer": "Our game servers run on enterprise-grade hardware featuring high-performance CPUs (AMD Ryzen 5, 7 and 9), fast DDR4/DDR5 RAM, NVMe SSD storage, and 10Gbps network connections. All servers include DDoS protection and are optimized for low latency gaming."
  }
];

export const HC_POPULAR_LINKS = [
  {
    "href": "https://www.hidencloud.com/service/minecraft-hosting",
    "label": "Minecraft Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/ark-server-hosting",
    "label": "ARK Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/rust-server-hosting",
    "label": "Rust Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/csgo-server-hosting",
    "label": "CS:GO/CS2 Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/satisfactory-server-hosting",
    "label": "Satisfactory Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/tf2-server-hosting",
    "label": "TF2 Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/7-days-to-die-hosting",
    "label": "7 Days to Die Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/palworld-server-hosting",
    "label": "Palworld Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/valheim-server-hosting",
    "label": "Valheim Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/terraria-server-hosting",
    "label": "Terraria Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/unturned-server-hosting",
    "label": "Unturned Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/gmod-server-hosting",
    "label": "Garry's Mod Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/conan-exiles-hosting",
    "label": "Conan Exiles Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/fivem-server-hosting",
    "label": "FiveM Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/project-zomboid-hosting",
    "label": "Project Zomboid Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/discord-hosting",
    "label": "Discord Bot Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/python-hosting",
    "label": "Python Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/node-hosting",
    "label": "Node.js Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/free-discord-hosting",
    "label": "Free Discord Bot Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/free-minecraft-hosting",
    "label": "Free Minecraft Server Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/free-python-hosting",
    "label": "Free Python Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/free-node-hosting",
    "label": "Free Node.js Hosting"
  },
  {
    "href": "https://www.hidencloud.com/service/hytale-server-hosting",
    "label": "Hytale Server Hosting"
  }
] as const;

export const HC_BRANDS = [
  { name: "Microsoft Azure", src: "/sites/hidencloud/brands/azure.png" },
  { name: "Hetzner", src: "/sites/hidencloud/brands/hetzner.png" },
  { name: "AWS", src: "/sites/hidencloud/brands/aws.png" },
  { name: "OVHcloud", src: "/sites/hidencloud/brands/ovh.png" },
  { name: "Tebex", src: "/sites/hidencloud/brands/tebex.png" },
  { name: "Cloudflare", src: "/sites/hidencloud/brands/cloud.png" },
] as const;

export const HC_LANGUAGES = [
  { code: "EN", name: "English", flag: "/sites/hidencloud/flags/us.svg", href: "/hidencloud" },
  { code: "ES", name: "Español", flag: "/sites/hidencloud/flags/es.svg", href: "https://www.hidencloud.com/es" },
  { code: "FR", name: "Français", flag: "/sites/hidencloud/flags/fr.svg", href: "https://www.hidencloud.com/fr" },
  { code: "CA", name: "Català", flag: "/sites/hidencloud/flags/es-ct.svg", href: "https://www.hidencloud.com/ca" },
  { code: "DE", name: "Deutsch", flag: "/sites/hidencloud/flags/de.svg", href: "https://www.hidencloud.com/de" },
] as const;

export const HC_SERVICE_TABS = [
  { label: "Game Server", href: "/hidencloud", active: true },
  { label: "Web Hosting", href: "https://www.hidencloud.com/service/web-hosting" },
  { label: "VPS", href: "https://www.hidencloud.com/service/vps" },
  { label: "FlexVPS", prefixPrimary: "Flex", suffix: "VPS", href: "https://www.hidencloud.com/service/flex-vps" },
  { label: "Bot", href: "https://www.hidencloud.com/service/bot-hosting" },
  { label: "Software", href: "https://www.hidencloud.com/service/software" },
  { label: "Free", highlightGreen: true, href: "https://www.hidencloud.com/service/free-server" },
  { label: "Other Services", hasIcon: true, href: "https://dash.hidencloud.com/store" },
] as const;
