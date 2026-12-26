---
title: "Second Monitor Not Detected? 9 Fixes for Windows and Mac"
description: "Second monitor not detected? Check the input and cable, use Detect, set Extend, roll back the graphics driver, and check USB-C, dock and display limits."
pubDate: 2026-12-07
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-12-07
updatedDate: 2026-12-26
category: gadgets
subcategory: monitors-and-displays
tags: [second monitor, dual monitors, external display, hdmi, displayport, usb-c, docking station, windows 11, mac]
image: { src: /images/featured/second-monitor-not-detected.webp, alt: "Illustration of a laptop connected by a cable to a second monitor with a blank screen" }
difficulty: easy
time: 10 to 30 min
risk: low
tools: [Spare HDMI or DisplayPort cable, Monitor remote or buttons]
symptoms:
  - { label: "Monitor says No Signal", to: "1-check-power-and-the-input-source" }
  - { label: "Windows only shows one display", to: "3-use-detect-in-windows-display-settings" }
  - { label: "Both screens show the same thing", to: "4-set-the-projection-mode-to-extend" }
  - { label: "Using a USB-C hub or dock", to: "6-check-usb-c-ports-hubs-and-docks" }
  - { label: "MacBook won't see the monitor", to: "8-mac-detect-displays-and-display-limits" }
  - { label: "Detected but the screen is black", to: "detected-but-the-screen-stays-black" }
faq:
  - q: "Why is my second monitor not being detected?"
    a: "The most common causes are the monitor being on the wrong input, a loose or faulty cable, a USB-C port or hub that doesn't carry video, or a graphics driver that needs a restart or update. Work through the input, cable and Detect button first, since those fix most cases."
  - q: "How do I force Windows 11 to detect a second monitor?"
    a: "Open Settings, then System, then Display. Expand Multiple displays and select Detect. You can also press Windows key + P and choose Extend. If that doesn't work, press Windows key + Ctrl + Shift + B to restart the graphics driver."
  - q: "Why does my monitor work with HDMI but not USB-C?"
    a: "Not every USB-C port carries video. The port needs to support DisplayPort Alt Mode, Thunderbolt or USB4 for a direct video connection. Check your laptop's specs or look for a DisplayPort or Thunderbolt symbol next to the port."
  - q: "Can a MacBook use two external monitors?"
    a: "It depends on the chip and model. Some MacBook models with base Apple silicon chips support only one external display, while others support two or more. Check the Displays section of Apple's tech specs for your exact model."
  - q: "Can one HDMI port run two monitors?"
    a: "A basic HDMI splitter shows the same picture on both screens, not an extended desktop. To extend across two monitors from one port you usually need a dock or adapter that supports multiple displays, and your computer has to support it too."
  - q: "Why did my second monitor stop working after a Windows update?"
    a: "An update can install a graphics driver that doesn't suit your PC. Press Windows key + Ctrl + Shift + B, restart, then roll back the driver in Device Manager under Display adapters. If Roll Back Driver is grayed out, reinstall the driver from your laptop or graphics card maker."
  - q: "Why is my third monitor not detected when two work?"
    a: "Your graphics chip or card may not support three screens at once, even if it has three ports. Check the maker's specs, then connect the monitors one at a time and try a lower resolution on the extra screen."
---

A second monitor usually isn't detected because it's set to the wrong input, the cable is loose or faulty, or your computer hasn't looked for it yet. Switch the monitor to the right input, reseat the cable, then click **Detect** in display settings: that fixes most cases in a few minutes.

If the screen still says **No Signal** or Windows or macOS doesn't list it, the usual culprits are **the wrong input source, a loose or faulty cable, a USB-C port or hub that doesn't carry video, the wrong projection mode, or a graphics driver that needs a restart**. Here's how to find which one, step by step.

<figure><img src="/images/posts/second-monitor-not-detected-flow.svg" alt="Flowchart: does the monitor show its own menu and say No Signal? If no, check power and the input. If yes, check whether the computer lists the display. If it does not, try Detect, another cable and the driver. If it does but the screen is blank, set Extend and check resolution" width="640" height="430" loading="lazy" /><figcaption>Split the problem: monitor side or computer side.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Set the monitor to the input you're plugged into, reseat or swap the cable, then use Detect in display settings and press Windows key + P to choose Extend. If it's still missing, restart the graphics driver with Windows key + Ctrl + Shift + B, and make sure your USB-C port or dock actually supports video.</p></div>

## How to tell what's causing it: quick test

1. **Press a button on the monitor.** If its menu or a "No Signal" message appears, the monitor has power and works. If nothing appears, check power first.
2. **Connect the monitor to another device**, such as a different laptop or a game console, with the same cable. If it works there, the problem is on your computer's side.
3. **Try a different cable or port** on your computer. If that works, the old cable or port was the problem.
4. **Check whether the computer lists the display.** On Windows, open Settings, then System, then Display. On a Mac, open System Settings, then Displays.

## 1. Check power and the input source

Monitors don't always switch inputs on their own. If the monitor is set to HDMI 1 and your cable is in HDMI 2 or DisplayPort, you'll get No Signal even though everything else works.

**Fix:**

- Make sure the monitor's power light is on and the power cable is firmly seated at both ends.
- Press the **Input** or **Source** button on the monitor, or open its menu, and pick the port your cable uses.
- If the monitor has an **auto input** option, turn it on.
- If the monitor's menu shows odd settings, use its **factory reset** option. Many monitors also have a built-in self-test that shows a pattern with no cable attached, which proves the screen itself works. Check your monitor's manual for the buttons.
- See [monitor no signal](/gadgets/monitor-no-signal/) if the screen still says No Signal after this.

## 2. Reseat or replace the cable

A cable that isn't fully seated, or that's damaged, is one of the most common reasons a monitor isn't detected. Older or cheap cables may also fail at higher resolutions or refresh rates.

**Fix:**

1. Unplug the video cable at both ends and plug it back in firmly. DisplayPort connectors click when they're fully in.
2. Try a **different cable** you know works.
3. Try a **different port** on both the monitor and the computer.
4. On a desktop with a graphics card, plug the monitor into the **graphics card's ports**, not the motherboard ports near the USB ports.

## 3. Use Detect in Windows display settings

Windows sometimes misses a display that was connected after startup. You can tell it to look again.

**Fix:**

1. Open **Settings**, then **System**, then **Display**.
2. Expand **Multiple displays** and select **Detect**.
3. If the second display appears, scroll to the display list, choose **Extend these displays**, and drag the screens in the diagram to match how they sit on your desk.
4. Select **Identify** to show a number on each screen, so you know which box in the diagram is which. Select **Apply** after rearranging.
5. If **Detect** finds nothing, check **Windows Update** for pending updates, install them and restart.

Handy Windows shortcuts and settings for a second screen:

| What you want | Where or what to press |
|---|---|
| Look for a wired monitor | Settings > System > Display > Multiple displays > Detect |
| Choose Extend or Duplicate | Windows key + P |
| Restart the graphics driver | Windows key + Ctrl + Shift + B |
| Connect a wireless display | Windows key + K |
| See which screen is which | Settings > System > Display > Identify |

<figure><img src="/images/posts/second-monitor-not-detected-connections.svg" alt="Diagram of three ways to connect a second monitor to a laptop: a direct HDMI or DisplayPort cable, a USB-C cable from a port that supports DisplayPort Alt Mode or Thunderbolt, and a USB-C dock or hub, which may need its own power and driver" width="640" height="420" loading="lazy" /><figcaption>Not every USB-C port or hub carries video.</figcaption></figure>

## 4. Set the projection mode to Extend

If the [projection mode](https://support.microsoft.com/en-us/windows/hardware/display-graphics/how-to-use-multiple-monitors-in-windows) is set to **PC screen only**, Windows ignores the second monitor. If it's set to **Duplicate**, both screens show the same picture.

**Fix:**

1. Press **Windows key + P**.
2. Choose **Extend** to use the monitors as one big desktop, or **Duplicate** to mirror them.
3. If you choose **Second screen only** by mistake and your laptop screen goes black, press Windows key + P again and pick Extend.

## 5. Restart, roll back or reinstall the graphics driver

A graphics driver that's stuck, out of date or freshly broken by an update can stop Windows from seeing new displays. If the monitor worked last week and stopped after an update, start with the rollback in step 3.

**Fix:**

1. Press **Windows key + Ctrl + Shift + B**. The screen blinks and you may hear a beep as Windows restarts the graphics driver.
2. If that doesn't help, **restart the computer** with the monitor plugged in and turned on.
3. **Roll back the driver:** right-click **Start**, open **Device Manager**, expand **Display adapters**, right-click your graphics chip, choose **Properties**, open the **Driver** tab and select **Roll Back Driver**.
4. **Reinstall it** if Roll Back is grayed out: in Device Manager, right-click the graphics chip, choose **Uninstall device**, tick the option to remove the driver, restart, and let Windows reinstall it.
5. Update the graphics driver from Windows Update or the maker of your laptop or graphics card. On laptops, the laptop maker's driver is usually the safest choice, since it's tested for that model. See [how to update drivers in Windows 11](/pc-laptops/update-drivers-windows-11/) for the safest way to do it.

## 6. Check USB-C ports, hubs and docks

Many laptops have USB-C ports that carry data and charging but **not video**. A port needs to support **DisplayPort Alt Mode, Thunderbolt or USB4** to [send a picture directly to a monitor](https://support.microsoft.com/en-us/windows/hardware/usb/fix-usb-c-problems-in-windows).

**Fix:**

- Look for a **DisplayPort** or **Thunderbolt** symbol next to the port, or check your laptop's specs.
- Plug the monitor straight into the laptop to rule out the hub or dock. Unplug other adapters and dongles too, since they can conflict.
- Give the dock **its own power adapter** if it came with one. Some docks don't drive monitors without it.
- Some docks use **DisplayLink** technology and need the DisplayLink driver installed before monitors work. Check the dock's manual.
- A basic **HDMI splitter** only mirrors one picture. It can't give you two separate screens.

## 7. Lower the resolution or refresh rate

If a monitor is detected for a moment and then drops out, or shows a black screen, the computer may be sending a resolution or refresh rate the cable, adapter or monitor can't handle.

**Fix:**

1. In **Settings**, then **System**, then **Display**, select the second monitor.
2. Set the resolution to the one marked **(Recommended)**.
3. Under **Advanced display**, choose a lower refresh rate, such as 60 Hz, and see if the picture holds.
4. If that works, try a higher-rated cable before raising the settings again.

## 8. Mac: Detect Displays and display limits

Macs usually find a monitor right away, but not always. Some models also [support fewer external displays](https://support.apple.com/en-us/102501) than you might expect.

**Fix:**

1. Open **System Settings**, then **Displays**. Press and hold the **Option** key to show a **Detect Displays** button, then click it.
2. Unplug the monitor, wait a few seconds, and plug it back in. Restart the Mac if it still doesn't appear.
3. Check how many external displays your Mac supports. **Some MacBook models with base Apple silicon chips support only one external display.** Look up your exact model in Apple's tech specs, under Displays or Video Support.
4. If you're using a hub or dock, try a direct cable or a USB-C to HDMI or DisplayPort adapter instead.

## 9. Third monitor or two graphics chips: check the limits

Every graphics chip or card has a maximum number of screens it can run at once, and that can be fewer than the number of ports on the back. Desktops with a separate graphics card add another trap: ports on the motherboard may be switched off while the card is installed.

**Fix:**

1. Get one external monitor working on its own first.
2. Check your computer's or graphics card's specs for the number of displays it supports.
3. Unplug all the external monitors, then connect them **one at a time**, letting Windows find each one before adding the next. Try a lower resolution on the newest screen.
4. On a desktop, plug every monitor into the **graphics card**. If your PC has two graphics chips, the card's own control software may let you choose the default one. Check the maker's instructions.
5. A laptop with only one video port needs a **dock or USB-C video adapter** that supports multiple displays. A splitter only copies the same picture.

## Detected but the screen stays black?

If the computer lists the second monitor but it stays black or flickers:

1. Press Windows key + P and choose **Extend** (Windows), or check the arrangement in Displays settings (Mac).
2. Lower the resolution and refresh rate as in fix 7.
3. Make sure the monitor is on the correct input and not in a power saving mode.
4. Try a different cable, since a cable can be good enough to be detected but not to carry a stable picture.
5. If the screen flickers instead, see [screen flickering on Windows](/gadgets/screen-flickering/). If your laptop's own screen went black after you plugged in, see [Windows 11 black screen](/pc-laptops/windows-11-black-screen/).

## When to call a pro

Get help from a computer repair shop or the maker's support if:

- The monitor shows nothing at all, not even its own menu, on any device. The monitor may need repair or replacement.
- The same port on your computer fails with every cable and monitor you try.
- A desktop graphics card stops showing any picture or the computer crashes when you connect a monitor.
- The computer or monitor is still under warranty. Contact the maker before opening anything.
