# Changelog

Newest first. The app reads the same list from `version.json` and shows it under the version button, so keep the three in step: `version.json`, this file, and the `CHANGELOG` array inside `index.html`. The `release.sh` script does all three for you.

## v1.47.0

2026-12-22

* The backbone works itself out from your map: the ISP lands at the MDF, a fiber run between buildings feeds the closet that needs it (the wireless bridge Master first), and closets in another building hang off the closet that brings the feed in.
* Fed by dropdowns in the import window show what feeds each closet, why, and the cable. Change any that are off before you build. They replace the home run checkbox.

## v1.46.1

2026-12-22

* Import works however the Bluebeam Markups List is grouped (Comments, Color, Total Runs, Subject). The group header rows, like MDF- AP4 (1) or (65), are skipped instead of asking you what they are.

## v1.46.0

2026-12-22

* Wireless bridges read Master and Slave from your Bluebeam labels, like Wireless Bridge01- IDF 1- Master. The Master sits on the closet with the internet and the Slave sits on the closet it feeds, whatever order they are in the file.
* Bridge labels with the number attached, like Bridge02, are recognized now.
* The import window warns when a wireless bridge has no other end in the file. Master or Slave shows in the install notes, not on the client riser.

## v1.45.0

2026-12-21

* Field sheet (page 5) now has a device list by closet: one line per device with its label, what it is (Cam · Exterior · 360), room or notes in small print, the cable, and a box to tick. Closets sit side by side so a normal job fits on one sheet next to the printed map. Turn it off with the checkbox on the Page tab.
* Field sheet no longer lists the far end of a wireless bridge under the wrong closet.

## v1.44.0

2026-12-21

* Camera boxes show where and what under the tag range, like C01 to C06 then Interior · 360. Read from the Bluebeam name (Exterior Bullet Camera, Interior 360 Camera) or the model; the title shortens to Camera so it never gets cut off.
* Device panel has Interior or exterior and Camera style pickers for any camera, to set or fix it by hand.
* Device schedule lists the camera detail in the type column, and the overview's camera scope card shows the breakdown, like 26 Exterior · 12 Interior | 12 360 · 14 Bullet.

## v1.43.0

2026-12-21

* Devices outside every Space now fill each closet up to the count your labels give (MDF- C1 to C19 means 19 cameras at the MDF). It is a first pass you can change in the import window.
* A device label sitting a little over the line into another closet's Space no longer pulls that Space's devices to the wrong closet.

## v1.42.0

2026-12-21

* Wireless bridges are backbone now, not devices under a closet. The dish on the closet that has the internet sits on top of it, talks by radio to the dish on top of the closet it feeds, and that dish drops into its closet: MDF, dish, dish, IDF. The import works out which side is upstream from the fiber and runs in the file, and Tidy riser keeps the dishes on top.

## v1.41.0

2026-12-21

* Bluebeam import works out closets the way you mark up: closet labels like BLD 2- IDF 3, labels like IDF 2- C01 (spaces around the dash are fine), and the IDF symbols in each Space. A Space with one closet homes everything in it; a Space with two closets uses your device labels to decide, and otherwise asks.
* Backbone reads buildings: Fiber Bld 1 to BLD 3 runs from the MDF to the closet in BLD 3. Labels like Wireless Bridge- IDF 1 put a bridge at each closet and draw a wireless hop between them. Nothing else is assumed.
* Pick a closet in the import window: type how many of each device go to each closet, or send a whole row to one. Your plan label counts per closet show as a guide.
* Devices still without a closet land in a No closet yet box beside the riser instead of a loose column. Click one and pick a closet under Homes to, or move some of a counted box to another closet.
* Tidy riser button on page 3 lines up the closets, stacks each closet's devices under it with their own lanes, puts wireless bridges side by side, and gathers loose devices. Ctrl+Z undoes it.

## v1.40.0

2026-12-18

* Door library in the Training window: one entry per strike model and per wiring setup (Door Hub fail secure or fail safe, strike on a lock power supply, mag lock with REX and fire alarm release, latch monitor). Each holds a diagram (image or PDF upload, or a link), a how-to link, a training slide and tech notes.
* Doors on page 6 pick up their matches automatically from the strike and wiring: Diagram, How to and Training buttons on the Page tab, links on the door cards, and uploaded diagram images print as their own sheets (D1, D2…) after the door cards, listing which doors use each. Per-door diagram and how-to links override when a door is different.

## v1.39.0

2026-12-18

* Training decks moved over from the Strike Selector and open in their own window: File > Training decks, or Open training decks on page 6. Strike cut and mag lock decks, slide editing with photos, video links and speaker notes, and Export to PowerPoint.
* The desktop app needs the new installer for the separate window; until then the decks open in the main window with a Back button.

## v1.38.0

2026-12-18

* Door hardware picks up the rest of the Strike Selector: cable runs per door with footage (runs to the closet fill from the door's distance), cable totals with slack on the order list, install method (cut-in with template kit, or surface / no-cut), the NFPA 80 fire door check on rated doors, and a CompanyCam link per door.
* Copy scope text puts every door, the order list and cable totals on the clipboard for scope writing or a handoff email.
* Settings: cable slack percent and extra door devices (one per line: Name | cable).

## v1.37.0

2026-12-18

* New page 6, Door Hardware (internal, off by default): one door per card reader from the Bluebeam import, a door survey on the Page tab (opening, door and frame, existing lock, health of the opening, function, mag lock options, devices), and the strike pick from the ASSA ABLOY selector guide with alternates, warnings and parts.
* The page prints an order list for the whole job, then a card per door. Export door hardware PDF makes it by itself for ops. Doors not surveyed yet are marked and left out of the order list.
* Settings has the door options from the Strike Selector: which brands to recommend and when to add Smart Pac III.
* Page 3 is labeled Riser on the page switch so six pages fit.

## v1.36.0

2026-12-11

* Left sidebar redesigned: Devices & Components with All and Favorites tabs, search, and sections that open and close with icons. Star any device to add it to Favorites; MDF, IDF, Wireless AP, Camera, Data drop and Card reader start starred. Open sections and favorites are remembered.

## v1.35.0

2026-12-11

* Page 4 default copy lives in Settings and carries over to every project. Edits on a project's Page tab make a one off copy for that project only and never change the defaults. Use the default copy puts a project back on the Settings version.

## v1.34.0

2026-12-11

* Page 4: every card has its own action shots, up to 3 each. Add them on the Page tab (page 4) or in Settings; they are company defaults, so every project gets them. Photos you already added stay on card 1.

## v1.33.6

2026-12-11

* Page 4 closing banner: the whole bold line stays white, and the blue starts with the italic partner line.

## v1.33.5

2026-12-11

* Page 3 (Topology) has an Import Bluebeam CSV or file button at the top of the right panel.

## v1.33.4

2026-12-11

* Field sheet: the navy card reads Full, and Not for the client is gone from the top right.

## v1.33.3

2026-12-11

* Field sheet notes: type notes for the crew on the Page tab (page 5) and they print on the ruled lines, with blank lines left to write on in the field. The notes card always prints, on a new sheet if needed.

## v1.33.2

2026-12-11

* Field sheet is now cards: a navy Whole job card, then one card per closet with its total in big type and how many of each device, an orange No closet yet card when needed, and a notes card. Bigger jobs flow onto a second sheet.

## v1.33.1

2026-12-11

* Field sheet is now a simple totals table: one row per closet, one column per device type, a total for each closet and for the job, a No closet yet row when needed, and lines for notes. No labels or cable details.

## v1.33.0

2026-12-11

* New page 5, Field Sheet: an internal checklist for the crew with every closet, what feeds it, each device with its plan labels, quantity and cable, a box to tick, the backbone runs, anything with no closet, and lines for notes. Long jobs flow onto more sheets.
* Page 5 is off by default and is not counted in the client page numbers. Export field sheet PDF on the Page tab makes the sheet by itself for the tech.

## v1.32.2

2026-12-11

* Camera icon is now a wall mounted security camera, and PTZ cameras get a dome icon.

## v1.32.1

2026-12-11

* Dual drop labels like I03-D01/02 count as two drops in that closet instead of one, so data coils no longer get split into a phantom loose group.
* A backbone run that skips a closet in the same row (IDF2 to IDF4) now goes up and over instead of looking like a chain through IDF3.

## v1.32.0

2026-12-10

* Import asks where devices with no closet go. Pick a closet for each, set them all at once, or skip and cable them later. The Topology page reminds you which ones are still loose.
* A project with nothing on it leaves out the Site Plan page, and page 4 hides the count cards when they are all zero.
* Page numbers show once, at the top (02 / 04).
* The closing banner uses the project name: Let's build Metro Warehouse right.

## v1.31.0

2026-12-07

* Cover is always the navy kickoff cover with a photo spot across the top. Without a photo the spot shows a plain navy panel.
* Bluebeam import keeps the project name. An empty project is filled in place; a new project starts Untitled.
* Page 4 wording and field photos are editable right on the Page tab, either company wide or as custom wording for this project only.

## v1.30.0

2026-12-07

* Kickoff deck details: Archivo headings, JetBrains Mono labels, two tone titles with the last word in blue, Section 02 eyebrows and 02 / 04 page counters.
* Cards are square with navy outlines, numbered 01 to 04 on page 4.
* No cover photo now gives a full navy cover like the kickoff deck, with the details along the bottom.

## v1.29.0

2026-12-07

* PDF colors now follow the DP3 kickoff deck: cream pages, deep navy, kickoff blue, mauve highlight cards, tan rules, and a navy closing banner.
* Settings has Kickoff deck and Classic white palette buttons, plus swatches for page background, card highlight, lines, and the accent on navy.

## v1.28.2

2026-12-07

* Page 4: the endpoint count card now reads Devices and Data Locations.

## v1.28.1

2026-12-07

* Why Bridge Cable page rebuilt as four cards: Live Picture Updates (with the field photo strip), Complete Closeout Report, Marked-Up As-Built Maps, and 100% W-2 In-House Crew.
* Closing banner reads Let's build {clientName} right, with the client's name filled in, then the partner line in italics.
* Settings edits each card's title, subhead and bullets. Wrap a bullet's bold lead in **double stars**.

## v1.28.0

2026-12-07

* New four page overview: Cover, Site Plan with a Scope of Work strip, Network Topology, and Why Bridge Cable.
* Site Plan page: the map fills the top, and the strip below lists what gets built (closets, Cat6, wireless, cameras, access control) based on what is on the drawing.
* Topology page prints only when closets are connected, and leaves off devices with no closet so the riser reads clean.
* Why Bridge Cable page: closet, endpoint and door cards, two deliverable cards, field accountability, up to 3 field photos, and a closing line with the project name. Edit it once in Settings.
* Crop and zoom on every cover photo and site plan upload. The cover locks to the hero shape; the map can fit the map area, keep its own shape, or be cropped free. Adjust crop reopens the original anytime.

## v1.27.0

2026-12-07

* Cover without a photo: a dark slate architectural grid with a blue glow and an ENTERPRISE INFRASTRUCTURE, DATA, SECURITY, FIBER badge.
* Page 2 reads naturally at any count: 1 IDF Location, 1 run, 1 distributed closet, 1 device.
* Reference only markups are left out: a REF or Ignore layer, a Reference status, or REF or [REF] at the front of the name.
* Door symbols alone are map context. Controlled doors are counted from card readers, then strikes; name a symbol Access Door to count it directly.
* Import remembers only the categories you pick by hand, so improvements to automatic matching reach your old files.

## v1.26.1

2026-12-07

* MDF and IDF symbols count as closets even with nothing written on them, so a plan with one MDF symbol and one IDF symbol builds both.
* Labels with a bare I, like I-C01 or I-AP04, go to the job's IDF.
* A double door counts as one door; only data drops multiply (dual drop is two).

## v1.26.0

2026-12-07

* Windows app: the title bar draws its own minimize, maximize and X buttons, so they show on every PC. Needs the new installer once; an older window now shows a New Windows app available button that downloads it.
* Page 3 link reads View High-Res Blueprint & Live Site Gallery, a little larger, instead of the raw web address.

## v1.25.1

2026-12-07

* Export PDF in a browser opens a short guide first: pick Save as PDF (not Microsoft Print to PDF) so the file keeps its name and every page stays landscape, with the file name ready to copy.
* Pages are set to exactly 11 by 8.5 inches, landscape, on every page.

## v1.25.0

2026-12-07

* Windows app: a slim title bar across the top, like any Windows program. Drag it to move the window, double click to maximize, with minimize, maximize and X in its right corner. The toolbar below is a normal toolbar again. Needs the new installer once.

## v1.24.0

2026-12-07

* Page order is now 1 Cover, 2 Summary, 3 Map, 4 Topology.
* Page 2 ends with The Bridge Cable Standard: 100% W-2 in-house technicians, Fluke certified and tested, and the live CompanyCam photo portal. Edit or hide it in Settings.
* A spaced hyphen in a project or client name prints as a proper dash, for example Metropolitan — Penns Grove Warehouse. The cover title is a little smaller in a wider column, so long names fit on one line.
* A map page with only a CompanyCam link shows a clean link card.

## v1.23.0

2026-12-07

* Windows app: the toolbar is the title bar. Drag it to move the window, double click it to maximize, and minimize, maximize and close sit in the top right corner. Needs the new installer once.

## v1.22.1

2026-12-07

* Logos can be SVG files. They stay vector, so they print sharp at any size.

## v1.22.0

2026-12-07

* Settings has a Global Brand & Visual Standards section: company details plus a color palette (primary blue, dark navy, surface tint, Fiber SM and Cat6 cable colors) that the PDF and the drawing follow.
* Inter across the whole PDF, topology boxes included, built into the app so it prints the same offline. Labels are uppercase with 0.1em tracking.
* Page 3 drops the CAD title block and uses the same header and footer as the other pages. Every page sits on a 0.5 inch margin with 16 to 20 px gaps.
* PDF file name is Company.Project Overview.Project.v1.

## v1.21.1

2026-12-07

* Export PDF names the file Bridge Cable.Project Overview.Client.Project.Version, for example Bridge Cable.Project Overview.Metro Corp.Metro Warehouse.1
* The cover lists the project name with the client, location, prepared by and date.

## v1.21.0

2026-12-07

* Cover: your logo, company name, phone and website print large at the bottom left.
* Versions print as whole numbers: Version 1, not 1.0.
* Summary page reads Locations and Devices with Quick counts and How it connects, keeps every step the same style, and only states what the drawing shows, with no to be confirmed notes.

## v1.20.0

2026-12-07

* New Settings, from the gear button or File, Settings. Set your company logo, name, phone and website once and they print on every project. New project defaults: prepared by, starting revision, PDF type, which overview pages are on, and standard notes.
* Any project can use different company details from its Sheet tab, for example a Martel Security job, without touching the defaults.
* Logos keep their transparent background instead of turning black.

## v1.19.0

2026-12-07

* The right panel's Item tab is now Page. Switch between page 1 Cover, 2 Summary, 3 Topology and 4 Map, see that page as it will print, and edit it right there. Rack and Cover tabs are hidden.
* New page 4, Network Map: your marked up map image plus a clickable CompanyCam link. Left out on its own until it has an image or a link.
* Each page has an Include box, so any page can be left out per project, and page numbers adjust.

## v1.18.0

2026-12-07

* Export PDF makes a 3 page Project Infrastructure Overview to go with your proposal: a branded cover with your project photo, a summary page counted straight from the drawing (IDFs, drops, cameras, access points, systems included, backbone architecture), and the network topology.
* New projects use the overview by default. The older client set and field set are still in the Sheet tab.

## v1.17.0

2026-12-07

* Import asks about names it does not know. They are highlighted at the top, and Build waits until you pick a category or Skip. Your pick is remembered for every future file.
* More common names map on their own: Exterior Camera, Interior Camera, Dome, Turret, 180, 360 and multisensor become cameras; WAP and WiFi become access points; Dual Drop counts as two.
* IDF and MDF markups read as closets, and fiber or uplink markups as backbone runs, instead of being skipped.

## v1.16.0

2026-12-07

* Backbone is read from the file, never assumed. Markups named like Fiber MDF to IDF01 or DMARC Fiber to MDF draw that exact run with its length, so daisy chains stay chains. Closets with no named feed are left unconnected and called out, with an option to home run them to the MDF.
* Every device gets its own cable line off the closet, with its tag beside its own run, so nothing overlaps.
* Cable defaults: Cat6 to APs, cameras, drops and paging speakers. Composite to card readers, doors, strikes, REX and push to exit.

## v1.15.0

2026-12-07

* Import reads your closet labels. Text boxes like I6-C01, M-AP1 or I7-D02 place each device in its closet, no Spaces needed, and the boxes show those labels so the riser matches the plan.
* Devices on the plan without a label are counted and set to the side, and the import says how many per type.
* Bluebeam summary rows like Bullet Camera (29) are no longer counted twice, and Total Runs counts dual drops as two.
* Big jobs wrap six closets to a row so the PDF stays readable.

## v1.14.0

2026-12-07

* Import picks everything automatically. Columns are chosen for you and tucked away, and any equipment list works, not just Bluebeam: drop in a Logitech room guide, a parts list, or a quote export.
* Mounts, couplers, adapters, software and services are skipped. Mics, video bars, touch panels and extenders land as the right AV devices.
* Lists without closets home everything to the MDF, and a room name carries down to the rows under it.

## v1.13.0

2026-12-07

* Bluebeam import reads Excel files saved from the Markups List, not just CSV.
* Drop in the wrong file, like a drawing exported to Excel, and the app says what it is and walks you through exporting the Markups List instead.

## v1.12.3

2026-12-06

* The update panel in the Windows app says Windows app and shows where updates come from.

## v1.12.2

2026-12-04

* PDF pages print on white again.
* Bluebeam import runs fiber as a trunk off the MDF that drops into the top of each IDF, so no closet looks chained through another.

## v1.12.1

2026-12-04

* Bluebeam import never counts your labels as devices. Text boxes, typewriter text, and anything with Label or Tag in its Subject are skipped, even a Camera Label.

## v1.12.0

2026-12-04

* Bluebeam import keeps your own names apart. Interior Camera and Exterior Camera land as separate boxes in each closet, named the way you labeled them, while cameras still number straight through the building.

## v1.11.0

2026-12-04

* Windows app. Installs like any program, saves projects as files in Documents, Riser Builder, Projects, and exports PDFs straight to a file.
* Saving is automatic. Every change saves a moment later, closing saves first, and the app reopens the last project you had open.
* New look: a cleaner toolbar, a File menu for projects and import and export, undo and redo buttons, and one blue accent.
* The device library has a search box. Type a few letters and press Enter to drop the first match.

## v1.10.0

2026-12-04

* Import from Bluebeam. Export the Markups List to CSV and drop it on the sheet, or use Import, and the riser builds itself: MDF, an IDF per Space, and every device cabled back to its closet.
* Devices of one kind in one closet land as one box with a count. A Model column splits them by model, and Count markups carry their number.
* A preview shows every markup type found and what it becomes. Fix a guess once and the next takeoff maps itself.
* Polyline footage is added up per closet and noted on it. Markups outside any Space are placed to the side, uncabled, and called out.

## v1.9.0

2026-08-20

* Copper now terminates on a patch panel and fibre in an enclosure. A rack with a panel no longer offers copper devices straight onto its switch.
* Route from the drawing, on the Rack tab, lands a whole rack at once: copper on the panels, fibre in the enclosures, then a jumper from every terminated port into the switch.
* Devices land in a zone that asks for their kind where there is one, and never in a zone reserved for something else.
* Ports already filled and jumpers already run are left alone, so routing again after adding devices disturbs nothing.

## v1.8.1

2026-08-20

* Patch panels now list everything that lands in the closet, not only what is cabled one hop from the rack, so devices reaching the rack through a switch show up.
* Data, APs and cameras can all be assigned to the same patch panel.
* The backup folder keeps one file per project. Renaming a job renames its file instead of leaving a second copy behind.

## v1.8.0

2026-08-20

* Closet numbering. Sheet can now number every field device as one run per closet, so everything landing in IDF2 reads I02-01 upward, in blocks by kind.
* The closet code is read off the cabling, so moving a device to another IDF renumbers it into that closet on its own.
* The ports tray says how many devices land in the rack and shows each kind's block of the run.

## v1.7.0

2026-08-20

* The ports panel now has a tray of the devices feeding that rack, grouped by kind, taking the tags and labels straight from the drawing.
* Drag a whole group onto a port to lay the run in from there, drag it onto a zone to fill the zone, or drag a single chip to peel one device off.
* Labels come from the naming on the drawing, so nothing gets retyped and the installer schedule matches the sheet.

## v1.6.0

2026-08-20

* Typical rack elevations. Racks built the same now print once, headed IDF1-IDF6, IDF8-IDF13, and the odd rack with an extra part gets its own page on its own.
* Copy this build to other racks clones the gear and the jumpers inside a rack into as many racks as you tick.
* Port zones. Set aside a run of ports with a name, a note and the device type it is reserved for, so the 2.5G ports say APs only and anything else landing there is flagged.
* Zones print as a legend on the rack page and get their own column on the patch schedule.

## v1.5.0

2026-08-20

* Patch schedules. A port can now say where the other end of its jumper goes, another rack item and a port on it, so the sheet names both ends instead of just what lands on the port.
* Patch straight through to... wires a switch into a patch panel one to one in a single go.
* Each rack prints its own patch schedule page: every jumper touching that rack, both ends with port numbers, what it carries, and a box to tick off.
* A port claimed by two jumpers is flagged, and a patch shows from both ends without being stored twice.

## v1.4.0

2026-08-20

* The backup now gets its own folder. Pick where to keep it once and the app makes a Riser Builder folder there, with a Saves folder inside holding one .json per project.
* A read me goes in beside it explaining what the files are and how to load one back.
* Pointing it at the Riser Builder folder itself no longer nests a second one inside.

## v1.3.0

2026-08-19

* Backup folder: pick a folder once in Projects and every save also writes a plain .json copy of the project there, so your work is not trapped in browser storage.
* Linking a folder writes every project you already have, not just the open one.
* The toolbar says when there is no copy on the computer yet, and Projects says when the folder needs permission again.
* The app now asks the browser to keep its storage permanently, so projects are not cleared when the disk gets tight.
* Autosave no longer waits for a first manual save, so a new drawing cannot be lost by closing the tab.

## v1.2.0

2026-08-19

* Reorder the device sidebar: the arrows button beside Devices lets you drag rows inside a section, or drag a section heading to move the whole block. The order is remembered on this machine.
* Cable ends place by hand: pick a run and drag the white dot at either end anywhere around the outside of its device. Double click a dot, or Reset ends, puts it back on automatic.

## v1.1.1

2026-08-19

* Removed the device and cable run totals from the top of the riser diagram page in the PDF.

## v1.1.0

2026-08-19

* Installs as a real app with its own window, taskbar icon, and offline use.
* Version button in the toolbar with a one click update check.
* Built in changelog so you can see what changed before updating.
* Update now button pulls the new build and reloads, no file swapping.
* Drawings and saved projects survive an update untouched.

## v1.0.0

2026-08-11

* First release.
* Drag to link devices, then place them freely.
* MDF to IDF to device hierarchy with auto numbered tag bubbles.
* Named container boxes and per device quantity counts.
* Rack elevations, device schedule, and cable schedule with CSV export.
* Projects and revisions saved locally, JSON export and import.
* Title block, cover sheet, company branding, and print to PDF.
