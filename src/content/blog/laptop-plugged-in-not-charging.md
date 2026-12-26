---
title: "Laptop Plugged In but Not Charging? 10 Fixes That Work"
description: "Laptop says plugged in, not charging? Fix charge limits, weak USB-C chargers, battery drivers and BIOS issues on Windows, Dell, HP, Lenovo, ASUS and Mac."
pubDate: 2026-11-03
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-03
updatedDate: 2026-12-26
category: pc-laptops
subcategory: laptop-battery-and-charging
tags: [laptop, battery, charging, windows, mac, usb-c]
image: { src: /images/featured/laptop-plugged-in-not-charging.webp, alt: "Illustration of a laptop plugged in with a partly charged battery icon" }
difficulty: easy
time: 5 to 20 min
risk: low
tools: [Your laptop's original charger]
symptoms:
  - { label: "Stops at 60% or 80%", to: "1-check-whether-a-charge-limit-is-turned-on" }
  - { label: "Says “slow charger”", to: "3-use-a-charger-with-enough-wattage" }
  - { label: "USB-C charger does nothing", to: "4-use-the-right-usb-c-port" }
  - { label: "Plugged in, not charging (Windows)", to: "6-reinstall-the-battery-driver-windows" }
  - { label: "Battery drains fast / old laptop", to: "10-check-battery-health" }
faq:
  - q: "Why does my laptop stop charging at 80%?"
    a: "Most likely a battery-saving setting is on. Lenovo, Dell, HP, ASUS and Apple all offer features that cap charging at around 60 to 80% to extend battery life. It's normal, and you can turn it off in the manufacturer's app or battery settings."
  - q: "Can I use a phone charger to charge a USB-C laptop?"
    a: "Sometimes, but slowly or not at all. Laptops usually need 45 to 100 W. A 20 to 30 W phone charger may only slow the drain or show 'slow charger' warnings. Use a charger that matches your laptop's rated wattage."
  - q: "How do I check my laptop battery health?"
    a: "On Windows, open Command Prompt and run 'powercfg /batteryreport', then open the HTML file it creates and compare 'Full charge capacity' to 'Design capacity'. On a Mac, go to System Settings > Battery and check Battery Health."
  - q: "Is it bad to keep my laptop plugged in all the time?"
    a: "Modern laptops manage this well, especially with a charge limit or optimized charging turned on. Keeping the battery cool matters more than unplugging."
  - q: "What does 'plugged in, not charging' mean?"
    a: "The laptop is running on the charger's power, but the battery isn't taking a charge. A charge limit, a charger with too few watts, heat, a corrupted battery driver or a worn battery are the usual reasons."
  - q: "Why does my laptop charge when it's off but not when it's on?"
    a: "The charger probably has just enough power to run the laptop or charge the battery, not both. Use a charger with the wattage your laptop is rated for. If it charges off but shows 'plugged in, not charging' in Windows on a correct charger, reinstall the battery driver."
  - q: "Why does my Mac say Charging On Hold?"
    a: "Optimized Battery Charging is holding the battery at 80% because your Mac expects to stay plugged in. Choose Charge to Full Now from the battery menu in the menu bar if you need 100%."
---

"Plugged in, not charging" means your laptop is running on the charger, but the battery isn't accepting power. It's usually caused by a **battery-saving charge limit**, a **charger without enough watts**, a **loose or wrong USB-C connection**, **heat**, or a **corrupted battery driver**, and most of these take minutes to fix.

Work through the fixes in order. The quick ones come first, and a worn-out battery is the last thing to blame.

<figure><img src="/images/posts/laptop-charge-flow.svg" alt="Chart: stops at 60 to 80% points to a charge limit setting; stays at the same percent points to charger wattage, heat or drivers; no charging at all points to charger, cable, port or battery" width="640" height="320" loading="lazy" /><figcaption>Match what you see to jump to the most likely fixes.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>If it stops at 60 to 80%, a battery-saving charge limit is on. That's normal. If it never charges, check the charger's wattage, try another USB-C port, and reinstall the Windows battery driver before blaming the battery.</p></div>

## How to tell what's causing it: quick test

1. **Read the exact message.** On Windows, hover over the battery icon on the taskbar or open **Settings → System → Power & battery**. "Plugged in, not charging" and "charging slowly or discharging" point to different causes (see fixes 3 and 6). On a Mac, click the battery icon in the menu bar.
2. **Note where it stops.** Stuck at exactly 60% or 80% is almost always a charge limit (fix 1). Stuck at any other level, or dropping while plugged in, points to the charger, heat or the driver.
3. **Shut down and charge for 30 minutes.** If the percentage rises with the laptop off but not when it's on, the charger is too weak to run the laptop and charge it at once, or Windows has a driver problem.
4. **Try another charger with the right wattage** if you can borrow one. If that works, your adapter or cable is the problem.

## 1. Check whether a charge limit is turned on

If your laptop stops at a fixed level like 60% or 80%, it's probably not broken. Many laptops include a feature that caps charging to slow battery wear.

| Brand | Where to look |
| --- | --- |
| Lenovo | Lenovo Vantage → Power → **Conservation Mode** / Battery Charge Threshold |
| Dell | Dell Optimizer or Dell Power Manager → **Battery Settings** (Primarily AC Use / Custom) |
| HP | BIOS → **Battery Health Manager** on business models (**Maximize My Battery Health** caps at 80%), or **Adaptive Battery Optimizer** on some home models |
| ASUS | MyASUS → Customization → **Battery Health Charging** |
| Microsoft Surface | UEFI → Boot configuration → **Battery limit** mode |
| Mac | System Settings → Battery → info button next to Battery Health or Charging → **Optimized Battery Charging** or **Charge Limit** |

Turn the limit off (or pick "full charge") if you need 100% today. Many people leave it on for longer battery life.

On a Mac, **"Charging On Hold"** in the battery menu means Optimized Battery Charging is holding at 80%. Choose **Charge to Full Now** from that menu to finish charging. Apple silicon Macs on macOS Tahoe 26.4 or later also have a **Charge Limit** setting you can set between 80% and 100%.

Some Dell laptops also have a keyboard shortcut that turns battery charging off. If yours stops charging after a stray key press, check your model's manual.

## 2. Check the basics

- **Plug the charger directly into a wall outlet**, not a power strip, and try a different outlet.
- **Reseat both ends** of the cable. The brick connection on two-part chargers often works loose.
- **Look for a charger LED.** No light on a charger that has one usually means a dead adapter or cable.
- Inspect the cable for kinks, fraying or a bent connector.
- **Blow lint out of the charging port** with a short burst of compressed air. Pocket lint packed into a USB-C or barrel port can stop the plug seating fully.
- **Plug straight into the laptop.** A USB-C dock, hub or monitor that passes power through may not deliver enough. Test without it.

## 3. Use a charger with enough wattage

Every laptop needs a minimum power level, typically **45 W to 100 W**, and more for gaming laptops. A lower-wattage charger may keep the laptop running without charging the battery, especially under load.

- Check your laptop's original charger or the label on the bottom for the required watts. If the label lists volts and amps instead, multiply them, or use this [amps to watts calculator](https://zentacalculator.com/electrical/amps-to-watts/).

<figure><img src="/images/posts/charger-label-watts.svg" alt="A laptop charger label reading OUTPUT 20V 3.25A, which equals 65 watts" width="640" height="300" loading="lazy" /><figcaption>Volts × amps on the OUTPUT line gives the charger's wattage.</figcaption></figure>
- Windows may show **"Slow charger"**, or the battery icon may say your PC is **charging slowly or discharging**. Microsoft lists [a charger that isn't powerful enough](https://support.microsoft.com/en-us/windows/cd304490-7f8c-1838-40a6-3394ff525dbd) or doesn't match the PC's voltage as the usual cause.
- Some laptops only accept their maker's own charger, even on USB-C. Generic or phone chargers may be refused or charge very slowly.
- With **USB-C**, both the charger and the cable must support enough power. Many cheap cables are limited to 60 W.

## 4. Use the right USB-C port

On many laptops, only **some** USB-C ports accept power. Look for a small charging or lightning-bolt icon next to the port, or check the manual. Try each USB-C port in turn.

## 5. Do a power reset

This clears temporary power-controller glitches.

1. Shut down the laptop and unplug the charger.
2. Disconnect all USB devices.
3. **Hold the power button for 15 to 30 seconds.**
4. Plug the charger back in, wait a minute, then turn the laptop on.

Some laptops have a tiny **battery reset pinhole** on the bottom. Check your manual.

**Mac with an Intel chip:** reset the SMC (System Management Controller) using Apple's steps for your model. [**Apple silicon Macs**](https://support.apple.com/en-us/116943) (M1 and later): simply shut down, wait 30 seconds, and restart.

## 6. Reinstall the battery driver (Windows)

A corrupted battery driver is a classic cause of "plugged in, not charging."

1. Right-click **Start** → **Device Manager**.
2. Expand **Batteries**.
3. Right-click **Microsoft ACPI-Compliant Control Method Battery** → **Uninstall device**. (Don't remove the "AC Adapter" entry.)
4. Restart the laptop. Windows reinstalls the driver automatically.

## 7. Let it cool down

Laptop batteries stop charging when they're too hot, to protect themselves. If the laptop is warm (on a bed, in sunlight, or running a game), let it cool, give the vents space, and try again. If it runs hot all the time, work through these [laptop overheating fixes](/pc-laptops/laptop-overheating/).

## 8. Update BIOS and power software

Laptop makers regularly fix charging bugs through BIOS/firmware updates. Run **Lenovo Vantage, Dell SupportAssist, HP Support Assistant, MyASUS**, or **Windows Update** (including optional updates). On a Mac, [install the latest macOS](https://support.apple.com/en-us/108382) from **System Settings → General → Software Update**.

## 9. Run the built-in diagnostics

Your laptop can often tell you whether the charger, battery or software is at fault.

- **Windows:** open **Settings → System → Troubleshoot → Other troubleshooters** and run **Power** (on newer Windows 11 builds this may live in the Get Help app).
- **Dell:** restart and tap **F2** at the Dell logo to open BIOS, then check the **AC Adapter Type**. "None" means the adapter isn't detected, and "Unknown" means it's the wrong or a faulty adapter. Tap **F12** at startup and choose **Diagnostics** to test the battery and charger.
- **HP, Lenovo, ASUS:** run the hardware or battery check in **HP Support Assistant**, **Lenovo Vantage** or **MyASUS** (System Diagnosis).

Note any error code a test gives you. The maker's support team will ask for it.

## 10. Check battery health

Batteries wear out. Most laptop batteries are designed to keep a large share of their original capacity for several hundred charge cycles, then decline.

**Windows:**

1. Open **Command Prompt**.
2. Run `powercfg /batteryreport`.
3. Open the HTML file it creates and compare **Full Charge Capacity** with **Design Capacity**.

**Mac:** **System Settings → Battery** → click the info button next to Battery Health. "Service Recommended" means it's time for a replacement.

If capacity is well below design, or Windows shows **"Consider replacing your battery,"** a new battery is the fix.

Heat, deep discharges and age are the usual reasons batteries lose capacity. Here's a deeper look at the [common causes of battery failure](https://www.instrumentationblog.in/causes-of-battery-failure/).

## Runs only when plugged in, or battery not detected?

If the laptop shuts off the moment you unplug it, or Windows no longer shows a battery percentage at all, the battery is either fully worn, deeply drained or loose inside.

- Leave it on the correct charger, switched off, for a few hours. A deeply drained battery can take a while to wake up.
- If the battery is removable, take it out, clean the contacts with a dry cloth and refit it.
- Check whether the battery shows up in BIOS. If BIOS can't see it either, it's a hardware fault, usually a dead battery or loose internal cable.

On a Mac that won't power up at all, even on the charger, see [Mac won't turn on](/pc-laptops/mac-wont-turn-on/).

## When to get it repaired

Stop using the laptop and get it checked by an authorized service center if:

- The battery is **swollen**: the case bulges, the trackpad lifts, or the lid won't close flat.
- The charging port is loose, burnt or damaged.
- It won't charge with a known-good charger after all the steps above.

A swollen lithium-ion battery is a fire risk. Don't press on it or try to puncture it.
