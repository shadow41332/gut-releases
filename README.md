# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v2.apk** - Patched Orion Drift with AxPakIntegrity bypass (Frida gadget)
- **GUT-OBB-Patcher.apk** - On-device OBB patcher that injects MeiMei Client + insnared cosmetics mod paks

## Install Order (IMPORTANT)

1. **Keep the original Orion Drift installed** (do NOT uninstall it yet)
2. Install **GUT-OBB-Patcher.apk** via SideQuest/ADB
3. Run the OBB Patcher app on your Quest, it will patch the OBB in place
4. **Now uninstall** the original Orion Drift
5. Install **GUT-OrionDrift-v2.apk** via SideQuest/ADB
6. Launch Orion Drift

The OBB patcher must run while the original game is still installed because it needs access to the OBB file in the game's data directory. After patching, uninstall the original and install the modded APK.

## What's Included

### Bypass (v2)
- Disables AxPakIntegrity signature enforcement
- Corrupts integrity check strings at known binary offsets
- Nulls data pointers to enforcement strings
- Lightweight: no runtime memory scanning

### Mod Paks (in OBB Patcher)
- MeiMei Client v3 (hand menu, platforms, visual effects)
- insnared Cosmetics v0.2.2 (cosmetic unlock)

**Note:** Mod paks were built for version 96906324. The game is now 101077954. The bypass disables integrity checks so the paks should load, but if the game's asset structures changed significantly the mods may not function correctly. Testing needed.

## Package Info
- Game package: `com.AnotherAxiom.A2`
- Patcher package: `com.gut.obbpatcher`
