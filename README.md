# GUT Releases - Orion Drift

## Orion Drift Modding Kit

### Files
- **GUT-OrionDrift-v1.apk** - Patched Orion Drift with AxPakIntegrity bypass (Frida gadget)
- **GUT-OBB-Patcher.apk** - OBB Patcher that injects MeiMei Client + insnared cosmetics mod paks

### How to use
1. Install GUT-OBB-Patcher.apk on your Quest
2. Run it - it patches the Orion Drift OBB with mod pak files
3. Uninstall the original Orion Drift
4. Install GUT-OrionDrift-v1.apk
5. Launch the game - mods should load with integrity check bypassed

### Included Mods
- **MeiMei Client v3** - Hand menu with movement, teleport, platforms, addons, terminal
- **insnared cosmetics v0.2.2** - Kiosk unlocker with 1178 cosmetic IDs

### Notes
- Every Ending mod paks not included (need to be built from source or downloaded separately)
- The integrity bypass targets AxPakIntegrityModule which checks pak signatures
- Bypass log at /data/data/com.AnotherAxiom.A2/files/gut_od.log
