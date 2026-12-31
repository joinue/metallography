---
title: Comet Tails Behind Hard Particles — Diagnosing and Fixing Drag Damage
excerpt: >-
  Comet tails are the visual signature of hard particles dragged across a soft
  matrix during polishing. The fix is force, rotation, and pad selection — not
  more polishing time.
category: Troubleshooting
tags:
  - comet tails
  - drag damage
  - hard particles
  - MMC
  - tool steel
  - cast iron
  - polishing
author: Metallography.org Team
date: '2026-01-29'
image: '/images/microstructures/Gray iron, 2% nital, 400X.JPG'
---

You finish polishing what looks like a clean surface, etch it, and look down the microscope to see streaks of damage trailing behind every hard particle in the field of view. The streaks all point the same direction. They start at carbides, inclusions, fibers, or graphite nodules, and run "downstream" of the polishing direction.

These are **comet tails**, and they are the visual signature of a hard particle that broke loose from the matrix during polishing and got dragged across the surface, leaving scratches in its wake.

## Where you see them

Any system with hard inclusions or hard second-phase particles in a softer matrix:

-   Cast iron with graphite (the graphite is hard relative to ferrite at the polishing scale)
-   Tool steels with primary carbides — D2, M2, high-speed steels
-   Inconel and other Ni-base superalloys with MC carbides
-   Welds with slag inclusions
-   Metal-matrix composites (SiC particles in Al, B₄C in steel, etc.)
-   Manganese sulfide stringers in rolled steels

If your sample has visible hard particles and your scratches all point one way, you have comet tails.

## The diagnostic question

What is the matrix material, and what are the hard particles? The answer dictates the fix.

## What causes the drag

Three things can dislodge a particle:

1.  **Polishing force is too high.** The pad pushes the particle deep enough to fracture the matrix-particle interface. 25–30 N on a small mount is fine for plain steel but excessive for an MMC or a tool steel with primary carbides.
2.  **Pad is too soft.** Soft pads conform around the particle, gripping it on multiple sides and increasing the lateral force when the platen rotates.
3.  **Suspension flow is inadequate.** A dragged particle should be flushed off the pad before it has a chance to scratch. Insufficient suspension flow lets it ride the pad through several revolutions.

## The fix

Address all three causes simultaneously — comet tails respond best to a combination, not any one change:

-   **Reduce polishing force:** drop from 25–30 N to 15–20 N. On very soft matrices, go to 10–15 N.
-   **Switch to a harder pad:** woven or hard synthetic instead of napped. Save the napped chemotextile for the very last step if at all.
-   **Rotate the sample 90° between polishing intervals:** if you polish 90 seconds, stop, rotate the holder, polish another 90 seconds. Any tail that formed in the first interval gets cut perpendicular to its scratch direction in the second, breaking the pattern.
-   **Increase suspension flow rate:** a wet pad flushes loose particles. A drying pad concentrates them.
-   **Use diamond throughout:** on MMC, switch from SiC and Al₂O₃ to diamond grinding films and diamond polishing suspensions. Diamond cuts both the matrix and the reinforcement at similar rates, reducing the relief that exposes particles to drag.

## The lesson

Comet tails are not solved by more polishing time — additional time at high force on a soft pad just generates more comets. They are solved by changing the conditions: lower force, harder pad, sample rotation, and adequate suspension flow. Diagnose the streak direction, change the conditions, and the tails disappear within one polishing cycle.

For materials especially prone to this, see the [Cast Iron Preparation](/guides/cast-iron-preparation) guide (graphite drag), the [Tool Steel Preparation](/guides/tool-steel-preparation) guide (carbide drag), and the [Composites Preparation](/guides/composites-preparation) guide (reinforcement drag in MMCs).
