---
title: "How to Test an Outlet With a Multimeter: 120 V and 240 V"
description: "Test an outlet with a multimeter: set AC volts, take the three readings on a 120 V outlet, check a 240 V dryer outlet and learn what each number means."
pubDate: 2026-11-03
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-11-03
updatedDate: 2026-12-26
category: tools
subcategory: multimeters-and-testers
tags: [multimeter, outlets, voltage, testing, wiring, safety]
image: { src: /images/featured/how-to-test-an-outlet-with-a-multimeter.webp, alt: "Illustration of a digital multimeter with red and black probes beside a wall outlet" }
fixcheck: false
difficulty: easy
time: 5 to 15 min
risk: danger
tools: [Digital multimeter (CAT II or CAT III rated), Test probes with finger guards, Plug-in outlet tester (optional)]
symptoms:
  - { label: "Outlet seems dead", to: "3-measure-hot-to-neutral" }
  - { label: "Checking the ground works", to: "4-measure-hot-to-ground" }
  - { label: "Not sure how to set the meter", to: "1-set-the-meter-to-ac-volts" }
  - { label: "Strange or low reading", to: "what-your-readings-mean" }
  - { label: "Testing a GFCI outlet", to: "testing-a-gfci-outlet" }
faq:
  - q: "What should an outlet read on a multimeter?"
    a: "A standard US outlet should read about 120 V between hot and neutral and about 120 V between hot and ground. At the outlet, readings of roughly 110 to 126 V are normal. Neutral to ground should be close to 0 V."
  - q: "What setting do I use on a multimeter to test an outlet?"
    a: "Use AC volts, marked V~ or VAC. On an autoranging meter, just pick V~. On a manual meter, pick the first range above 120 V, such as 200 V or 600 V. Black lead in COM, red lead in the V jack."
  - q: "Is it safe to test an outlet with a multimeter?"
    a: "It's a common, low-risk test if you use a meter and probes rated CAT II or higher, keep your fingers behind the probe guards, work with dry hands and never put the leads in the amps jack. Don't open the outlet box while it's energized."
  - q: "Why does my multimeter show a few volts on a dead outlet?"
    a: "Digital meters are very sensitive and can pick up 'ghost' voltage induced from nearby live wires. A few volts or an unsteady reading on a wire you expect to be dead is usually this effect. Meters with a LoZ (low impedance) mode filter it out."
  - q: "Is a plug-in outlet tester as good as a multimeter?"
    a: "For a quick wiring check, a plug-in tester is easier and catches the common faults like open ground and reversed polarity. It doesn't show the actual voltage, and it can miss some faults, so a multimeter tells you more."
  - q: "How do I test a 240 V dryer or range outlet with a multimeter?"
    a: "Set the meter to AC volts on a range above 240 V. Probe the two hot slots: you should see about 240 V. Then probe each hot slot to the neutral slot: each should read about 120 V. On a 4-slot outlet, neutral to ground should be near 0 V."
  - q: "Can I test an outlet without removing the cover plate?"
    a: "Yes. All three voltage readings are taken through the slots with the cover plate on. You only need to remove the plate and outlet to inspect or replace the wiring, and that should be done with the breaker off."
---

To test an outlet with a multimeter, set the dial to **AC volts (V~)** and put the probes in the short and tall slots: a working US outlet reads **about 120 V**. Then take two more readings, **hot to ground** (about 120 V) and **neutral to ground** (near 0 V), to confirm the ground and the polarity.

Those **three readings** together show a dead circuit, a missing ground or swapped wires. A 240 V dryer or range outlet is tested the same way with one extra reading, covered below.

The test takes a few minutes and you never open the outlet. What matters most is a **properly rated meter**, the **right setting**, and **checking the meter on a known-live outlet first**.

<figure><img src="/images/posts/how-to-test-an-outlet-with-a-multimeter-readings.svg" alt="Face of a US outlet showing the short hot slot, tall neutral slot and round ground hole, with the three probe positions: hot to neutral about 120 V, hot to ground about 120 V, neutral to ground near 0 V" width="640" height="420" loading="lazy" /><figcaption>Three probe positions, three readings. Normal is 120, 120 and near 0.</figcaption></figure>

<div class="key"><strong>Quick answer</strong><p>Set the meter to AC volts (V~), check it on a known-live outlet, then probe the short slot to the tall slot (about 120 V), the short slot to the round hole (about 120 V) and the tall slot to the round hole (near 0 V). Anything else points to a wiring fault.</p></div>

> **Safety first:** You're touching probes to live 120 V contacts. Use a meter and leads rated at least **CAT II 300 V** (CAT III is better), with no cracked insulation. Keep your fingers **behind the probe guards**, work with **dry hands** on a dry floor, and where you can, use **one hand** and keep the other away from anything metal. Never open the outlet box or touch the wires inside while the power is on unless you're a qualified electrician.

## What you need

1. **A digital multimeter** with an AC voltage setting, rated **CAT II 300 V or higher**. CAT III 600 V meters are a common choice for home use and are also suitable for panel work. The rating is printed near the input jacks.
2. **Test leads** with finger guards and a matching or higher CAT rating. Check them for cracks and exposed metal.
3. **A known-live outlet** nearby to prove the meter works.
4. Optional: a **plug-in outlet tester** for a quick second opinion.

## 1. Set the meter to AC volts

**How:**

1. Plug the **black lead into COM** and the **red lead into the V jack** (often marked V with Ω).
2. Turn the dial to **AC volts**, marked **V~** or **VAC**. Don't use DC volts (V with a straight line), which reads wrong on household power.
3. On a **manual-ranging** meter, pick the first range **above 120 V**, such as 200 V or 600 V. Autoranging meters set the range for you.
4. **Never** leave a lead in the **A or mA jack** when measuring voltage. Probing an outlet in the amps jack can short the meter and blow its fuse, or worse.

<figure><img src="/images/posts/how-to-test-an-outlet-with-a-multimeter-setup.svg" alt="Multimeter setup: dial set to V with a wavy line for AC volts, black lead in COM, red lead in the V jack, and a warning never to use the A or mA jack for voltage" width="640" height="400" loading="lazy" /><figcaption>Dial on V~, black in COM, red in V. The amps jacks stay empty.</figcaption></figure>

## 2. Check the meter on a known-live outlet

This is the first half of the **live-dead-live** check electricians use. A meter with a dead battery, a broken lead or the wrong setting reads 0 V, which you could mistake for a dead outlet.

**How:**

1. Pick an outlet you know is working (something plugged into it runs).
2. Measure between the short and tall slots. You should see **about 120 V**.
3. If you don't, check the dial, the leads and the meter's battery before going on.

## 3. Measure hot to neutral

On a US outlet, the **short slot is hot** and the **tall slot is neutral**. The round hole below is ground.

**How:**

1. Put the **black probe in the tall (neutral) slot** first, then the **red probe in the short (hot) slot**. Push the tips in until they touch the metal contacts inside; a tip that only sits in the opening can read 0 V on a live outlet.
2. Hold the probes steady by their grips and read the display. If it's hard to watch the screen and the probes at once, press **HOLD** to freeze the reading.
3. Remove the red probe first, then the black. Fluke's guide to [measuring AC voltage with a multimeter](https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-ac-voltage-with-a-digital-multimeter) uses the same order: black on first, red off first.
4. Repeat on the **other half** of the duplex outlet. The top and bottom can be fed or switched separately, so one half can be live while the other is dead.

**Normal reading: about 120 V.** US household voltage is nominally 120 V. At the outlet, readings of about **110 to 126 V** are normal; the lower end is more common on long circuits or when other things on the circuit are running.

## 4. Measure hot to ground

This checks that the ground connection is actually connected.

**How:**

1. Black probe in the **round ground hole**, red probe in the **short (hot) slot**.
2. **Normal reading: about 120 V**, close to the hot-to-neutral reading.

On an older two-slot outlet with no ground hole, skip this step and step 5. Two-slot outlets have no ground connection to test.

## 5. Measure neutral to ground

**How:**

1. Black probe in the **round ground hole**, red probe in the **tall (neutral) slot**.
2. **Normal reading: close to 0 V.** A volt or two can be normal when other things on the circuit are running.

## 6. Recheck the meter on the known-live outlet

Finish the **live-dead-live** check by measuring the known-live outlet again. If it still reads about 120 V, your readings on the test outlet are trustworthy. If the meter now reads 0 V there too, the meter or leads failed partway and you need to test again.

## What your readings mean

| Hot to neutral | Hot to ground | Neutral to ground | Likely meaning |
| --- | --- | --- | --- |
| About 120 V | About 120 V | Near 0 V | Correctly wired |
| 0 V | 0 V | 0 V | No power (open hot): tripped breaker, tripped GFCI or loose wire |
| 0 V or unsteady | About 120 V | 0 V or unsteady | Open neutral |
| About 120 V | 0 V or unsteady | 0 V or unsteady | Open ground (not connected) |
| About 120 V | Near 0 V | About 120 V | Reversed polarity (hot and neutral swapped) |

A few notes:

- **Ghost voltage:** digital meters can show a few volts, or a jumpy reading, on a wire that isn't really connected. Treat an unsteady low reading as "not connected". Meters with a **LoZ** (low impedance) mode filter this out.
- **Low but steady voltage** (well under 110 V) can come from a loose connection or a long, heavily loaded circuit. You can estimate how much a long wire run drops with this [cable voltage drop calculator](https://zentacalculator.com/electrical/cable-voltage-drop/), but loose connections need an electrician.
- **Reversed polarity** still powers most things, but it leaves the hot connected to parts meant to be neutral, such as the threaded shell of a lamp socket. Get it fixed.

## Testing a 240 V dryer or range outlet

Electric dryers, ranges and some heaters use larger 240 V outlets. They have **two hot slots** instead of one, so you take one more reading. The probes and safety rules are the same, but the shock risk is higher, so keep your fingers well behind the guards and never let the tips touch each other.

**How:**

1. Set the meter to **AC volts** on a range **above 240 V** (600 V on a manual meter). Check it on a known-live 120 V outlet first.
2. Identify the slots. On a **4-slot** outlet, the two hot slots are the matching straight slots on the left and right, the round or U-shaped hole is ground, and the remaining slot is neutral (L-shaped on most dryer outlets). On an older **3-slot** dryer outlet, the two **angled** slots are hot and the L-shaped slot is neutral, with no separate ground.
3. Probe **hot to hot**. Normal is **about 240 V** (roughly 220 to 252 V at the outlet).
4. Probe **each hot to neutral**, one at a time. Each should read **about 120 V**, and the two readings should be close to each other.
5. On a 4-slot outlet, probe **neutral to ground**. It should be **near 0 V**.

| Reading | Normal | If not |
| --- | --- | --- |
| Hot to hot | About 240 V | Well under 240 V: one hot is missing, often a half-tripped double breaker |
| Each hot to neutral | About 120 V each | 0 V on one side: that hot is dead; 0 V on both: neutral or both hots open |
| Neutral to ground (4-slot) | Near 0 V | More than a few volts: possible loose neutral, call an electrician |

A missing hot is a common reason an electric dryer tumbles but doesn't heat. Turn the **double breaker** fully OFF and back ON. If the reading stays wrong, call an electrician.

## Easier option: a plug-in outlet tester

A plug-in outlet tester costs about $10 to $25 at a hardware store. You plug it in and its lights show a pattern you match against the chart printed on it. It catches the common faults above (open ground, open neutral, open hot, reversed polarity) in seconds, with no probes near live contacts.

It doesn't show the actual voltage, and it can miss some faults, such as a bootleg ground (neutral jumpered to ground at the outlet). Use it for quick checks and the multimeter when you want numbers.

## Testing a GFCI outlet

A multimeter's three readings work the same on a GFCI outlet. The meter draws almost no current, so it won't trip the GFCI. To test the protection itself, [press the outlet's **TEST** button](https://www.cpsc.gov/s3fs-public/099_0.pdf). Power should cut off with a click, and **RESET** restores it.

Many plug-in testers also have a GFCI test button. It won't trip a GFCI that has no ground wire (often labeled "No equipment ground"), so use the outlet's own TEST button there. If your GFCI keeps cutting out, see [why a GFCI outlet keeps tripping](/electrical/gfci-outlet-keeps-tripping/).

## No reading at all?

- **Check the meter again** on a known-live outlet (step 2), and make sure the probe tips are reaching the metal contacts.
- **Check for a GFCI** elsewhere on the circuit. A tripped GFCI in a bathroom, kitchen, garage or outside can cut power to ordinary outlets after it. Press RESET on each one.
- **Check the breaker panel** for a tripped breaker. Push it fully to OFF, then back ON.
- **Check for a wall switch.** Some outlets, often in living rooms and bedrooms, are switched for a lamp, and sometimes only the top or bottom half.

For more causes, from loose backstabbed wires to a failed outlet, see [outlet not working: how to find the problem](/electrical/outlet-not-working/). To check for power without touching anything inside the slots, a [non-contact voltage tester](/tools/non-contact-voltage-tester/) is a quick first step, but it can't tell you the voltage or show wiring faults.

## When to call an electrician

Call a licensed electrician if:

- You find an **open neutral**, **open ground**, **reversed polarity** or low voltage you can't explain.
- The outlet is **dead** and no breaker, GFCI or switch explains it.
- You see **scorch marks**, smell burning, or the [outlet or cover plate feels warm](https://www.cpsc.gov/s3fs-public/513.pdf).
- Several outlets read oddly, or lights dim and brighten on their own. That can point to a loose neutral, which needs attention soon.

Fixing these means working inside the box, which requires turning off the breaker and proving the wires dead first. If you're not trained for that, leave it to an electrician.
