---
title: "Mouse Not Working? 9 Fixes for Windows 11 and 10"
description: "Mouse not working on Windows 11 or 10? Fix a dead receiver, flat batteries, Bluetooth pairing, a dirty sensor, wrong settings, drivers and sleep problems."
pubDate: 2026-11-19
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-19
updatedDate: 2026-12-26
category: gadgets
subcategory: keyboards-and-mice
tags: [mouse, wireless mouse, bluetooth mouse, windows 11, usb receiver, cursor]
image: { src: /images/featured/mouse-not-working.webp, alt: "Illustration of a computer mouse with a USB receiver and a dashed line showing a lost connection" }
difficulty: easy
time: 5 to 30 min
risk: low
tools: [Fresh batteries or a charging cable, A spare USB port, A second mouse for testing (optional)]
symptoms:
  - { label: "Cursor won't move at all", to: "1-check-the-usb-connection-or-receiver" }
  - { label: "Wireless mouse stopped working", to: "2-replace-or-charge-the-batteries" }
  - { label: "Bluetooth mouse won't connect", to: "3-re-pair-a-bluetooth-mouse" }
  - { label: "Cursor jumps or skips", to: "4-clean-the-sensor-and-check-the-surface" }
  - { label: "Lags or stutters", to: "5-move-the-receiver-away-from-interference" }
  - { label: "Clicks don't work right", to: "9-worn-buttons-or-a-failing-mouse" }
faq:
  - q: "How do I use my computer without a mouse?"
    a: "Use the keyboard. Press the Windows key to open Start and type to search, Tab and the arrow keys to move between items, Enter to select, and Alt + F4 to close a window. You can also turn on Mouse Keys with Left Alt + Left Shift + Num Lock to move the cursor with the number pad."
  - q: "Why did my wireless mouse suddenly stop working?"
    a: "The most common causes are flat batteries, a mouse power switch that got turned off, or a USB receiver that came loose or was moved to a port with interference. Replace the batteries, check the switch, and plug the receiver into a different port."
  - q: "Why does my mouse work in one USB port but not another?"
    a: "That port may be faulty, loose or not getting enough power, especially on a front panel or an unpowered USB hub. Use a port on the back of a desktop or directly on the laptop."
  - q: "Do I need to install a driver for my mouse?"
    a: "Usually not. Windows includes a standard driver that works with almost every mouse. The maker's software is only needed for extra buttons, DPI settings or lighting. If the mouse stopped working after installing that software, try uninstalling it."
  - q: "Why does my mouse cursor freeze for a second?"
    a: "Short freezes can come from wireless interference, low batteries, USB power saving, or the PC itself being busy. If the whole PC stutters too, the problem is the computer, not the mouse."
  - q: "Why does my mouse light up but the cursor won't move?"
    a: "The light only shows the mouse has power. The connection or the sensor is the problem: replug the receiver or cable in another port, unplug other USB devices, clean the sensor, try a mouse pad, then uninstall the mouse in Device Manager and restart."
  - q: "Why does my mouse stop working after sleep?"
    a: "Windows may be cutting power to the USB port while the PC sleeps. Turn off Allow the computer to turn off this device to save power for the USB Root Hub and USB Input Device entries in Device Manager, and install Windows and BIOS updates."
  - q: "Why are my left and right mouse buttons swapped?"
    a: "The primary button setting was changed. Go to Settings > Bluetooth & devices > Mouse and set Primary mouse button back to Left."
---

If your mouse is not working, plug it (or its USB receiver) into a different USB port and put in fresh batteries first; those two steps fix most dead mice. If it still won't respond, re-pair it over Bluetooth, clean the sensor, check the Windows mouse settings and reinstall the driver.

Most cases come down to **a loose USB plug or receiver, flat batteries, a dropped Bluetooth connection, or a dirty sensor or shiny surface**. Work through the fixes below in order. They go from quickest to most involved.

<figure><img src="/images/posts/mouse-not-working-types.svg" alt="Three ways a mouse connects: a wired mouse plugs straight into a USB port, a wireless mouse talks to a small USB receiver, and a Bluetooth mouse pairs with the computer's built-in Bluetooth, each with what to check" width="640" height="360" loading="lazy" /><figcaption>What to check depends on how your mouse connects.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Unplug the mouse or its receiver and plug it into a different USB port, then replace or charge the batteries and check the power switch. If it's Bluetooth, remove and re-pair it. If it still won't work, try it on another computer to see whether the mouse or the PC is the problem.</p></div>

## How to tell what's wrong: quick test

<figure><img src="/images/posts/mouse-not-working-flow.svg" alt="Flowchart: try the mouse in a different USB port; if it works the old port was the problem; if not, try the mouse on another computer; if it fails there too, the mouse is faulty; if it works there, check drivers, power settings and Bluetooth on your PC" width="640" height="420" loading="lazy" /><figcaption>A second port and a second computer split the problem in two.</figcaption></figure>

1. **Restart the computer.** A restart clears many temporary glitches. You can do it with the keyboard: press the Windows key, then Tab and the arrow keys to reach the power button.
2. **Try a different USB port** for a wired mouse or a wireless receiver.
3. **Test the mouse on another computer.** If it fails there too, the mouse (or its batteries) is the problem. If it works, the problem is on your PC.
4. **Try a different mouse on your PC.** If a second mouse works, your original mouse is faulty.
5. **Unplug every other USB device** (drives, printers, hubs, webcams), shut down fully and start again with only the mouse plugged in. If it works now, add the others back one at a time to find the one causing a conflict.

| What you see | Most likely cause | Go to |
|---|---|---|
| Light on, cursor won't move | Lost receiver link, dirty sensor or driver | Fixes 1, 4 and 6 |
| No light at all (wireless) | Flat batteries or switch off | Fix 2 |
| Works, then stops after sleep | USB power saving | Fix 8 |
| Cursor too fast, slow or erratic | Pointer settings or surface | Fixes 4 and 7 |
| Left and right clicks swapped | Primary button setting | Fix 7 |
| Double clicks on a single click | Worn switch | Fix 9 |

## 1. Check the USB connection or receiver

A wired plug or a tiny wireless receiver can work loose, especially on a laptop that gets moved around. Front panel ports and USB hubs are a common weak spot.

**Fix:**

- Unplug the mouse or receiver, wait 10 seconds and plug it back in firmly.
- Use a different port, ideally one on the back of a desktop or directly on the laptop, not a hub.
- For a wired mouse, look along the cable for kinks, cuts or a bent plug.
- Plug the receiver straight into the computer. Logitech says its receivers should not go through a USB hub or a KVM switch.
- If a receiver was lost or swapped, note that most receivers are paired to their own mouse. A replacement needs the maker's pairing software.

**Logitech receivers:** a Logi Bolt mouse and a Unifying mouse use different receivers, and [Bolt and Unifying are not cross-compatible](https://support.logi.com/hc/en-us/articles/4969903989271-Are-Logi-Bolt-devices-compatible-with-Unifying-USB-receiver) in either direction. Logitech marks which type a mouse uses with a logo on its underside. To pair a mouse to its receiver again, use the **Logi Options+** app. The older Unifying Software, SetPoint and Logitech Options are no longer supported.

**Dell and other receivers with a Connect button:** press the button on the receiver, then the Connect button on the mouse within about 10 seconds.

## 2. Replace or charge the batteries

Low batteries are the top cause of a wireless mouse that stops working or gets sluggish. Many mice keep working at low charge, but the cursor lags or drops out first.

**Fix:**

- Check the **power switch** on the bottom. It's easy to bump to OFF.
- Put in fresh batteries, or charge a rechargeable mouse for at least 15 to 30 minutes.
- Make sure the batteries face the right way and the contacts are clean and not corroded.
- Turn the mouse off and back on after changing batteries.

## 3. Re-pair a Bluetooth mouse

Bluetooth connections can drop after an update, after the mouse was paired with another device, or when batteries ran flat.

**Fix:**

1. Open **Settings > Bluetooth & devices** and make sure Bluetooth is on.
2. Find the mouse, choose **Remove device**, and confirm.
3. Put the mouse in [pairing mode](https://support.microsoft.com/en-US/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242). This is usually done by holding a pairing or connect button until a light blinks. Check the manual for your model.
4. Choose **Add device > Bluetooth** and select the mouse.

If Bluetooth itself is missing or keeps dropping, see our guide on [Bluetooth that won't connect](/phones-tablets/bluetooth-wont-connect/).

## 4. Clean the sensor and check the surface

Optical and laser mice track the surface under them. A hair or dust on the sensor, or a glass, glossy or mirrored desk, makes the cursor jump, drift or stop.

**Fix:**

- Unplug the mouse or switch it off and remove the batteries.
- Turn it over, blow dust off the sensor window, then wipe it with a cotton swab lightly dampened (not dripping) with 70% or stronger isopropyl alcohol. Never use water. Let it dry before using it.
- Remove hair and lint stuck to the feet.
- Use a mouse pad with some texture. Most mice struggle on glass, mirrors, metal and very shiny or plain white surfaces.
- If the scroll wheel skips, blow out the gap around it and wipe the wheel with the same alcohol swab.

If the cursor moves on its own, check that nothing is resting on the mouse and that a laptop touchpad isn't being brushed by your palm.

## 5. Move the receiver away from interference

Wireless mice use the crowded 2.4 GHz band, shared with Wi-Fi routers and other wireless devices. A receiver tucked behind a metal PC case, or plugged in right next to a busy USB 3.0 port or drive, can lag or drop out.

**Fix:**

- Move the receiver to a port closer to the mouse, with a clear line of sight.
- Use a short USB extension cable to bring the receiver up onto the desk.
- Keep the receiver away from USB 3.0 drives, the Wi-Fi router and other wireless receivers. Logitech suggests keeping other electrical devices at least 8 inches from the receiver; wireless speakers, monitors, power bricks and phones can all interfere.

## 6. Update or reinstall the mouse driver

Windows uses a built-in driver for nearly every mouse, but it can get stuck after an update or a crash.

**Fix:**

1. Press **Windows key + X** and choose **Device Manager** (use the arrow keys and Enter if the mouse is dead).
2. Expand **Mice and other pointing devices**.
3. Right-click your mouse (or press Shift + F10) and choose **Uninstall device**.
4. Restart the PC. Windows reinstalls the driver automatically.

If the mouse stopped working right after installing the maker's software, uninstall that software and restart. Also run **Settings > Windows Update > Check for updates** and install any optional driver updates. Our guide to [updating drivers in Windows 11](/pc-laptops/update-drivers-windows-11/) has the full steps.

## 7. Check the Windows mouse settings

If the mouse works but feels wrong, a setting may have changed. Open **Settings > Bluetooth & devices > Mouse**.

**Fix:**

- **Buttons swapped:** set **Primary mouse button** to **Left** (or Right if you're left-handed).
- **Cursor too fast or too slow:** move the **Mouse pointer speed** slider.
- **Cursor overshoots or feels inconsistent:** turn **Enhance pointer precision** off, test, then on again to see which you prefer. Gaming mice often feel better with it off.
- **Scroll wheel jumps too far:** lower **Lines to scroll at a time**.
- **Double clicks don't register:** select **Additional mouse settings**, open the **Buttons** tab and slow the **Double-click speed** slider. While there, check that **ClickLock** is not turned on, since it makes the mouse button seem stuck.

## 8. Turn off USB power saving (mouse stops after sleep)

Windows can switch off USB devices to save power. On some PCs this makes a mouse stop responding after sleep until you replug it.

**Fix:**

1. In **Device Manager**, expand **Universal Serial Bus controllers**.
2. Open each **USB Root Hub** entry, go to the **Power Management** tab if it's there, and untick **Allow the computer to turn off this device to save power**.
3. Do the same for each **USB Input Device** under **Human Interface Devices**.
4. Restart and test the mouse. Installing Windows updates and the latest BIOS from your PC maker can also fix sleep problems.

This can cost a little laptop battery life.

## 9. Worn buttons or a failing mouse

Mouse switches wear out. Common signs are single clicks that register as double clicks, drag and drop that lets go on its own, or a scroll wheel that jumps.

**Fix:**

- Test the buttons on another computer. If the fault follows the mouse, the mouse is the problem.
- Check the maker's warranty. Many mice have one, and a repair or replacement may be free.
- Otherwise, replace the mouse. A basic wired or wireless mouse is inexpensive.

## Mouse dead and nothing helped?

- **Laptop users:** use the touchpad, or turn it back on if it was disabled. Many laptops have a function key for this. Check the manual.
- **Use the keyboard** to get around: Windows key to search, Tab and arrows to move, Enter to select.
- [**Turn on Mouse Keys**](https://support.microsoft.com/windows/10733da7-fa82-88be-0672-f123d4b3dcfe) with Left Alt + Left Shift + Num Lock to move the cursor with the number pad until you sort it out.
- **Try a different mouse.** If a new mouse works fine, the old one has failed.

## When to call a pro

Call a computer repair shop if:

- No USB device works in any port, which can point to a motherboard or power problem. Our guide on a [USB device not recognized](/gadgets/usb-not-recognized/) covers port checks first.
- Several mice fail on your PC but work on other computers, even after a driver reinstall.
- A laptop touchpad and external mouse both stop working at the same time.

If your keyboard has stopped working too, our guide on a [keyboard not working](/gadgets/keyboard-not-working/) covers the shared causes.
