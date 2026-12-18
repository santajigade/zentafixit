---
title: "Baseboard Heater Not Working? Fixes and the Readings to Expect"
description: "Use the label numbers to troubleshoot an electric baseboard heater: voltage, amps and element ohms, the high limit, thermostat faults and when to replace it."
pubDate: 2026-12-16
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-12-16
category: hvac
subcategory: seasonal-maintenance
tags: [baseboard heater, electric heat, 240 volt, high limit, line voltage thermostat, multimeter, winter heating]
image: { src: /images/featured/baseboard-heater-not-working.webp, alt: "Illustration of an electric baseboard heater under a window with a wall thermostat and a multimeter beside it" }
difficulty: moderate
time: 20 to 60 min
risk: danger
tools: [Non-contact voltage tester, Digital multimeter, Screwdriver, Vacuum with brush attachment, Flashlight]
---

Electric baseboard heaters have almost nothing to wear out: a heating element, a safety limit, a thermostat and a few wire connections. That makes them easy to diagnose if you know what each part should read. The numbers you need are printed on the heater's label, and a few lines of arithmetic tell you what "normal" looks like.

> **Safety first:** Baseboard heaters usually run on 240 volts. Turn the heater's breaker off before you remove a cover, and confirm the wires are dead with a [non-contact voltage tester](/tools/non-contact-voltage-tester/). Cadet's manuals say to turn power off at the panel and "lock or tag" the panel door, and they warn that "circuit breakers are often not marked correctly." If you are not comfortable at that point, the rest is a job for an electrician.

## Start with the label

Every heater has a rating label that lists its voltage and wattage; your manual shows where it is. Those two numbers decide everything else.

**Amps.** Glen Dimplex Americas, which makes Cadet heaters, gives the formula on its support page: "Amps = watts divided by volts." Its example is 2,000 watts at 240 volts, which is 8.33 amps. You can run your own numbers with our [amps to watts calculator](https://zentacalculator.com/electrical/amps-to-watts/).

**Voltage mismatch.** The same page explains what happens when the supply does not match the label:

- A 240 volt heater on a 208 volt supply gives about **75%** of its rated heat. A 1,500 watt heater delivers about 1,125 watts. It works, just more weakly.
- A 240 volt heater wired to 120 volts gets only **25%** of its wattage, and the company does "not recommend" it. If a heater feels barely warm after a remodel or a panel change, this is worth checking.
- A 120 volt heater on 240 volts "will try to deliver four times its rated wattage, causing it to overheat," and Glen Dimplex says it permanently damages the element.

Cadet's troubleshooting chart lists "no proper voltage" first under "heater not working," with the fix: check the voltage at the supply wires against the voltage on the label.

## What the element should read on a meter

Because the element is a simple resistor, Ohm's law gives the reading you should expect. Resistance in ohms equals volts squared divided by watts. This is our own arithmetic, not a manufacturer table, and you can check it with our [Ohm's law calculator](https://zentacalculator.com/physics/ohms-law/).

| Label rating | Current draw | Expected element reading |
| --- | --- | --- |
| 500 W at 240 V | 2.1 A | about 115 ohms |
| 750 W at 240 V | 3.1 A | about 77 ohms |
| 1,000 W at 240 V | 4.2 A | about 58 ohms |
| 1,500 W at 240 V | 6.3 A | about 38 ohms |
| 2,000 W at 240 V | 8.3 A | about 29 ohms |
| 500 W at 120 V | 4.2 A | about 29 ohms |
| 1,000 W at 120 V | 8.3 A | about 14 ohms |

To measure it, with the breaker off and the wires tested dead, disconnect one element lead and set the meter to resistance. Expect a reading close to the table, not exact, because element resistance shifts a little with temperature and from one design to another. What matters is the type of reading:

- **Close to the table:** the element is fine. Look at the limit, thermostat and connections.
- **OL or infinite:** the circuit through the element is open. Either the element is broken or the limit in series with it has tripped or failed.
- **Near zero:** a short. Do not turn the breaker back on; that heater needs replacing or an electrician.

<figure><img src="/images/posts/baseboard-heater-not-working-readings.svg" alt="Bar chart of expected element resistance for 240 volt baseboard heaters: about 115 ohms at 500 watts, 77 at 750, 58 at 1,000, 38 at 1,500 and 29 at 2,000, with notes that OL means open element or tripped limit and near zero means a short." width="640" height="400" loading="lazy" /><figcaption>Higher wattage means lower resistance. OL or zero are the readings that matter.</figcaption></figure>

## Cold heater, running heater, smelly heater

With the numbers in hand, most faults fall into one of three patterns.

**It stays cold.** Cadet's chart gives four causes: wrong voltage, loose wire connections, the wrong breaker, and a defective limit. The limit is a safety switch that opens when the heater overheats. Glen Dimplex says that if it trips, "the heater probably needs to be cleaned or it's blocked." Some limits reset on their own once cool; others have a reset button. Check your manual. If the limit will not hold with good voltage and a good element, the company says the heater needs repair or replacement. On models with a built-in thermostat, also turn the dial all the way up: a setting below room temperature looks exactly like a dead heater.

**It never shuts off.** Cadet's chart lists heat loss greater than the heater can supply, a defective thermostat, wrong wiring, or a room colder than the thermostat's lowest setting. Its test: turn the thermostat to its lowest setting, and if the heater still runs after two minutes, replace the thermostat. It also notes that single-pole thermostats have no true off position. If you want one that does, Cadet recommends a double-pole thermostat with "positive off," and that is one more reason to always use the breaker before you work on the heater.

**It smells, ticks or leaves streaks.**

- A new heater can smell for a few hours. Glen Dimplex says the odor "is not dangerous."
- A burning smell from an older heater is usually dust and lint on the fins. Cadet's cleaning steps: power off at the panel, wait until the element is cool, then vacuum, "being careful not to damage the aluminum fins." Glen Dimplex suggests cleaning at least every six months.
- A snapping noise, in Cadet's chart, means a loose end plate or a heater not mounted properly. Loosen the end plate screws about a quarter turn once warm, then retighten.
- Black streaks on the wall above the heater are soot from the air, not the heater burning. Cadet traces them to candles, aerosol sprays, cigarette smoke and fireplaces, and suggests more fresh air and more frequent cleaning.

<figure><img src="/images/posts/baseboard-heater-not-working-flow.svg" alt="Diagnosis flowchart for a baseboard heater: breaker on and correct voltage, then thermostat set above room temperature, then limit reset or cooled, then element resistance test. Side notes list clearances of 6 inches from corners and 3 feet from furniture in front." width="640" height="440" loading="lazy" /><figcaption>Work from the panel to the element, checking the cheap things first.</figcaption></figure>

Clearance matters for all three patterns. Cadet's baseboard manual calls for at least 6 inches from inside corners and adjacent surfaces and 3 feet from furniture directly in front. A couch pushed against a heater can trip the limit over and over. The [U.S. Fire Administration](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/heating) also advises keeping anything that can burn at least 3 feet from heat sources.

## Fix it, replace it or rethink the room

A shorted or open element, or a limit that will not hold, means a repair or a new heater. Before you replace one, it is worth thinking about how the room is heated.

The [U.S. Department of Energy](https://www.energy.gov/energysaver/electric-resistance-heating) notes that electric resistance heat turns all of its electricity into heat, but is "often more expensive" than other options, and that heat pumps "easily cut electricity use by 50%" where electricity is the only choice. It also says thermostats built into the heater "often don't sense the room temperature accurately," and recommends a separate thermostat on an interior wall. That one change can stop the "never shuts off" or "never warm enough" complaint.

If the breaker trips as soon as the heater comes on, that is a wiring or overload problem; our guide to a [breaker that keeps tripping](/electrical/breaker-keeps-tripping/) covers the next steps. Call a licensed electrician for any change to the circuit, the voltage or a wall thermostat.
