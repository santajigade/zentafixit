---
title: "Baseboard Heater Not Working? Causes, Tests and Fixes"
description: "Electric baseboard heater not working? Check the breaker, thermostat, high limit and wiring, then test the element with the readings to expect for your model."
pubDate: 2026-12-16
reviewedBy: Santaji Gadepatil
reviewedDate: 2026-12-16
updatedDate: 2026-12-26
category: hvac
subcategory: seasonal-maintenance
tags: [baseboard heater, electric heat, 240 volt, high limit, line voltage thermostat, multimeter, winter heating]
image: { src: /images/featured/baseboard-heater-not-working.webp, alt: "Illustration of an electric baseboard heater under a window with a wall thermostat and a multimeter beside it" }
difficulty: moderate
time: 20 to 60 min
risk: danger
tools: [Non-contact voltage tester, Digital multimeter, Screwdriver, Vacuum with brush attachment, Flashlight]
symptoms:
  - { label: "Heater stays cold", to: "cold-heater-running-heater-smelly-heater" }
  - { label: "Heater won't shut off", to: "cold-heater-running-heater-smelly-heater" }
  - { label: "Breaker trips", to: "breaker-trips-or-only-one-heater-is-dead" }
  - { label: "One heater cold, others work", to: "breaker-trips-or-only-one-heater-is-dead" }
  - { label: "Warm, but the room stays cold", to: "heater-works-but-the-room-never-gets-warm" }
  - { label: "Not sure, test it", to: "what-the-element-should-read-on-a-meter" }
faq:
  - q: "Why is my baseboard heater not working when the breaker is on?"
    a: "The usual causes are a thermostat set below room temperature or failed, a high limit that tripped because the heater is dusty or blocked, or a loose wire connection. Also check that both handles of a 240 volt double-pole breaker are fully on. If all of that is fine, test the element with a multimeter."
  - q: "How do I reset a baseboard heater?"
    a: "There is no single reset button on most baseboard heaters. Turn the breaker off, let the heater cool, vacuum the fins and clear anything in front of it, then turn the power back on. Some models have a manual-reset limit; your manual shows whether yours does and where it is. If the limit keeps tripping, the heater needs repair or replacement."
  - q: "How long should a baseboard heater take to warm a room?"
    a: "Glen Dimplex Americas, which makes Cadet heaters, says baseboard heaters generally need 30 to 60 minutes to heat a room. Feeling no warmth at all from the fins after 10 or 15 minutes on a high setting is a fault, not slow heating."
  - q: "Why does my baseboard heater keep turning on and off?"
    a: "Short on and off cycles are normal for a thermostat holding temperature. Glen Dimplex says cycling more often than every 5 minutes may mean too much wattage for the room. A heater that shuts off while the room is still cold is more likely a tripping high limit from dust or blocked airflow."
  - q: "Why does my baseboard heater smell like burning?"
    a: "Usually dust and lint burning off the fins, especially on the first cold day of the year. Turn the power off at the breaker, let it cool and vacuum it. A new heater can smell for a few hours. Smoke, melting plastic or a smell that will not clear after cleaning means turn it off and call an electrician."
  - q: "How long do electric baseboard heaters last?"
    a: "Glen Dimplex says baseboard heaters often last more than 20 years. A thermostat or limit can fail long before that and is cheaper to replace, but an old heater with a burned-out element is usually replaced as a whole unit."
---

An electric baseboard heater that is not working is most often caused by a **tripped breaker**, a **thermostat set too low or failed**, a **tripped high limit** from dust or blocked airflow, or a **loose wire connection**. A burned-out element is less common, and you can confirm it in a few minutes with a multimeter.

These heaters have almost nothing to wear out: a heating element, a safety limit, a thermostat and a few wire connections. The numbers you need to test them are printed on the heater's label, and a few lines of arithmetic tell you what "normal" looks like.

<div class="key"><strong>Quick answer</strong><p>Check the breaker (both handles on a 240 volt double-pole breaker), turn the thermostat well above room temperature and wait 10 minutes. If it is still cold, power off, vacuum the fins, clear 3 feet in front and try again. Still cold means a failed thermostat, limit, connection or element, which a meter will tell apart.</p></div>

> **Safety first:** Baseboard heaters usually run on 240 volts. Turn the heater's breaker off before you remove a cover, and confirm the wires are dead with a [non-contact voltage tester](/tools/non-contact-voltage-tester/). Cadet's manuals say to turn power off at the panel and "lock or tag" the panel door, and they warn that "circuit breakers are often not marked correctly." If you are not comfortable at that point, the rest is a job for an electrician.

## Start with the label

Every heater has a rating label that lists its voltage and wattage; your manual shows where it is. Those two numbers decide everything else.

**Amps.** Glen Dimplex Americas, which makes Cadet heaters, gives the formula on [its troubleshooting support page](https://cadet.glendimplexamericas.com/en-us/support/technical-troubleshooting): "Amps = watts divided by volts." Its example is 2,000 watts at 240 volts, which is 8.33 amps. You can run your own numbers with our [amps to watts calculator](https://zentacalculator.com/electrical/amps-to-watts/).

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

**It stays cold.** Cadet's chart gives four causes: wrong voltage, loose wire connections, the wrong breaker, and a defective limit. The limit is a safety switch that opens when the heater overheats. Glen Dimplex says that if it trips, "the heater probably needs to be cleaned or it's blocked." Some limits reset on their own once cool; others have a reset button. Check your manual. If the limit will not hold with good voltage and a good element, the company says the heater needs repair or replacement. On models with a built-in thermostat, also turn the dial all the way up: a setting below room temperature looks exactly like a dead heater. A digital wall thermostat with a blank screen points to the thermostat or its supply, not the heater; our [thermostat troubleshooting guide](/hvac/thermostat-not-working/) covers that.

**It never shuts off.** Cadet's chart lists heat loss greater than the heater can supply, a defective thermostat, wrong wiring, or a room colder than the thermostat's lowest setting. Its test: turn the thermostat to its lowest setting, and if the heater still runs after two minutes, replace the thermostat. It also notes that single-pole thermostats have no true off position. If you want one that does, Cadet recommends a double-pole thermostat with "positive off," and that is one more reason to always use the breaker before you work on the heater.

If the problem started right after you installed a smart line voltage thermostat, suspect the wiring first. Mysa's support page, for example, says a heater that will not shut off usually has its heater wire on the L1 (line) terminal instead of Load, and a heater with no heat usually has a loose wire on Load. Other brands use similar terminal names, so compare against your model's wiring diagram with the breaker off.

**It smells, ticks or leaves streaks.**

- A new heater can smell for a few hours. Glen Dimplex says the odor "is not dangerous."
- A burning smell from an older heater is usually dust and lint on the fins. Cadet's cleaning steps: power off at the panel, wait until the element is cool, then vacuum, "being careful not to damage the aluminum fins." Glen Dimplex suggests cleaning at least every six months.
- A snapping noise, in Cadet's chart, means a loose end plate or a heater not mounted properly. Loosen the end plate screws about a quarter turn once warm, then retighten.
- Visible smoke, sparking or a smell of hot plastic is not dust. Turn the breaker off, leave it off and call an electrician, because that points to damaged wiring or a failed part.
- Black streaks on the wall above the heater are soot from the air, not the heater burning. Cadet traces them to candles, aerosol sprays, cigarette smoke and fireplaces, and suggests more fresh air and more frequent cleaning.

<figure><img src="/images/posts/baseboard-heater-not-working-flow.svg" alt="Diagnosis flowchart for a baseboard heater: breaker on and correct voltage, then thermostat set above room temperature, then limit reset or cooled, then element resistance test. Side notes list clearances of 6 inches from corners and 3 feet from furniture in front." width="640" height="440" loading="lazy" /><figcaption>Work from the panel to the element, checking the cheap things first.</figcaption></figure>

Clearance matters for all three patterns. Cadet's baseboard manual calls for at least 6 inches from inside corners and adjacent surfaces and 3 feet from furniture directly in front. A couch pushed against a heater can trip the limit over and over. The [U.S. Fire Administration](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/heating) also advises keeping anything that can burn at least 3 feet from heat sources.

## Breaker trips or only one heater is dead

**Breaker trips the moment the heater comes on.** That is a short, in the element, the heater's wiring or the wiring between it and the panel. Leave the breaker off and test the element: a reading near zero confirms the heater is the problem. If the element reads normal, the fault is in the circuit and belongs to an electrician.

**Breaker trips after the heater has run a while.** The circuit may be carrying more heater wattage than it was sized for, often after someone added a heater or a longer one. Add up the watts of every heater on that breaker and work out the amps with the formula above, then have an electrician compare that with the breaker and wire size. A worn breaker can also trip early. Our guides to a [breaker that keeps tripping](/electrical/breaker-keeps-tripping/) and a [breaker that won't reset](/electrical/breaker-wont-reset/) cover both cases.

**One heater is cold, the others work.** When two or more heaters share one wall thermostat, they are normally wired in parallel, so the thermostat and breaker are fine if any of them heat. The fault is inside the cold heater: its limit, its element or the wire connections in its junction box. Test it as described above. If every heater on one thermostat is cold while heaters in other rooms work, suspect that thermostat or its wiring.

**Pipes and a boiler, not electric?** If your baseboards are fed by hot water from a boiler, none of the electrical tests apply. Air in the loop, a closed zone valve or a boiler fault are the usual suspects, and our guide to a [radiator or hot water baseboard not heating](/hvac/radiator-not-heating/) walks through them.

## Heater works but the room never gets warm

A heater that runs and gets hot but cannot bring the room up to temperature is usually short on output, short on airflow or losing a battle with the room.

1. **Give it time.** Glen Dimplex says baseboard heaters generally take 30 to 60 minutes to heat a room. Turning the thermostat way up does not speed that up.
2. **Check the voltage.** A 240 volt heater on 208 volts gives about 75% of its heat, and on 120 volts only 25%, as covered above.
3. **Clear the front and top.** Furniture, long curtains and rugs against the heater block the air that should flow up through the fins. Keep the clearances in your manual.
4. **Clean the fins.** Dust packed between the fins cuts heat output and can trip the limit.
5. **Move the thermostat reading off the heater.** A thermostat built into the heater feels the heater's own warm air and can shut off early. A wall thermostat on an interior wall reads the room better.
6. **Look at heat loss.** A drafty window or door over the heater can outrun a small unit. Our guide to a [drafty house](/hvac/drafty-house/) shows how to find and seal the leaks.

If the voltage is right, the air is clear and the room is still cold on the coldest days, the heater may simply be too small for that room. An electrician or HVAC contractor can size a replacement from the room's heat loss.

## Fix it, replace it or rethink the room

A shorted or open element, or a limit that will not hold, means a repair or a new heater. Before you replace one, it is worth thinking about how the room is heated.

The [U.S. Department of Energy](https://www.energy.gov/energysaver/electric-resistance-heating) notes that electric resistance heat turns all of its electricity into heat, but is "often more expensive" than other options, and that heat pumps "easily cut electricity use by 50%" where electricity is the only choice. It also says thermostats built into the heater "often don't sense the room temperature accurately," and recommends a separate thermostat on an interior wall. That one change can stop the "never shuts off" or "never warm enough" complaint.

Glen Dimplex says baseboard heaters often last more than 20 years. A thermostat is a cheap part; an old heater with a dead element is usually replaced as a unit, matched to the same voltage and similar wattage.

## When to call an electrician

Call a licensed electrician if the breaker trips instantly, the element reads near zero, you see smoke or scorching, the supply voltage does not match the label, or you need to add a circuit, change the voltage or move a wall thermostat. Line voltage thermostats switch the full 240 volts, so replacing one is only a DIY job if you are confident with the breaker off and tested dead.
