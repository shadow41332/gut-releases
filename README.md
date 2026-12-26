# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v2.apk** - Patched Orion Drift with AxPakIntegrity bypass (Frida gadget)

## Install (bypass only, no mod paks)

1. Uninstall the original Orion Drift
2. Install **GUT-OrionDrift-v2.apk** via SideQuest/ADB
3. Launch Orion Drift

The bypass disables AxPakIntegrity signature enforcement so the game loads without integrity checks. This is the foundation for future mod pak injection.

## What's Included

### Bypass (v2)
- Disables AxPakIntegrity signature enforcement
- Corrupts integrity check strings at known binary offsets
- Nulls data pointers to enforcement strings
- Lightweight: no runtime memory scanning

## Status
- Bypass: working
- Mod paks: need rebuilding for version 101077954 (old version 96906324 paks cause infinite loading)
- OBB patcher: removed until compatible mod paks are ready

## Package Info
- Game package: `com.AnotherAxiom.A2`
