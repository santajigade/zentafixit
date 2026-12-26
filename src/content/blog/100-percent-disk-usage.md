---
title: "100% Disk Usage in Windows 11 or 10? 9 Fixes That Work"
description: "Windows stuck at 100% disk usage in Task Manager? Find the app causing it, tame indexing, updates and scans, free up space, repair files and check the drive."
pubDate: 2026-11-17
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-17
updatedDate: 2026-12-26
category: pc-laptops
subcategory: slow-pc-fixes
tags: [windows 11, windows 10, disk usage, task manager, slow pc, hard drive, ssd]
image: { src: /images/featured/100-percent-disk-usage.webp, alt: "Illustration of a laptop screen showing a full usage bar next to a hard drive with a spinning platter" }
difficulty: easy
time: 15 to 60 min
risk: low
tools: [Task Manager, Windows Security, An external drive for backups (recommended)]
symptoms:
  - { label: "One app is at the top of the Disk column", to: "2-find-the-app-using-the-disk" }
  - { label: "It started after a Windows update", to: "3-let-windows-update-finish" }
  - { label: "Disk is busy right after startup", to: "6-cut-down-startup-apps" }
  - { label: "Clicking sounds or very slow file opening", to: "8-check-the-drive-for-errors-and-health" }
  - { label: "My PC has a hard drive, not an SSD", to: "9-upgrade-a-hard-drive-to-an-ssd" }
faq:
  - q: "Is 100% disk usage bad?"
    a: "Short bursts are normal, for example while Windows starts, installs updates or copies files. If it stays at or near 100% for a long time and the PC is slow, something is using the drive too much or the drive is too slow or failing."
  - q: "Why is my disk at 100% when I'm not doing anything?"
    a: "Background tasks are the usual cause: Windows Update, search indexing, an antivirus scan, cloud sync like OneDrive, or apps that launch at startup. Sort the Disk column in Task Manager to see which one."
  - q: "Can I turn off SysMain to fix 100% disk usage?"
    a: "You can stop it as a test. SysMain preloads apps you use often, which helps on many PCs but can keep an older hard drive busy. If stopping it makes no difference, set it back to Automatic."
  - q: "Does more RAM fix 100% disk usage?"
    a: "It can if the PC is short on memory. When RAM fills up, Windows moves data to the page file on the disk, which keeps the drive busy. Check the Memory graph in Task Manager. If it's nearly full most of the time, more RAM helps."
  - q: "Will an SSD fix 100% disk usage?"
    a: "On a PC with a spinning hard drive, it's usually the biggest single improvement. An SSD handles many small reads and writes far faster, so the same background work finishes quickly instead of keeping the drive pinned."
  - q: "Why is the disk at 100% when no app in Task Manager is using much?"
    a: "The drive itself may be the bottleneck. A slow or failing hard drive can sit at 100% while doing little work. On some Windows 10 PCs with certain SSDs, a storage driver problem (StorAHCI.sys in MSI mode) makes Windows keep resetting the drive. Check drive health first, then the storage driver and firmware."
  - q: "Can low disk space cause 100% disk usage?"
    a: "It can make things worse. Microsoft notes that a nearly full drive can slow the PC and block updates, and Windows has less room for its page file and temporary files. Use Settings > System > Storage > Cleanup recommendations to clear space."
  - q: "Can 100% disk usage damage my computer?"
    a: "High usage by itself doesn't harm a healthy drive. But a drive that's failing can show high usage and long delays, so check its health and back up your files if you see warnings, clicking or errors."
---

100% disk usage in Windows means your drive is reading or writing as fast as it can, so everything else waits for it. To fix it, open Task Manager, sort by the Disk column and deal with whatever sits at the top; if nothing stands out, the drive itself (often an old hard drive) is the bottleneck. Apps open slowly, the Start menu lags and the PC feels frozen, even when the processor is barely working.

The most common causes are **Windows Update or search indexing working in the background**, **an antivirus scan or cloud sync**, **too many startup apps**, **low memory**, and **an older spinning hard drive** that just can't keep up. A failing drive can cause it too, so it's worth checking.

<figure><img src="/images/posts/100-percent-disk-usage-flow.svg" alt="Flowchart: restart and wait 10 minutes; if disk usage drops, it was a temporary task. If not, sort Task Manager by Disk. If one app is at the top, deal with that app. If not, check memory; if memory is nearly full, close apps or add RAM. If memory is fine, check drive health and type, and consider an SSD" width="640" height="460" loading="lazy" /><figcaption>Find what is using the disk before you change any settings.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Restart, then give Windows 10 minutes to finish background work. If the disk is still at 100%, open Task Manager, sort by Disk and deal with the app at the top. If no single app stands out, check memory and the drive's health. On a PC with a hard drive, upgrading to an SSD is usually the real fix.</p></div>

> **Back up first:** If you hear clicking, see disk errors, or files take very long to open, copy your important files to an external drive or cloud storage before you try anything else. A failing drive can stop working without more warning.

## How to find what's using the disk: quick test

1. **Open Task Manager** with Ctrl + Shift + Esc. Choose More details if you only see a small window.
2. **Click the Disk column header** on the Processes tab to sort by disk use, highest first.
3. **Watch for a minute.** Note the app or service that stays at the top.
4. **Open the Performance tab** and click your disk. Note whether it says SSD or HDD, and look at the Memory graph too.
5. **Check the time.** Is it right after startup, after an update, or all the time?

Menu names below match current Windows 11 and are similar in Windows 10. They can vary slightly between versions.

## 1. Restart and give it time

Right after startup or an update, Windows and your apps do a lot of disk work: loading, updating and indexing. On a hard drive, this can keep the disk at 100% for several minutes.

**Fix:**

- Choose **Restart** from the Start menu (it's a fuller restart than Shut down and power on with Fast Startup).
- Leave the PC alone for 10 to 15 minutes, plugged in. If usage drops and stays low, it was a temporary task.

## 2. Find the app using the disk

Task Manager tells you exactly which app or service is busiest.

<figure><img src="/images/posts/100-percent-disk-usage-task-manager.svg" alt="Simplified Task Manager Processes tab with the Disk column header highlighted and sorted from highest to lowest, showing an example app at the top of the list, plus a note to right-click a process to search online or open its file location" width="640" height="400" loading="lazy" /><figcaption>Click the Disk column header to sort. The top entry is your suspect.</figcaption></figure>

**Fix:**

- If it's an app you recognize (a game launcher, a browser, a photo app), close it or update it.
- If you don't recognize it, right-click it and choose **Search online** to learn what it is before you end it.
- For more detail, open **Resource Monitor** (type it in Start), go to the **Disk** tab and see which files each process is reading and writing.
- Don't end processes you don't recognize just to make the number drop. Some are needed by Windows.

## 3. Let Windows Update finish

Windows Update downloads and installs in the background, and it can keep the disk busy for a long time, especially on hard drives.

**Fix:**

- Go to **Settings > Windows Update** and see if anything is downloading or waiting to install.
- Let it finish and restart when asked.
- If an update seems stuck for hours, see [Windows 11 update stuck](/pc-laptops/windows-11-update-stuck/).

## 4. Pause search indexing or SysMain (as a test)

**Windows Search** builds an index of your files so search is fast. **SysMain** preloads apps you use often. Both are helpful on most PCs, but either can keep an older hard drive busy.

**Fix:**

1. Press Windows + R, type `services.msc` and press Enter.
2. Find **Windows Search**, right-click it and choose **Stop**. Watch Task Manager for a few minutes.
3. Do the same for **SysMain** if usage is still high.
4. If one of them was the cause, you can open it again (double-click), set **Startup type** to **Manual** or **Disabled**, and click OK. Search will be slower if you disable Windows Search.
5. If stopping them made no difference, start them again and leave them set as they were (usually Automatic).

## 5. Check antivirus scans and cloud sync

A full antivirus scan reads every file on the drive. Cloud sync apps like OneDrive, Google Drive or Dropbox can keep the disk busy while they upload or download.

**Fix:**

- In **Windows Security > Virus & threat protection**, see if a scan is running. Let it finish, or schedule scans for a time you're not using the PC.
- Run only one antivirus program. Two real-time scanners fighting each other cause heavy disk use. If you installed another antivirus, [Microsoft Defender normally turns](https://support.microsoft.com/en-us/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app) its real-time protection off on its own.
- Pause cloud sync from its icon near the clock while you work, and let it catch up later.
- If usage is high and you can't find a reason, run a full scan in Windows Security to rule out malware.

## 6. Cut down startup apps

Every app that starts with Windows reads from the disk at the same moment. On a hard drive, that pile-up keeps the disk at 100% for a long time after you log in.

**Fix:**

- [Open Task Manager](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows) and go to **Startup apps** (called the Startup tab in Windows 10).
- Disable apps you don't need right away: chat apps, updaters, launchers, helper tools. Leave security software and drivers for touchpads, audio or graphics alone.
- Restart and compare.

For more ways to speed up a slow PC, see [computer running slow on Windows](/pc-laptops/computer-running-slow-windows/).

## 7. Check whether memory or drive space is low

When RAM is full, Windows moves data out to the page file on the disk. That paging keeps the disk busy and makes everything slow. A nearly full drive adds to it, since Windows has less room for the page file, updates and temporary files.

**Fix:**

- In Task Manager's **Performance** tab, click **Memory**. If it's close to full most of the time, that's part of the problem.
- Close browser tabs and apps you aren't using.
- Leave the page file on its default setting, which Windows manages. Turning it off can cause crashes. If someone changed it, press Windows + R, type `sysdm.cpl`, then go to **Advanced > Performance Settings > Advanced > Change** and tick **Automatically manage paging file size for all drives**.
- If memory is always nearly full with your normal apps, adding RAM is the fix, if your PC can be upgraded. See [how to add RAM to a laptop](/pc-laptops/how-to-add-ram-to-laptop/) and check the maker's support page for your model.
- Check free space in **Settings > System > Storage**. If the C: drive is nearly full, open **Cleanup recommendations** and clear temporary files, large or unused files and apps you don't use.

## 8. Check the drive for errors and health

A failing drive retries reads over and over, which can show as 100% usage with very slow response.

**Fix:**

1. **Back up your important files first.**
2. Right-click Start and open **Terminal (Admin)** or **Windows PowerShell (Admin)**.
3. Type `Get-PhysicalDisk` and press Enter. Look at the **HealthStatus** column. Anything other than Healthy is a warning.
4. Type `chkdsk C: /scan` and press Enter to check the file system for errors without restarting.
5. Repair damaged Windows files. In the same admin window, run `DISM.exe /Online /Cleanup-image /Restorehealth`, wait for it to finish, then run `sfc /scannow`. Don't close the window until the scan reaches 100%.
6. Your drive maker may also offer a free diagnostic tool on its support site, and many SSD makers offer firmware updates there. Find your drive's model name in **Device Manager > Disk drives**.

If the drive shows warnings, clicks, or keeps getting errors, replace it soon.

## 9. Upgrade a hard drive to an SSD

If Task Manager's Performance tab says **HDD**, your PC has a spinning hard drive. Hard drives handle lots of small reads and writes slowly, which is exactly what Windows and modern apps do all day. Many PCs with hard drives sit at 100% disk usage simply because the drive can't keep up.

**Fix:**

- Replacing the hard drive with an SSD is usually the biggest speed improvement you can make on an older PC.
- You can clone the old drive to the new one or do a clean Windows install. See [laptop SSD upgrade](/pc-laptops/laptop-ssd-upgrade/) for the steps.
- Check that your PC takes the type of SSD you buy (2.5 inch SATA or M.2), using the maker's specifications for your model.

## Still at 100% after all that?

- Make sure Windows, your drivers and your BIOS are up to date from the PC maker's support page. Our guide to [updating drivers in Windows 11](/pc-laptops/update-drivers-windows-11/) shows where to look.
- **Windows 10 with an SSD and no busy process?** Some SSDs on the built-in AHCI driver stall when MSI mode is on, and Windows keeps resetting the drive. In **Device Manager > IDE ATA/ATAPI controllers**, open **Standard SATA AHCI Controller > Driver > Driver Details**. If it lists `StorAHCI.sys`, the fix is a registry change described in Dell's support article on this issue. Create a restore point first, or ask a repair shop to do it.
- Try a **clean boot**: in `msconfig` on the Services tab, check **Hide all Microsoft services**, then disable the rest and restart. If the problem goes away, turn services back on a few at a time to find the culprit. Undo this when you're done.
- As a last resort, back up your files and [use **Settings > System > Recovery > Reset this PC**](https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc).

## When to call a pro

Get help from a computer repair shop if:

- The drive shows health warnings or makes clicking or grinding sounds and you need data recovered.
- You'd like an SSD installed and Windows moved over for you.
- The PC is still slow after a reset, which can point to a hardware fault.

Most 100% disk problems come down to background work on a slow hard drive. Find the busy process first, then fix that, or upgrade to an SSD for a lasting fix.
