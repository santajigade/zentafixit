---
title: "Monitor Says No Signal? 9 Fixes for Windows and Mac"
description: "Monitor says No Signal while the PC is on? Check the input source, cable, graphics card port, Windows + P, resolution, sleep and Mac display settings."
pubDate: 2026-11-03
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-03
updatedDate: 2026-12-26
category: gadgets
subcategory: monitors-and-displays
tags: [monitor, no-signal, hdmi, displayport, graphics card, windows 11, second monitor]
image: { src: /images/featured/monitor-no-signal.webp, alt: "Illustration of a computer monitor with a blank screen and a loose display cable" }
difficulty: easy
time: 5 to 30 min
risk: low
tools: [A spare HDMI or DisplayPort cable, Your monitor's buttons or remote]
symptoms:
  - { label: "No Signal as soon as I plug it in", to: "1-select-the-right-input-source" }
  - { label: "New desktop PC, monitor stays black", to: "3-plug-into-the-graphics-card-not-the-motherboard" }
  - { label: "Second monitor says No Signal", to: "4-check-the-windows-projection-mode" }
  - { label: "No Signal after sleep", to: "5-wake-the-pc-and-reset-the-graphics-driver" }
  - { label: "Black after changing a setting", to: "6-lower-the-resolution-or-refresh-rate" }
  - { label: "No picture even at startup", to: "no-signal-even-when-the-pc-starts" }
faq:
  - q: "Why does my monitor say no signal when the PC is on?"
    a: "The monitor isn't receiving a picture on the input it's set to. Usually it's on the wrong input, the cable is loose or plugged into the motherboard instead of the graphics card, or Windows isn't sending a picture to that screen. Check those first."
  - q: "Can a bad cable cause No Signal?"
    a: "Yes. A damaged cable, a bent connector or a cable too slow for the resolution and refresh rate can give a blank screen. Try a known-good cable, and avoid long chains of adapters while testing."
  - q: "Why does my monitor say no signal after waking from sleep?"
    a: "The PC or monitor may not have woken fully, or the graphics card didn't re-detect the screen. Move the mouse and press a key, then try Windows + Ctrl + Shift + B. Updating the graphics driver often fixes repeat cases."
  - q: "How do I fix No Signal on a second monitor?"
    a: "Press Windows + P and choose Extend or Duplicate. Then open Settings > System > Display, click Detect under Multiple displays, and check the second monitor's input source and cable."
  - q: "Does a USB-C cable work for a monitor?"
    a: "Only if your PC's USB-C port supports video output (often marked with a DisplayPort or Thunderbolt symbol) and the cable supports video. Many USB-C ports and charge-only cables don't carry a picture."
  - q: "How do I know if my monitor is broken or the PC is the problem?"
    a: "Connect the monitor to another device, such as a laptop or game console, with a known-good cable. Many monitors also have a built-in self-test or self-diagnosis in their menu. If the monitor shows its menu and passes the test, the problem is the cable or the PC."
  - q: "Why does my monitor say No Signal on a Mac?"
    a: "Check the cable and any adapter, connect directly instead of through a dock, then open System Settings > Displays, hold the Option key and click Detect Displays. On Apple silicon laptops, allow the display if macOS asks to let the accessory connect."
---

A monitor says **No Signal** when it is powered on but isn't receiving a picture on the input it's set to. The fix is usually to select the **right input source**, reseat or swap a **loose or faulty cable**, move the cable from the **motherboard port to the graphics card**, or get **Windows (or macOS) to send a picture** to that screen.

The message itself is a good sign: the monitor works well enough to show it. It is also normal for a few seconds while the PC starts, and while the PC is asleep or off (some monitors say "Power Save Mode" instead).

Work through these fixes in order. The quick ones come first.

<figure><img src="/images/posts/monitor-no-signal-flow.svg" alt="Flowchart: check the monitor's input source and both cable ends; then ask whether you see the PC maker's logo or BIOS screen when the PC starts; if no, check the GPU port, another cable and whether the PC starts; if yes, the problem is in Windows: projection mode, resolution, sleep or the graphics driver" width="640" height="430" loading="lazy" /><figcaption>A picture at startup means the hardware path works.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Use the monitor's buttons to pick the input your cable is in, and reseat the cable at both ends. On a desktop with a graphics card, plug into the card's ports, not the motherboard's. If you see a picture during startup but not in Windows, press Windows + P and choose Extend or Duplicate.</p></div>

## How to tell what's causing it: quick test

1. **Check the monitor's power light.** No light means a power problem, not a signal problem. Check the power cable and outlet.
2. **Restart the PC and watch the screen.** Do you see the PC maker's logo, the motherboard logo or a BIOS message?
    - **Yes, then it goes black:** the cable and port work. The problem is in Windows (fixes 4 to 7).
    - **No picture at all:** check input, cable and port (fixes 1, 2, 3 and 8), then the "even when the PC starts" section.
3. **Try another screen** (a TV works) with the same cable and port. If that one works, focus on the monitor's input and settings.
4. **Power cycle everything.** Turn off the PC and monitor, unplug both (and any dock or switch) for about 30 seconds, reconnect and turn them back on.

## 1. Select the right input source

Most monitors have two or more inputs, such as HDMI 1, HDMI 2, DisplayPort and USB-C. If the monitor is watching a different one from where your cable is plugged in, you get No Signal.

**Fix:**

- Press the monitor's **Input** or **Source** button, or open its menu, and choose the port your cable is in. Port names are printed next to each socket.
- If the monitor has an **auto input** or **auto source** setting, turn it on so it finds the active input.
- Give it a few seconds after switching. Some monitors take a moment to lock on.
- If two devices are connected and auto input is on, the monitor may jump to the other one. While testing, connect **only one video cable**.

## 2. Reseat the cable at both ends

A connector pushed only partway in, or one that worked loose when the desk was moved, is a common cause.

**Fix:**

1. Turn off the monitor.
2. Unplug the cable at **both** the monitor and the PC, then push each end in firmly. DisplayPort plugs usually click in. Some DVI and VGA plugs have screws to tighten.
3. Turn the monitor back on.
4. Check the connectors for bent pins or damage, and make sure the cable isn't pulled tight or kinked.

## 3. Plug into the graphics card, not the motherboard

On a desktop PC with a separate graphics card, the video ports on the motherboard (near the USB ports, higher up on the back) are usually turned off. The working ports are on the **graphics card**, lower down in a horizontal slot.

<figure><img src="/images/posts/monitor-no-signal-ports.svg" alt="Back of a desktop PC: video ports on the motherboard panel near the top are marked as usually disabled when a graphics card is installed, and the ports on the graphics card in a horizontal slot lower down are marked as the ones to use" width="640" height="420" loading="lazy" /><figcaption>With a graphics card installed, use its ports, lower down on the back.</figcaption></figure>

**Fix:**

- Move the cable to an HDMI or DisplayPort socket on the graphics card.
- If the PC has no separate graphics card, the motherboard ports are the right ones.
- Laptops have only one set of video ports, so this doesn't apply to them.

## 4. Check the Windows projection mode

Windows can [send the picture to only one screen](https://support.microsoft.com/en-us/windows/hardware/display-graphics/how-to-use-multiple-monitors-in-windows). If it's set to "PC screen only" on a laptop or "Second screen only," the other screen gets nothing. This is the usual cause when a **second monitor** or a laptop's external monitor shows No Signal.

**Fix:**

1. Press **Windows + P** on the keyboard.
2. Choose **Duplicate** or **Extend**. If the screen you need is still blank, press Windows + P again and try the other options.
3. Open **Settings > System > Display**. Under **Multiple displays**, click **Detect**.
4. If both screens are listed, select the blank one and make sure it isn't set to disconnect.

## 5. Wake the PC and reset the graphics driver

If the monitor shows No Signal after the PC has been idle, the PC may still be asleep, or the graphics card may have lost track of the screen while it slept.

**Fix:**

- Move the mouse and press a key. Press the PC's power button briefly if nothing happens (don't hold it).
- Press **Windows + Ctrl + Shift + B**. Windows [restarts the graphics driver](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows), and you may hear a beep. This often brings the picture back.
- Turn the monitor off and on with its own button while the PC is awake.
- If this happens often, update the graphics driver (fix 8). Some monitors also have a deep sleep or power saving option for DisplayPort that can cause wake problems. Check your monitor's manual.

## 6. Lower the resolution or refresh rate

If you changed the resolution or refresh rate and the screen went blank, the monitor can't display what the PC is sending. It may show No Signal, "Out of Range" or "Input not supported."

**Fix:**

- **Wait about 15 seconds.** Windows reverts a display change you don't confirm.
- If it happened when a game started, press **Alt + Enter**. In many games this switches to windowed mode, so you can lower the game's resolution or refresh rate.
- If it stays blank, connect a different screen, open **Settings > System > Display**, and choose the **Recommended** resolution. Under **Advanced display**, choose a lower refresh rate.
- No other screen? Use low-resolution mode. If Windows is interrupted while starting two or three times in a row (hold the power button to turn it off as the logo shows), it opens the blue recovery screen. Choose **Troubleshoot > Advanced options > Startup Settings > Restart**, then **Enable low-resolution video**, and fix the setting from there.
- High refresh rates often need DisplayPort or [a newer HDMI port and cable](https://www.hdmi.org/resource/cables). Check what your monitor supports on each input.

## 7. Try another cable, port or adapter

Cables do fail, sometimes only at higher resolutions. Adapters (USB-C to HDMI, DisplayPort to HDMI and others) add another thing to go wrong.

**Fix:**

- Swap in a **known-good cable** of the same type.
- Try a **different port** on both the PC and the monitor.
- Remove adapters, docks and switches while testing, and connect directly.
- Look inside both ports for dust, bent pins or damage. Blow out dust; don't push anything metal into a port.
- For **USB-C**, make sure the PC's port supports video (often marked with a DisplayPort or Thunderbolt symbol) and the cable isn't a charge-only cable. A USB-C adapter must support DisplayPort Alt Mode or Thunderbolt to carry a picture.
- If the blank screen is the second of two **daisy-chained DisplayPort monitors**, update the monitors' firmware (see fix 8).

If you're working with a TV rather than a monitor, many of the same checks apply. See [TV says No Signal on HDMI](/tv-audio/tv-no-signal-hdmi/) for TV-specific fixes.

## 8. Update or reinstall the graphics driver

A broken or outdated graphics driver can leave Windows unable to drive a screen, especially after a big Windows update.

**Fix:**

1. Connect a screen that works, or use the laptop screen.
2. Install the latest driver from Windows Update, your PC maker, or the graphics chip maker. See [how to update drivers in Windows 11 safely](/pc-laptops/update-drivers-windows-11/).
3. If the problem started right after a driver update, roll that driver back in **Device Manager > Display adapters**.
4. Check the monitor maker's support site for a **firmware update** for your model (Samsung, for example, posts monitor firmware in its Download Center). Firmware fixes some wake and DisplayPort problems.

If you see the Windows logo at startup but the screen goes black once you sign in, see our [Windows 11 black screen fixes](/pc-laptops/windows-11-black-screen/).

## 9. On a Mac: reconnect and detect the display

macOS can also fail to pick up an external monitor, especially through a hub or after sleep.

**Fix:**

1. Connect the monitor **directly** to the Mac, not through a hub or dock, and check that any USB-C adapter supports the monitor's resolution and refresh rate.
2. Unplug the monitor's video cable and its power cable, then reconnect both.
3. Put the Mac to sleep and wake it. On a MacBook, close the lid for a few seconds and open it again.
4. Choose **Apple menu > System Settings > Displays**, hold the **Option** key and click **Detect Displays**.
5. On an Apple silicon MacBook, if macOS asks whether to allow the accessory to connect, allow it. Otherwise the screen stays dark.
6. Using a MacBook with the lid closed? It must be on power with an external keyboard and mouse connected.
7. Restart the Mac and install any macOS updates.

## No Signal even when the PC starts?

If you never see a logo or BIOS screen, Windows isn't the problem yet:

- **Check the PC is really running.** Fans spinning, lights on, and no long beep pattern. Some motherboards have status lights that show which part failed. Check its manual.
- **Graphics card power:** many cards need one or more power cables from the power supply. Check they're fully clipped in.
- **Reseat parts** if you're comfortable: with the PC unplugged, reseat the graphics card and memory.
- **Test the monitor** with another device, such as a laptop or game console. If nothing shows on any input, the monitor may be faulty.
- **Run the monitor's self-test** if it has one. On Samsung models that offer it, look under **Menu > Support > Self Diagnosis > Picture Test** (menu names vary by model). Dell monitors have a self-test that runs with all video cables unplugged; check your manual for the steps. If the monitor passes, the fault is in the cable or the PC.
- On a **second monitor** that Windows doesn't list at all, see [second monitor not detected](/gadgets/second-monitor-not-detected/).

## When to call a pro

Get help from the maker or a repair shop if:

- The monitor shows No Signal with every device, cable and input.
- The PC shows no picture on any screen, even after reseating the graphics card and memory.
- You smell burning or see damage on a port or cable.
- A port feels loose or wobbles when the cable is plugged in.
