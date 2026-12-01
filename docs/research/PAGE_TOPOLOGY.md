# HidenCloud (`https://www.hidencloud.com/`) — Page Topology

| Order | Section | Desktop Top / Height (`1440px`) | Interaction Model | Scoped Component |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Main Navbar + Mobile Sidebar | `0px` / `104px` | Click & Hover (Services dropdown, Lang dropdown, Mobile drawer) | `HidenCloudLanding.tsx` (`.hc-root`) |
| 2 | Hero Bento Cutout + Brands Marquee | `104px` / `678px` | Static + Time-driven marquee | `HidenCloudLanding.tsx` |
| 3 | Trust Indicators + Price Banner | `822px` / `268px` | Static | `HidenCloudLanding.tsx` |
| 4 | Flexible Pricing (3 Cards + Period Switcher) | `1210px` / `1153px` | Click-driven (5 billing periods, Show More toggle, Mobile slider) | `HidenCloudLanding.tsx` |
| 5 | 40+ Famous Games Selector | `2483px` / `660px` | Click + Search input-driven (Desktop split + Mobile picker overlay) | `HidenCloudLanding.tsx` |
| 6 | Extra Features | `3223px` / `414px` | Static + Hover | `HidenCloudLanding.tsx` |
| 7 | Supports All Popular Games & Softwares | `3757px` / `388px` | Static | `HidenCloudLanding.tsx` |
| 8 | HidenCloud Trailer ("Where power meets security") | `4305px` / `308px` | Click-driven video reveal & playback | `HidenCloudLanding.tsx` |
| 9 | Frequently Asked Questions (8 items) | `4773px` / `636px` | Click-driven accordion | `HidenCloudLanding.tsx` |
| 10 | Closing Banner ("Reliable. Versatile. Scalable.") | `5569px` / `700px` | Static | `HidenCloudLanding.tsx` |
| 11 | Site Footer | `6269px` / `699px` | Static + Hover | `HidenCloudLanding.tsx` |

**Total Measured Height**: `6968px` desktop (`1440×900`), `8575px` mobile (`375×812`).
**Isolation Rule**: Every custom style is scoped strictly under `.hc-root` inside `components/sites/hidencloud/hidencloud.css` so nothing leaks into `/` or `/weirdhost`.
