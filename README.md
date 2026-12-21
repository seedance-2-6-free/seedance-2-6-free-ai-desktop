# Seedance-2-6-free-desktop

Desktop studio wrapper and TypeScript storyboard director for **ByteDance Seedance 2.6** (announced at Volcano Engine FORCE Shanghai) supporting both **Seedance 2.6 Flagship** (`native 4K` cinematic quality) and **Seedance 2.6 Flash** (`1080p` high-speed drafting). Generates **4–30 second** clips with synchronized audio and lip-sync, extensive multimodal references (images, video, audio), and seamless forward/backward clip extension across Dreamina and Volcano Ark endpoints.

<p align="center">
<img width="1280" height="720" alt="images1" src="https://github.com/user-attachments/assets/fcf0f5a2-ebcb-4597-92f7-cc2007811a67" />
<img width="802" height="382" alt="images2" src="https://github.com/user-attachments/assets/07724245-bdd9-4749-9132-5899f90f9cf0" />


## Seedance 2.6 Flagship 4K and Flash Tier Routing
- **Two-tier render planner**: routes rapid drafts to `seedance-2.6-flash` (`1080p`) and final masters to `seedance-2.6-flagship` (`native 4K`) inside [`tierPlanner.ts`](files/src/tierPlanner.ts).
- **Multimodal reference binder**: validates character, wardrobe, video-motion, and audio-sync references per shot inside [`refBinder.ts`](files/src/refBinder.ts).

<p align="center">
<img width="739" height="415" alt="images3" src="https://github.com/user-attachments/assets/932d00da-2720-470e-9036-b7ddd847a823" />
<img width="1280" height="720" alt="images4" src="https://github.com/user-attachments/assets/9376d48b-7a40-4ddc-9641-0c8d457131e2" />

## Clip Extension, Lip-Sync, and Volcano Ark Config
1. Chains 4–30s segments forward/backward with locked camera movement cues in [`clipChainer.ts`](files/src/clipChainer.ts).
2. Preview a render job manifest via `npx tsx files/src/cli.ts --tier flagship --seconds 15`.
<img width="1104" height="622" alt="images5" src="https://github.com/user-attachments/assets/321b5d17-5701-45d6-9254-7752b1c78c7e" />
