---
title: "Second Monitor Not Detected? 8 Fixes for Windows and Mac"
description: "Fix a second monitor that isn't detected: check the input and cable, use Detect in display settings, reset the graphics driver and check USB-C and dock support."
pubDate: 2026-12-07
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-12-07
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
---

You plug in a second monitor and nothing happens: the screen says **No Signal**, or Windows or macOS simply doesn't list it. Most of the time the cause is simple and you can fix it in a few minutes.

The usual culprits are **the wrong input source, a loose or faulty cable, a USB-C port or hub that doesn't carry video, the wrong projection mode, or a graphics driver that needs a restart**. Here's how to find which one, step by step.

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

<figure><img src="/images/posts/second-monitor-not-detected-connections.svg" alt="Diagram of three ways to connect a second monitor to a laptop: a direct HDMI or DisplayPort cable, a USB-C cable from a port that supports DisplayPort Alt Mode or Thunderbolt, and a USB-C dock or hub, which may need its own power and driver" width="640" height="420" loading="lazy" /><figcaption>Not every USB-C port or hub carries video.</figcaption></figure>

## 4. Set the projection mode to Extend

If the [projection mode](https://support.microsoft.com/en-us/windows/hardware/display-graphics/how-to-use-multiple-monitors-in-windows) is set to **PC screen only**, Windows ignores the second monitor. If it's set to **Duplicate**, both screens show the same picture.

**Fix:**

1. Press **Windows key + P**.
2. Choose **Extend** to use the monitors as one big desktop, or **Duplicate** to mirror them.
3. If you choose **Second screen only** by mistake and your laptop screen goes black, press Windows key + P again and pick Extend.

## 5. Restart or update the graphics driver

A graphics driver that's stuck or out of date can stop Windows from seeing new displays.

**Fix:**

1. Press **Windows key + Ctrl + Shift + B**. The screen blinks and you may hear a beep as Windows restarts the graphics driver.
2. If that doesn't help, **restart the computer** with the monitor plugged in and turned on.
3. Update the graphics driver from Windows Update or the maker of your graphics chip or laptop. See [how to update drivers in Windows 11](/pc-laptops/update-drivers-windows-11/) for the safest way to do it.

## 6. Check USB-C ports, hubs and docks

Many laptops have USB-C ports that carry data and charging but **not video**. A port needs to support **DisplayPort Alt Mode, Thunderbolt or USB4** to [send a picture directly to a monitor](https://support.microsoft.com/en-us/windows/hardware/usb/fix-usb-c-problems-in-windows).

**Fix:**

- Look for a **DisplayPort** or **Thunderbolt** symbol next to the port, or check your laptop's specs.
- Plug the monitor straight into the laptop to rule out the hub or dock.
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

## Detected but the screen stays black?

If the computer lists the second monitor but it stays black or flickers:

1. Press Windows key + P and choose **Extend** (Windows), or check the arrangement in Displays settings (Mac).
2. Lower the resolution and refresh rate as in fix 7.
3. Make sure the monitor is on the correct input and not in a power saving mode.
4. Try a different cable, since a cable can be good enough to be detected but not to carry a stable picture.
5. If the screen flickers instead, see [screen flickering on Windows](/gadgets/screen-flickering/).

## When to call a pro

Get help from a computer repair shop or the maker's support if:

- The monitor shows nothing at all, not even its own menu, on any device. The monitor may need repair or replacement.
- The same port on your computer fails with every cable and monitor you try.
- A desktop graphics card stops showing any picture or the computer crashes when you connect a monitor.
- The computer or monitor is still under warranty. Contact the maker before opening anything.
