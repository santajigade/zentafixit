---
title: "Nest Thermostat Says No Power to Rh Wire? 7 Causes and Fixes"
description: "Nest says No power to Rh wire, or shows E298, E448 or M20? Check the furnace switch, door, float switch, board fuse and the Rh wire itself, in that order."
pubDate: 2027-01-01
reviewedBy: Santaji Gadepatil
reviewedDate: 2027-01-01
category: smart-home
subcategory: smart-thermostats
tags: [nest, nest thermostat, rh wire, no power, e298, e448, smart thermostat, hvac]
image: { src: /images/featured/nest-no-power-to-rh-wire.webp, alt: "Illustration of a round smart thermostat pulled off its wall base with a loose power wire and a warning mark beside it" }
difficulty: easy
time: 15 to 45 min
risk: caution
tools: [Phone with the Google Home or Nest app, Flashlight, Wire stripper, Small screwdriver, Multimeter (optional)]
symptoms:
  - { label: "Heat and AC are both dead too", to: "1-the-furnace-or-air-handler-is-switched-off" }
  - { label: "Started after a filter change", to: "2-the-furnace-door-is-not-fully-closed" }
  - { label: "AC was running, water near the unit", to: "3-a-clogged-ac-drain-tripped-the-float-switch" }
  - { label: "Right after I installed the Nest", to: "5-the-rh-wire-is-loose-or-poorly-stripped" }
  - { label: "Old thermostat had Rh and Rc wires", to: "7-two-transformers-or-a-failed-transformer" }
  - { label: "Alert keeps coming back", to: "alert-keeps-coming-back" }
faq:
  - q: "What does No power to Rh wire mean on a Nest?"
    a: "The thermostat can't detect 24 V on the wire in its Rh (or R) connector. The Rh wire carries power from the heating system's transformer, so no voltage there usually means the furnace or air handler is off, a safety switch or fuse has cut power, or the wire itself isn't making contact."
  - q: "What are Nest error codes E298, E448 and M20?"
    a: "Google groups them under the same No power alert on the Nest Thermostat and Nest Learning Thermostat (4th gen). E448 reads No system power. All three point to the same checks: system power first, then the wiring, then a C wire or the Nest Power Connector."
  - q: "Is the Rh wire the same as the R wire?"
    a: "Both are 24 V power wires from the HVAC transformer. Rh powers heating and Rc powers cooling. Most homes have one transformer and one R wire, which then powers both. If you have separate Rh and Rc wires, you likely have two transformers, and Google suggests having a pro look at that setup."
  - q: "Can a blown fuse cause No power to Rh wire?"
    a: "Yes. Many furnace and air handler control boards have a small fuse, often 3 or 5 amps, on the 24 V side. A shorted thermostat wire can blow it, and then no wire gets power. Replace it only with the same rating and find the short, or it will blow again."
  - q: "Why does the alert show up after I changed the furnace filter?"
    a: "Most furnaces have a door safety switch that cuts power when the blower panel is off or loose. If the panel isn't seated fully after a filter change, the thermostat loses power. Push the door firmly into place and the alert should clear within a few minutes."
  - q: "Will a Nest Power Connector fix No power to Rh wire?"
    a: "Only if power is reaching the thermostat but isn't steady enough. If the Rh wire has no voltage at all, the problem is upstream (switch, fuse, door or float switch), and a power accessory won't help until that's fixed."
---

When a Nest thermostat says **No power to Rh wire**, it can't detect the 24 V that normally comes up the Rh (or R) wire from your furnace or air handler. The thermostat itself is rarely the problem. The usual causes are **a furnace switch or breaker that's off**, **a blower door that isn't closed**, **a float switch tripped by a clogged AC drain**, **a blown fuse on the control board**, or **a loose Rh wire** behind the thermostat.

On the Nest Thermostat and Nest Learning Thermostat (4th gen), Google files this under a general **No power** alert, with help codes **E298, E448 or M20** (E448 reads "No system power"). The checks are the same whichever wording you see. Work from the furnace back to the wall, because most of these fixes take a minute once you find them.

<figure><img src="/images/posts/nest-no-power-to-rh-wire-power-path.svg" alt="Diagram of the power path from the furnace transformer through the control board fuse, the door switch and the condensate float switch, up the Rh wire to the Nest thermostat, with each break point marked" width="640" height="400" loading="lazy" /><figcaption>Power has to pass every one of these points to reach the Nest.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Check that the furnace or air handler has power (breaker and service switch), its blower door is fully closed and its condensate drain isn't backed up. If all of that is fine, pull the Nest off its base, reseat and restrip the Rh wire, and check the control board fuse. No voltage at the board means a technician should test the transformer.</p></div>

> **Safety first:** Thermostat wires carry only about 24 V, but the furnace or air handler runs on **120 V or 240 V**. Turn the system off at the breaker or service switch before you touch any wire, which Google also says [prevents damage to the wires and thermostat](https://support.google.com/googlenest/answer/10191637). Never open gas valve or burner panels, and stop if you smell gas or burning.

## How to tell what's causing it: quick test

1. **Open the wiring screen in the app or on the thermostat.** Go to Settings, then Equipment (on the 4th gen, Equipment, then Wiring info). Wires shown in grey aren't sending voltage.
2. **Every wire grey?** The whole HVAC system has no power. Start with causes 1 to 4 at the furnace or air handler.
3. **Only Rh (or R) grey, others fine?** The problem is that one wire or its connector. Go to causes 5 and 6.
4. **Just installed the Nest, or swapped wires?** Check causes 5 to 7 first, since a setup mistake is the most likely reason.
5. **Alert appears only in summer or only in winter?** Note which equipment was running. A float switch (cause 3) trips while cooling; a furnace door or fuse problem shows up whenever power is needed.

## 1. The furnace or air handler is switched off

Most furnaces and air handlers have a **service switch** that looks like an ordinary light switch, on the unit or on a wall or ceiling joist nearby. It's easy to flip by mistake. The breaker for the HVAC system can also trip, especially after a power outage or storm.

**Fix:**

- Find the service switch and make sure it's on. Some homes have one switch for the furnace and another for the outdoor unit.
- At the breaker panel, look for a breaker labeled furnace, air handler or HVAC. If it's tripped, push it fully to OFF, then back to ON.
- Wait a few minutes, then check the Equipment screen again. If the breaker trips again right away, leave it off and call a technician.

## 2. The furnace door is not fully closed

Nearly every furnace has a **door safety switch** (a small push button behind the blower panel). When the panel is off or loose, the switch cuts power, and the thermostat loses its Rh supply. This is the most common cause right after a **filter change**. Google's wire guide notes that some systems won't turn on unless the panel is fully closed.

**Fix:**

- Lift the lower blower door back into its slots and press it in until it sits flush. Some doors need a firm push at the bottom to reach the switch.
- Tighten any screws or latches that hold it.
- The alert should clear within a few minutes. If it doesn't, move on.

## 3. A clogged AC drain tripped the float switch

Air conditioners, heat pumps and high-efficiency furnaces make water that drains away through a pipe. Many have a **float switch** in the drain pan or line. If the drain clogs and water backs up, the switch cuts 24 V power so the system stops making more water, and that also cuts power to the thermostat. The Department of Energy lists [clogged drain channels](https://www.energy.gov/energysaver/maintaining-your-air-conditioner) as a routine maintenance item.

**Fix:**

1. Turn the system off at the breaker or service switch.
2. Look for water in the pan under the indoor unit or a small switch clipped to the drain pipe.
3. Remove the water with a wet/dry vacuum or towels.
4. Clear the drain line. A wet/dry vacuum held to the outside end of the line often pulls the clog out. Our guide to an [AC leaking water inside](/hvac/ac-leaking-water-inside/) covers this step by step.
5. Once the water drops, the float lowers and power returns. Turn the system back on.

## 4. A blown fuse on the control board

Many furnace and air handler control boards have a small **automotive-style fuse** (often 3 or 5 amps) on the 24 V side. If a thermostat wire touched another wire or bare metal, the fuse blows and every wire goes dead. Google warns that a common wire in the wrong Nest connector [may blow a fuse](https://support.google.com/googlenest/answer/9452748) on your system.

<figure><img src="/images/posts/nest-no-power-to-rh-wire-flow.svg" alt="Flowchart: if all wires are grey check the breaker, service switch, door and float switch, then the board fuse; if only Rh is grey, reseat and restrip the wire and check the connector; if separate Rh and Rc wires exist, call a pro" width="640" height="440" loading="lazy" /><figcaption>All wires grey points to the furnace. Only Rh grey points to the wire.</figcaption></figure>

**Fix:**

1. Turn off power at the service switch or breaker.
2. Remove the blower door and find the fuse on the control board. Note its amp rating.
3. Pull it and look at the metal strip inside. A break or dark scorch means it's blown.
4. Replace it with a fuse of the **same amp rating** only. Never use a higher rating or a piece of wire.
5. Before you restore power, find the short: look for a nicked thermostat wire at the board, the wall, or where the cable passes metal, and check that no bare copper ends touch each other.
6. If the new fuse blows as soon as power returns, stop and call a technician.

## 5. The Rh wire is loose or poorly stripped

Nest connectors grip the wire with a spring tab. A wire that's bent, too short, oxidized or not pushed in far enough may look connected but make no contact. This is the usual cause when the alert appears **right after installation**.

**Fix:**

1. Turn the system off at the breaker or service switch.
2. Pull the Nest display straight off its base.
3. Press down the Rh (or R) connector tab, pull the wire out and straighten the end.
4. Strip it so about 1/3 to 1/2 inch of clean copper shows. Cut off any green or dull end first.
5. Push it in until it stops, then let the tab go. The tab should stay down. If it pops up, the wire isn't seated.
6. Put the display back, restore power and check the Equipment screen.

## 6. The wire is in the wrong connector or entered wrong in the app

If the power wire went into a different connector, or the app setup recorded the wiring differently from what's on the base, the Nest looks for power on an empty terminal. Nest thermostats **don't use jumper wires**, so a small jumper from an old thermostat between Rh and Rc should not be carried over.

**Fix:**

- Compare the wire labels on your old thermostat photo (or the wire letters at the furnace control board) with the connectors on the Nest base. Our [thermostat wire colors guide](/hvac/thermostat-wire-colors/) explains what each letter does, since colors alone don't prove anything.
- If you have a single R wire, put it where the Nest app's setup tells you to for your model.
- Re-run the wiring step in the app so what's recorded matches what's connected.

## 7. Two transformers or a failed transformer

If your old thermostat had **separate Rh and Rc wires** with no jumper, the heating and cooling equipment may each have their own transformer. If only the cooling side has power (for example, the boiler or furnace is off for service), the Nest can report no power on Rh. Google recommends having a professional look at dual-transformer systems.

A transformer can also simply fail. Then the board gets no 24 V at all, even with the breaker, door and fuse all fine.

**Fix:**

- With a multimeter set to AC volts, a comfortable DIYer can check for roughly 24 V between R and C at the control board. No reading with power on points to the transformer or the board.
- Leave transformer replacement and dual-transformer wiring to an HVAC technician.

## Alert keeps coming back?

If the alert clears and then returns every few days, power is reaching the thermostat but isn't steady. That's a different problem from a dead Rh wire.

- **No C wire:** Nest models can charge themselves through the heating or cooling wires, but some systems can't supply enough power that way. Google's fix is a C wire or the **Nest Power Connector**. Our guide to a [C-wire adapter](/hvac/thermostat-c-wire-adapter/) compares the options.
- **A float switch that trips and resets:** a partly clogged drain can let water rise and fall. Clear the line fully and consider a professional drain cleaning.
- **A loose door or connection at the board:** a door switch that only just touches, or a thermostat wire that's barely held in the board's screw terminal, can drop out when the blower vibrates.
- **Screen also going dark?** See our guide to a [thermostat screen that's blank](/smart-home/thermostat-blank-screen/), including Nest battery and light patterns.

## When to call an HVAC technician

Call a licensed HVAC technician if:

- The breaker trips again, or a new control board fuse blows as soon as power returns.
- You measure no 24 V at the board, or you have separate Rh and Rc wires and aren't sure how they're wired.
- The drain pan keeps filling even after you clear the line.
- You see scorch marks on the board or wires, or smell burning or gas.

In winter, if the furnace is down for long, keep the house warm safely and protect pipes from freezing while you wait for the visit.
