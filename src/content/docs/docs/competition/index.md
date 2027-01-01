---
title: Preparing for a competition
description: A checklist to get ready for a RoboCupJunior Rescue Simulation competition.
---

This page is a guide for the international competition under the 2027 rules. Local and regional competitions may differ, so check with your organizer. The official [rules](/docs/rules/) always apply.

## Team requirements

At the international Rescue competition, each team must have **2 to 4 students**. Students must be **14 to 19 years old on 1 July 2027**. Each student must be able to explain their technical role. Register at least one Junior Mentor who will be 19 or older on that date and who will attend the competition and remain reachable throughout. If fewer than two students can attend, contact the organizers as early as possible.

## Timeline

| When | What |
|---|---|
| Throughout the year | Follow the [event page](/docs/events/upcoming-events/) and the [forum](https://junior.forum.robocup.org/), where clarifications are posted |
| At least 4 weeks before | Organizers give instructions for the web form to prepare the interviews |
| 3 weeks before the first day | Deadline for the documents |
| Setup day | Be at the venue early for registration, interviews and the team meetings |
| Each round | Organizers reveal the worlds just before the games. You may not change your program after the deadline for that round. |
| After the scoring runs | Technical Challenge |

## Documents to submit
Templates and rubrics are on the [RCJ Rescue Community Website](https://rescue.rcj.cloud/).

- [ ] **Technical Description Paper (TDP).** Follow the web form instructions or the PDF template exactly to avoid a zero score.
- [ ] **Poster,** as a file and as a physical poster at the venue, no larger than A1.
- [ ] **Video** showcasing your project.
- [ ] **Server-client video:** a short video showing how you run your controller on an example map in the server-client setup.
- [ ] **Source code** and the **web form** for the interviews.
- [ ] **Bill of materials.** Section 1.4.3 of the general rules requires a parts list. Check the organizers’ submission instructions for the simulated robot.
- [ ] **Credits and AI disclosure.** Credit outside work and follow its license. Name each generative AI tool used to create code or documentation and describe its use. Editing, grammar correction and translation into English are exempt (§1.4.6).

## Competition setup
Games run in a server-client setup: organizers run the game server and provide one RJ-45 socket, and your program runs on your computer. See [Remote Controller](/docs/competition/remote-controller/).

Bring:

- [ ] A computer with your program and all its libraries installed, and Webots R2025a
- [ ] An Ethernet cable, and an adapter if your computer needs one
- [ ] Your robot's `.json` file, if you have a custom robot
- [ ] The physical poster

## OpenGL settings
Unless organizers announce otherwise, the following settings are used. They affect what the cameras see, so test with them. You can find them in the OpenGL tab of the Webots preferences.

[Organizer guide](/docs/competition/organizers/)

| Setting | Value |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

## Testing your robot
- [ ] Run on every included world, especially the four `2027_` worlds, which include contact tiles and fakes.
- [ ] Make your own maps with the [World Editor](/docs/tools/world-editor/), including all four areas.
- [ ] Check the whole game: does it run to the end, replace its battery in time, submit the map and return to the start?
- [ ] Test what happens after a lack of progress.
- [ ] Test on the computer you will bring, and with the OpenGL settings above.

## During the competition
- Only the captain and co-captain may access the competition area, unless a referee says otherwise.
- Only the referee may operate the simulation once the game starts.
- Mentors cannot help during the competition. Do not accept remote assistance with your robot, code or strategy from outside the team.
- Be ready to explain your work: each team member should have a technical role and know how it works.

## Final score
Divide each field score by the best score in that round. Drop the lowest normalized round or rounds, then average the rest. Normalize each rubric and the Technical Challenge separately against the best score in that category.

| Part | Weight | Contents |
|---|---|---|
| Field score | 0.6 | Mean of the normalized field scores. The worst round or rounds are omitted. |
| Rubrics | 0.2 | TDP (0.6), Video (0.2), Poster (0.2) |
| Technical Challenge | 0.2 | Mini-tasks announced at the competition, solved by reprogramming your robot in limited time |

Ties are resolved based on the mean of the normalized field scores. The SuperTeam Challenge is a separate event with its own award.
