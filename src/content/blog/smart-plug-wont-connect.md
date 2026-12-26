---
title: "Smart Plug Won't Connect to Wi-Fi? 9 Fixes for Any Brand"
description: "Smart plug won't connect to Wi-Fi? Use the 2.4 GHz band, put it in pairing mode, pause band steering, turn off your phone's VPN and reset if needed."
pubDate: 2026-11-03
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-03
updatedDate: 2026-12-26
category: smart-home
subcategory: smart-lighting-and-plugs
tags: [smart plug, wi-fi, 2.4 ghz, pairing, band steering, setup]
image: { src: /images/featured/smart-plug-wont-connect.webp, alt: "Illustration of a smart plug in a wall outlet with a blinking light and a Wi-Fi signal that doesn't reach it" }
difficulty: easy
time: 10 to 30 min
risk: low
tools: [Your phone with the plug's app, Router login details, Paper clip or pin (for some reset buttons)]
symptoms:
  - { label: "My network isn't in the list", to: "1-connect-to-a-24-ghz-network" }
  - { label: "Light isn't blinking for setup", to: "2-put-the-plug-in-pairing-mode" }
  - { label: "Setup fails near the end", to: "3-turn-off-band-steering-for-setup" }
  - { label: "Only works next to the router", to: "4-move-closer-to-the-router" }
  - { label: "App can't find the plug", to: "6-give-the-app-the-permissions-it-needs" }
  - { label: "Worked before, now offline", to: "7-check-the-password-and-router-security-settings" }
faq:
  - q: "Why won't my smart plug connect to 5 GHz Wi-Fi?"
    a: "Most smart plugs have a 2.4 GHz-only radio. It costs less, uses less power and travels farther through walls, and a plug sends very little data. The plug simply can't see a 5 GHz network. Connect it to your 2.4 GHz network instead."
  - q: "How do I put a smart plug in pairing mode?"
    a: "On most plugs you press and hold the power button for several seconds until the light blinks quickly. Some brands use a different blink pattern or a longer hold. Check the quick start guide, because the exact steps vary."
  - q: "Do I need to separate my 2.4 GHz and 5 GHz networks?"
    a: "Not always. Many plugs set up fine on a combined network. If setup keeps failing, splitting the bands temporarily, or turning on a 2.4 GHz-only IoT network if your router has one, usually solves it. Once the plug is connected you can often switch back."
  - q: "Why does my smart plug keep going offline?"
    a: "The usual causes are a weak signal at the outlet, a router restart or update that changed settings, a new Wi-Fi password, or a router that has reached its limit of connected devices. Move the plug closer to test, then check the router."
  - q: "Can a VPN stop a smart plug from connecting?"
    a: "Yes. During setup, the app on your phone often needs to talk directly to the plug on your local network. A VPN, a private DNS setting or an ad-blocking app can block that, so turn them off until setup finishes."
  - q: "How long do I hold the button to reset a smart plug?"
    a: "It depends on the brand. A Kasa plug returns to setup mode after about 5 seconds and fully factory resets after about 10 seconds. An Amazon Smart Plug needs about 12 seconds, until the light turns red. Check your plug's quick start guide for other brands."
  - q: "Why does my smart plug work in its app but not with Alexa or Google?"
    a: "The voice assistant uses a separate link to the plug maker's account. Make sure the brand's skill or service is linked in the Alexa or Google Home app, run device discovery again, and remove any duplicate or old copies of the plug from the list."
---

A smart plug that won't connect to Wi-Fi is almost always trying to join a **5 GHz network** (most plugs only work on **2.4 GHz**), isn't in **pairing mode**, or is being blocked by a setting on your phone or router. Put the plug in pairing mode, connect your phone to the 2.4 GHz network, and stand close to the plug during setup, and most plugs connect on the next try.

If that doesn't work, the usual culprits are **routers that combine both bands under one name (band steering)**, **a VPN or ad blocker on your phone**, missing app permissions, or router security settings the plug can't handle. The plug itself is rarely faulty. These steps work for most brands, including Kasa, Wemo, Amazon and Govee plugs.

<figure><img src="/images/posts/smart-plug-wont-connect-bands.svg" alt="Diagram comparing two router setups: with one combined network name the router may steer devices between 2.4 GHz and 5 GHz, which can confuse a plug during setup; with separate names the plug joins the 2.4 GHz network directly" width="640" height="360" loading="lazy" /><figcaption>Most smart plugs can only use the 2.4 GHz band.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Put the plug in pairing mode (usually hold its button until the light blinks fast), connect it to your 2.4 GHz network, and stand near it with your phone during setup. If it still fails, turn off any VPN or ad blocker on your phone and give the 2.4 GHz band its own network name until the plug is connected.</p></div>

## How to tell what's causing it: quick test

<figure><img src="/images/posts/smart-plug-wont-connect-flow.svg" alt="Chart matching where setup stops to the fix: light not blinking fast means pairing mode or reset; app can't find the plug means VPN and app permissions; network not listed means join the 2.4 GHz network; fails at the last step means band steering, password or signal" width="640" height="400" loading="lazy" /><figcaption>Where setup stops tells you which fix to try first.</figcaption></figure>

1. **Check the outlet.** Plug a lamp into the same outlet. If it doesn't work, the outlet is the problem, not the plug. See [outlet not working](/electrical/outlet-not-working/).
2. **Watch the plug's light.** No blinking means it isn't in pairing mode (fix 2). Blinking but not found by the app points to phone settings (fixes 5 and 6).
3. **Note where it fails.** If your network isn't listed, it's the band (fix 1). If it finds the plug but fails at the "connecting to Wi-Fi" step, it's band steering, the password or the signal (fixes 3, 4 and 7).
4. **Test next to the router.** If it connects there but not at its outlet, the signal is too weak (fix 4).
5. **Try your phone's hotspot.** Set a second phone's hotspot to a simple name and password, and set the plug up on it. If it connects there, the plug works and your home network settings are the problem (fixes 3, 7 and 8). Afterward, remove the plug and set it up again on your home Wi-Fi.

## 1. Connect to a 2.4 GHz network

Most smart plugs only have a **2.4 GHz** Wi-Fi radio. If your router broadcasts separate networks (for example "Home" and "Home-5G"), the plug won't see or join the 5 GHz one, and setup fails if your phone is connected to it.

**Fix:**

- Connect your phone to the 2.4 GHz network before you start setup.
- In the app, pick the network name that isn't marked 5G or 5 GHz.
- Check the plug's box or specifications to confirm which bands it supports.

## 2. Put the plug in pairing mode

The app can only find a plug that's waiting to be set up. A plug that was set up before, or was unplugged during setup, may not be in pairing mode even though its light is on.

**Fix:**

1. Press and hold the plug's button for several seconds until the light starts blinking quickly. Some plugs need a longer hold or show a different color.
2. If the light doesn't change, unplug it for about 15 seconds, plug it back in and try again.
3. Some plugs set up through their own temporary Wi-Fi network (for example, Kasa plugs show one named "TP-Link_Smart Plug" plus four characters). If the app asks you to join it and can't do it for you, open your phone's Wi-Fi settings, join that network manually, then go back to the app.
4. [Follow the quick start guide](https://support.google.com/googlenest/answer/9893532) for your model, because the blink pattern and hold time vary between brands.

## 3. Turn off band steering for setup

Many routers combine the 2.4 GHz and 5 GHz bands under one network name and move devices between them automatically. This is called **band steering** or **smart connect**. It's handy for phones and laptops, but during setup your phone may be on 5 GHz while the plug needs 2.4 GHz, and the setup can fail at the last step.

**Fix:**

- In your router's app or web page, look for band steering or smart connect and turn it off temporarily. Give the 2.4 GHz band its own name.
- Some routers and mesh systems offer a dedicated **IoT network** or a 2.4 GHz-only option. Use it if you have one.
- If your router can't split the bands, turn off the 5 GHz band for a few minutes while you set up the plug, then turn it back on.
- On a mesh system, the plug may try to join a satellite with a weak signal. Unplug the extra nodes or access points during setup, then plug them back in.
- Connect the plug, then decide whether to switch band steering back on. Many plugs stay connected afterward, but if yours drops, keep the separate 2.4 GHz network.

## 4. Move closer to the router

Smart plugs have small antennas, and outlets are often low on the wall, behind furniture or in a garage or outdoor box. A weak signal can let setup start but stop before it finishes, or cause the plug to drop offline later.

**Fix:**

- Set the plug up in an outlet near the router first, then move it. It will reconnect to the same network.
- Check the Wi-Fi bars on your phone at the target outlet. If they're low there, the plug will struggle too.
- Add a mesh node or extender between the router and the outlet if the signal stays weak. See [where to place mesh Wi-Fi nodes](/networking/mesh-wifi-placement/) for the best spot.
- Thick walls, floors, metal boxes and big appliances such as fridges and freezers cut the signal a lot. An outlet behind one may need a different spot.

## 5. Turn off VPN, ad blockers and private DNS on your phone

During setup, the app on your phone usually needs to talk directly to the plug on your home network. A **VPN**, a **private DNS** setting, an **ad-blocking or firewall app**, or a security feature that relays your browsing can block that local traffic.

**Fix:**

- Turn off any VPN app on your phone until setup finishes.
- Pause ad-blocking, firewall or "privacy relay" type features.
- On Android, check whether **Private DNS** is set to a custom provider and switch it to automatic or off during setup.
- Turn off any option that automatically switches to mobile data when Wi-Fi seems weak, so your phone doesn't leave the network mid-setup.

## 6. Give the app the permissions it needs

Smart plug apps need permission to find devices nearby. Without it, the app can't see the plug at all, even when the plug is blinking and ready.

**Fix:**

- Allow the app to use **location** (phones use it for Wi-Fi scanning), **Bluetooth** (many plugs use it for setup) and **local network** access when asked.
- If you denied a permission earlier, open your phone's settings, find the app and turn the permission on.
- Make sure the app is [updated to the latest version](https://consumer.ftc.gov/articles/securing-your-internet-connected-devices-home).
- On iPhone, open **Settings**, tap the app's name and make sure **Local Network** is on. Without it the app can't reach the plug.
- Force-close the app and reopen it, or turn Bluetooth and Wi-Fi off and on again on your phone, then retry.
- Still stuck? Try setup from a different phone or tablet. If it works there, the problem is the first phone's settings.

## 7. Check the password and router security settings

A wrong password is easy to miss when the app hides what you type. A new router, a reset or a password change also disconnects plugs that were working.

**Fix:**

- Type the password slowly. It's case-sensitive. Use the "show password" option if the app has one.
- If your network name or password contains unusual symbols, quote marks or emoji, some plugs may have trouble. Kasa, for example, [doesn't accept quote marks](https://www.tp-link.com/support/faq/2229/) and needs a password of 64 characters or fewer. Test with a simpler password if setup keeps failing.
- **Old-style radio settings help:** if setup still fails, set the 2.4 GHz band to **WPA2 with AES** security, a fixed channel of **1, 6 or 11**, a **20 MHz** channel width, and a mode that includes 802.11b/g/n. Some plugs can't join a network that only allows the newest Wi-Fi modes.
- **WPA3 only:** some older devices can't join a WPA3-only network. Use a WPA2/WPA3 mixed mode if your router offers it.
- If you replaced the router, set the plug up again. It treats the new router as a new network.

## 8. Check router limits and filters

Some routers block new devices or limit how many can connect, and smart homes add devices fast.

**Fix:**

- **MAC filtering or access control:** if only approved devices are allowed, add the plug or turn the filter off during setup.
- **Device limit:** check how many devices are connected. Some routers start refusing new ones at a set number. Remove old devices or upgrade the router.
- **Guest networks and client isolation:** these can stop your phone from reaching the plug during setup. Use your main network.
- **Sign-in networks:** plugs can't join Wi-Fi that needs a browser sign-in page, such as some dorm, hotel or apartment networks.
- **Restart the router:** unplug it for about 60 seconds, wait until its lights settle, then try setup again. See [how to reset your router](/networking/how-to-reset-router/) for the right order, and don't factory reset it unless you have to.

## 9. Factory reset the plug

A reset clears old Wi-Fi details and any half-finished setup. Try it after the fixes above.

**Fix:**

1. Remove the plug from the app if it's listed.
2. Hold the button (or a small reset button, which may need a paper clip) for the time your manual gives. The light usually changes to show it has reset.
3. Set it up again from the start, on your 2.4 GHz network, with your phone close by.

| Brand | Back to setup mode | Full factory reset |
| --- | --- | --- |
| Kasa (TP-Link) plugs | Hold the button about 5 seconds, until the light blinks amber and green | Hold about 10 seconds, until the light blinks amber quickly |
| Amazon Smart Plug | Not separate from reset | Hold the button about 12 seconds, release when the light turns red; it blinks blue when ready |
| Other brands | Usually a 5 to 10 second hold | Check the quick start guide |

A full reset removes the plug's schedules, routines and groups, so you may need to set those up again.

## Works in its app but not with Alexa or Google?

If the plug's own app controls it fine but your voice assistant says it's unresponsive or can't find it:

- In the Alexa or Google Home app, check that the plug maker's skill or service is linked to your account. Relink it if you changed your password.
- Run device discovery again, then remove any duplicate or old copies of the plug.
- Use the exact name shown in the app when you speak. If a routine stopped working after a reset, see [smart home routines not running](/smart-home/smart-home-routines-not-working/).

## Plug has no lights at all?

- **Check the outlet** with a lamp or charger. Check whether it's on a wall switch, a tripped GFCI or a tripped breaker.
- **Push the plug fully into the outlet.** Loose, worn outlets may not hold a plug firmly.
- **Try a different outlet.**
- If there's still no light on a working outlet, the plug has likely failed. Don't open it. Contact the maker or replace it.

## When to replace the plug or get help

Replace the plug or contact the maker if:

- It won't power on in a known good outlet.
- It gets hot, smells of burning, buzzes or shows scorch marks. Unplug it right away and stop using it.
- It won't connect after a factory reset, on a 2.4 GHz network, right next to the router.

Call an electrician instead if the outlet itself is warm, sparks, or keeps losing power. For problems that affect many smart devices at once, the issue is likely your router, and pairing problems with newer devices may be covered in our guide to [Matter devices that won't pair](/smart-home/matter-device-wont-pair/).
