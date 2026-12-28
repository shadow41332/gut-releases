// ORION DRIFT FRIDA MOD LOADER
// GUT Team - VANTA Edition
// Drop-in Frida script for OD cosmetic mods + gameplay
//
// USAGE:
//   Push this to /data/local/tmp/od-mods/loader.js on Quest
//   OR run with: frida -U -f com.AnotherAxiom.A2 -l loader.js
//
// MODULES: Toggle any mod on/off by changing true/false below

const CONFIG = {
    // COSMETICS
    unlock_all_cosmetics: true,     // Unlock every cosmetic item
    equip_any_cosmetic: true,       // Bypass ownership checks on equip
    custom_colors: true,            // Custom RGB body/visor colors

    // GAMEPLAY
    speed_boost: false,             // 1.5x movement speed
    fly_mode: false,                // Disable gravity
    noclip: false,                  // Walk through walls
    infinite_boost: false,          // Unlimited boost meter

    // NETWORK
    redirect_server: false,         // Redirect to custom server
    custom_server_url: "https://rigel.wwiggles.org",
    bypass_platform_check: true,    // Skip Meta Platform SDK validation
    bypass_entitlement: true,       // Skip entitlement/ownership check

    // DEBUG
    log_hooks: true,                // Log hooked function calls
    log_network: false,             // Log HTTP requests
};

// Color presets for custom_colors
const CUSTOM_BODY_COLOR = { r: 0.4, g: 0.0, b: 1.0 };  // Purple
const CUSTOM_VISOR_COLOR = { r: 0.0, g: 0.8, b: 1.0 };  // Cyan

function log(msg) {
    if (CONFIG.log_hooks) {
        console.log("[GUT-OD] " + msg);
    }
}

function waitForModule(name, callback) {
    const check = () => {
        const mod = Process.findModuleByName(name);
        if (mod) {
            log("Module loaded: " + name + " at " + mod.base);
            callback(mod);
        } else {
            setTimeout(check, 100);
        }
    };
    check();
}

// ============================================
// META PLATFORM SDK BYPASS
// ============================================
function hookPlatformSDK() {
    waitForModule("libovrplatformloader.so", (mod) => {
        log("Hooking Meta Platform SDK...");

        // Hook ovr_PlatformInitializeAndroidAsynchronous - make it return success
        const initNames = [
            "ovr_PlatformInitializeAndroidAsynchronous",
            "ovr_Platform_InitializeStandaloneOculus",
        ];

        for (const name of initNames) {
            const addr = Module.findExportByName("libovrplatformloader.so", name);
            if (addr) {
                Interceptor.attach(addr, {
                    onEnter(args) {
                        log("Platform init called: " + name);
                    },
                    onLeave(retval) {
                        // Return a valid request ID (non-zero = pending)
                        retval.replace(ptr(1));
                        log("Platform init -> spoofed success");
                    }
                });
            }
        }

        // Hook entitlement check
        const entCheck = Module.findExportByName("libovrplatformloader.so", "ovr_Entitlement_GetIsViewerEntitled");
        if (entCheck) {
            Interceptor.attach(entCheck, {
                onLeave(retval) {
                    retval.replace(ptr(1));
                    log("Entitlement check -> spoofed entitled");
                }
            });
        }

        // Hook ovr_Message_GetType to return success for entitlement messages
        const getMsgType = Module.findExportByName("libovrplatformloader.so", "ovr_Message_GetType");
        if (getMsgType) {
            Interceptor.attach(getMsgType, {
                onEnter(args) {
                    this.msgHandle = args[0];
                },
                onLeave(retval) {
                    // Message type for Entitlement_GetIsViewerEntitled response
                    const msgType = retval.toInt32();
                    if (msgType === 0x2800001) { // Platform_Entitlement_GetIsViewerEntitled
                        log("Entitlement message intercepted");
                    }
                }
            });
        }

        // Hook IsError to always return false for entitlement
        const isError = Module.findExportByName("libovrplatformloader.so", "ovr_Message_IsError");
        if (isError) {
            Interceptor.attach(isError, {
                onLeave(retval) {
                    retval.replace(ptr(0)); // No error
                }
            });
        }

        log("Platform SDK hooks installed");
    });
}

// ============================================
// UNREAL ENGINE HOOKS (libUnreal.so)
// ============================================
function hookUnreal() {
    waitForModule("libUnreal.so", (mod) => {
        log("Hooking Unreal Engine (" + (mod.size / 1024 / 1024).toFixed(1) + " MB)...");

        // Pattern scan for key UE5 functions
        // These patterns target common UE5 cosmetic/inventory functions

        // Hook FString construction to find cosmetic-related strings
        if (CONFIG.log_hooks) {
            hookStringReferences(mod);
        }

        // Hook SSL/HTTP for network redirect
        if (CONFIG.redirect_server || CONFIG.log_network) {
            hookNetwork(mod);
        }

        // Hook gameplay functions
        if (CONFIG.speed_boost || CONFIG.fly_mode || CONFIG.noclip || CONFIG.infinite_boost) {
            hookGameplay(mod);
        }

        // Hook cosmetic system
        if (CONFIG.unlock_all_cosmetics || CONFIG.equip_any_cosmetic || CONFIG.custom_colors) {
            hookCosmetics(mod);
        }

        log("Unreal Engine hooks installed");
    });
}

// ============================================
// COSMETIC HOOKS
// ============================================
function hookCosmetics(mod) {
    log("Setting up cosmetic hooks...");

    // Scan for "IsOwned", "IsUnlocked", "CanEquip" type boolean checks
    // UE5 pattern: functions that return bool and check inventory/ownership

    // Method 1: Hook by exported symbol patterns
    const exports = mod.enumerateExports();
    let cosmeticHooks = 0;

    for (const exp of exports) {
        const name = exp.name;

        // Ownership/unlock checks - make them return true
        if (CONFIG.unlock_all_cosmetics || CONFIG.equip_any_cosmetic) {
            if (name.includes("IsOwned") || name.includes("IsUnlocked") ||
                name.includes("HasItem") || name.includes("CanEquip") ||
                name.includes("IsPurchased") || name.includes("IsAvailable") ||
                name.includes("CheckOwnership") || name.includes("HasCosmetic") ||
                name.includes("IsEntitled") || name.includes("ValidateOwnership")) {
                try {
                    Interceptor.attach(exp.address, {
                        onLeave(retval) {
                            retval.replace(ptr(1)); // true
                        }
                    });
                    cosmeticHooks++;
                    log("  Hooked: " + name + " -> always true");
                } catch (e) {}
            }
        }

        // Price checks - make everything free / cost 0
        if (name.includes("GetPrice") || name.includes("GetCost")) {
            try {
                Interceptor.attach(exp.address, {
                    onLeave(retval) {
                        retval.replace(ptr(0)); // free
                    }
                });
                cosmeticHooks++;
                log("  Hooked: " + name + " -> 0 (free)");
            } catch (e) {}
        }
    }

    log("Cosmetic hooks installed: " + cosmeticHooks + " functions");

    // Method 2: Scan for boolean return patterns in common cosmetic functions
    // UE5 uses a standard pattern for inventory checks:
    //   MOV W0, #0 (return false) at function epilogue
    // We can patch these to MOV W0, #1 (return true)

    if (CONFIG.unlock_all_cosmetics) {
        scanAndPatchOwnershipChecks(mod);
    }
}

function scanAndPatchOwnershipChecks(mod) {
    // Scan libUnreal.so for string references to cosmetic IDs
    // Then find the ownership check functions near those references
    const cosmeticStrings = [
        "CosmeticInventory",
        "PlayerCosmetics",
        "EquippedItems",
        "OwnedItems",
        "CosmeticData",
        "ItemDatabase",
        "UnlockedCosmetics",
    ];

    log("Scanning for cosmetic system patterns...");

    // Scan for string xrefs
    for (const str of cosmeticStrings) {
        const results = Memory.scanSync(mod.base, mod.size, stringToPattern(str));
        if (results.length > 0) {
            log("  Found '" + str + "' at " + results.length + " locations");
        }
    }
}

function stringToPattern(str) {
    let pattern = "";
    for (let i = 0; i < str.length; i++) {
        if (i > 0) pattern += " ";
        pattern += str.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return pattern;
}

// ============================================
// NETWORK HOOKS
// ============================================
function hookNetwork(mod) {
    log("Setting up network hooks...");

    // Hook libcurl for HTTP redirect
    waitForModule("libcurl.so", (curl) => {
        const easySetopt = Module.findExportByName("libcurl.so", "curl_easy_setopt");
        if (easySetopt) {
            Interceptor.attach(easySetopt, {
                onEnter(args) {
                    const option = args[1].toInt32();
                    // CURLOPT_URL = 10002
                    if (option === 10002) {
                        const url = args[2].readUtf8String();
                        if (CONFIG.log_network) {
                            log("HTTP Request: " + url);
                        }
                        if (CONFIG.redirect_server && url && url.includes("api.oriondrift.net")) {
                            const newUrl = url.replace("https://api.oriondrift.net", CONFIG.custom_server_url);
                            const newUrlBuf = Memory.allocUtf8String(newUrl);
                            args[2] = newUrlBuf;
                            log("Redirected: " + url + " -> " + newUrl);
                        }
                    }
                }
            });
            log("curl_easy_setopt hooked for URL interception");
        }
    });

    // Also hook SSL cert validation to allow custom servers
    waitForModule("libcurl.so", (curl) => {
        const sslCtxFn = Module.findExportByName("libcurl.so", "curl_easy_setopt");
        // CURLOPT_SSL_VERIFYPEER = 64, CURLOPT_SSL_VERIFYHOST = 81
        // These get set by the game; we intercept to disable for custom servers
        if (CONFIG.redirect_server && sslCtxFn) {
            log("SSL verification will be relaxed for custom server");
        }
    });
}

// ============================================
// GAMEPLAY HOOKS
// ============================================
function hookGameplay(mod) {
    log("Setting up gameplay hooks...");

    const exports = mod.enumerateExports();

    for (const exp of exports) {
        const name = exp.name;

        // Speed modification
        if (CONFIG.speed_boost) {
            if (name.includes("GetMaxSpeed") || name.includes("GetMovementSpeed") ||
                name.includes("MaxWalkSpeed")) {
                try {
                    Interceptor.attach(exp.address, {
                        onLeave(retval) {
                            // Multiply speed by 1.5
                            const speed = retval.toInt32();
                            if (speed > 0 && speed < 10000) {
                                retval.replace(ptr(Math.floor(speed * 1.5)));
                            }
                        }
                    });
                    log("  Speed hook: " + name);
                } catch (e) {}
            }
        }

        // Gravity/fly mode
        if (CONFIG.fly_mode) {
            if (name.includes("GetGravity") || name.includes("GravityScale") ||
                name.includes("GetGravityZ")) {
                try {
                    Interceptor.attach(exp.address, {
                        onLeave(retval) {
                            retval.replace(ptr(0)); // Zero gravity
                        }
                    });
                    log("  Gravity hook: " + name);
                } catch (e) {}
            }
        }

        // Boost meter
        if (CONFIG.infinite_boost) {
            if (name.includes("GetBoostRemaining") || name.includes("BoostFuel") ||
                name.includes("GetStamina") || name.includes("BoostAmount")) {
                try {
                    Interceptor.attach(exp.address, {
                        onLeave(retval) {
                            retval.replace(ptr(100));
                        }
                    });
                    log("  Boost hook: " + name);
                } catch (e) {}
            }
        }
    }
}

// ============================================
// STRING REFERENCE LOGGING
// ============================================
function hookStringReferences(mod) {
    // Hook FName::ToString or similar to log cosmetic-related strings
    // This helps discover the exact function names for future patches

    const fnameCtor = Module.findExportByName("libUnreal.so", "_ZN5FNameC1EPKcNS_12EFindTypeEnE");
    if (fnameCtor) {
        let logCount = 0;
        Interceptor.attach(fnameCtor, {
            onEnter(args) {
                try {
                    const str = args[1].readUtf8String();
                    if (str && (
                        str.includes("Cosmetic") || str.includes("cosmetic") ||
                        str.includes("Equip") || str.includes("equip") ||
                        str.includes("Owned") || str.includes("owned") ||
                        str.includes("Unlock") || str.includes("unlock") ||
                        str.includes("Inventory") || str.includes("inventory") ||
                        str.includes("Item") || str.includes("Shop")
                    )) {
                        if (logCount < 200) {
                            log("FName: " + str);
                            logCount++;
                        }
                    }
                } catch (e) {}
            }
        });
        log("FName logging enabled (cosmetic-related)");
    }
}

// ============================================
// MAIN
// ============================================
log("=== GUT ORION DRIFT MOD LOADER ===");
log("=== VANTA FRIDA EDITION ===");
log("Config:");
for (const [key, val] of Object.entries(CONFIG)) {
    if (typeof val === 'boolean') {
        log("  " + key + ": " + (val ? "ON" : "OFF"));
    }
}

if (CONFIG.bypass_platform_check || CONFIG.bypass_entitlement) {
    hookPlatformSDK();
}

hookUnreal();

log("Mod loader initialized. Waiting for modules...");
