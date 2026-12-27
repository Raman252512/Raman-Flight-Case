// Writes the product pages, sitemap.xml and robots.txt into public/.
// Run `node scripts/seo-pages.mjs` after changing the content below.
import { readFile, writeFile } from 'node:fs/promises';
const pub = new URL('../public/', import.meta.url);
export const SITE = 'https://ramanflightcase.in';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const pages = [
  { slug: 'custom-flight-cases', key: 'custom', name: 'Custom Flight Cases', image: 'road-case.jpg', alt: 'Open custom flight case with aluminum edging, metal corners and a divided interior',
    title: 'Custom Flight Cases in Mumbai & Virar | Raman Flight Case',
    desc: 'Custom flight cases built to your equipment’s size, with fitted padding, dividers, handles and wheels. Made in Vasai-Virar for Mumbai and beyond. Get a quote.',
    h1: 'Custom flight cases, made to your size',
    intro: 'When a ready-made box is too big, too small or the wrong shape, the equipment moves around inside it. A custom flight case starts from your equipment’s measurements, so the padding holds it where it should be.',
    uses: ['Equipment with an unusual shape or parts that stick out', 'Several items that always travel together', 'Fragile or high-value equipment that is moved often', 'Replacing a worn-out case for the same equipment'],
    plan: [['Size and shape', 'The inside is planned around the largest points of the equipment, including knobs, handles and connectors.'], ['Padding and dividers', 'Foam and dividers are positioned to support the strong parts of the equipment and keep separate items apart.'], ['Handles and wheels', 'The loaded weight decides how many handles the case needs and whether wheels make sense.'], ['How it opens', 'A lift-off lid, hinged lid or front opening is chosen by how you load and use the equipment.']],
    faq: [['How do I measure my equipment for a custom flight case?', 'Measure the length, width and height at the widest points, including knobs, handles and connectors. Send those with the model name, weight and a few photos.'], ['Can one flight case hold more than one item?', 'Yes. Share the full list of items that travel together, and the interior can be planned with separate compartments.'], ['What does a custom flight case cost?', 'The price depends on size, interior layout, hardware and quantity. Send your measurements and we will prepare a quote before any work begins.']] },
  { slug: 'musical-instrument-flight-cases', key: 'instruments', name: 'Musical Instrument Cases', image: 'foam-case.jpg', alt: 'Black equipment case with egg-crate foam lid and divided compartments',
    title: 'Musical Instrument Flight Cases, Mumbai | Raman Flight Case',
    desc: 'Flight cases for guitars, keyboards, drums and touring instruments, with interiors fitted to your instrument. Made in Vasai-Virar, near Mumbai. Request a quote.',
    h1: 'Flight cases for musical instruments',
    intro: 'Instruments are knocked, stacked and tilted between home, studio, van and stage. A fitted case supports the body and protects delicate parts such as necks, keys and pegs.',
    uses: ['Guitars and bass guitars', 'Keyboards, synthesizers and MIDI controllers', 'Drums, cymbals and hardware', 'Instruments with their pedals, stands and cables'],
    plan: [['Support in the right place', 'Weight should rest on the strong parts of the instrument, not on keys, strings or controls.'], ['Room for accessories', 'Pedals, adapters and cables can have their own compartment, so they do not press on the instrument.'], ['One person or two', 'Tell us who carries the case. That changes the handle positions and whether wheels help.'], ['Travel by van or air', 'Tell us if you fly with the instrument, so size and weight can be discussed before the build.']],
    faq: [['What details do you need for a keyboard or guitar case?', 'The brand and model, measurements at the widest points, weight, photos and a list of accessories that should fit in the same case.'], ['Can you make a case for an Indian classical instrument?', 'Send photos and measurements. Unusual shapes are what a custom interior is for, and we will confirm the layout with you before building.'], ['Will an airline accept my flight case?', 'Every airline sets its own size and weight limits. Check your airline’s limits first and share them with us before the size is finalised.']] },
  { slug: 'dj-audio-flight-cases', key: 'audio', name: 'DJ & Audio Equipment Cases', image: 'foam-case.jpg', alt: 'Black equipment case with egg-crate foam lid and divided compartments',
    title: 'DJ Flight Case for Controllers, Mumbai | Raman Flight Case',
    desc: 'Flight cases for DJ controllers, mixers, amplifiers, microphones and rack gear, planned around your setup and cables. Made in Vasai-Virar, near Mumbai.',
    h1: 'DJ flight cases for controllers and players',
    intro: 'DJ and sound equipment is loaded in and out for every event. A well-planned case protects faders and knobs, keeps cables together and makes setting up quicker.',
    uses: ['DJ controllers and players', 'Mixing consoles', 'Amplifiers and rack equipment', 'Microphones, stands and cables'],
    plan: [['Clearance for controls', 'Faders and knobs need space above them, so the lid never presses on them.'], ['Cable access', 'Decide if the equipment is used inside the case. If so, openings for cables can be planned.'], ['Rack or fitted interior', 'Rack-mounted equipment needs rails, while tabletop equipment needs a fitted base.'], ['Loading and stacking', 'Sound cases are heavy. Handles, wheels and case height are planned around your vehicle and crew.']],
    faq: [['Can I use my DJ controller while it is in the case?', 'Tell us if you want this. The lid, cable openings and laptop space can then be planned around it.'], ['Can you make a rack case for amplifiers?', 'Send the number of rack units, the depth of your deepest unit including its connectors, and the total weight.'], ['Can the mixer and its cables go in one case?', 'Yes, if you share the size of both. A separate compartment keeps the cables away from the controls.']] },
  { slug: 'led-lcd-tv-flight-cases', key: 'displays', name: 'LED & LCD Display Cases', image: 'road-case.jpg', alt: 'Aluminum-edged flight case with padded interior and metal corners',
    title: 'TV Flight Case for LED & LCD, Mumbai | Raman Flight Case',
    desc: 'Padded flight cases for TVs, monitors, LED panels and plasma displays, single or multiple. Made in Vasai-Virar for events and rentals across Mumbai.',
    h1: 'TV flight cases for LED and LCD screens',
    intro: 'Screens break when something presses on the panel or when they lie flat under weight. A display case holds the screen by its frame, upright, with padding on every side.',
    uses: ['Televisions for events and exhibitions', 'Monitors for studios and shoots', 'LED wall panels and modules', 'Rental stock that goes out every week'],
    plan: [['Upright storage', 'The screen travels standing up, supported at its frame, with nothing touching the display surface.'], ['One screen or several', 'More than one screen can share a case with padded dividers between them.'], ['Stands and brackets', 'Tell us if stands, wall mounts and remotes travel with the screen.'], ['Wheels for heavy screens', 'Large screens are awkward to carry, so wheels and side handles are worth discussing.']],
    faq: [['What size do you need for a TV flight case?', 'Send the exact model number and the outer width, height and thickness. The diagonal inch size alone is not enough.'], ['Can two or more TVs fit in one flight case?', 'Yes. Share the size, weight and quantity. We will also discuss whether one large case will still be practical to move.'], ['Can you make cases for LED wall panels?', 'Send the panel size, thickness, weight and how many you want in each case.']] },
  { slug: 'industrial-equipment-flight-cases', key: 'industrial', name: 'Industrial Equipment Cases', image: 'road-case.jpg', alt: 'Heavy-duty equipment case with aluminum edges and reinforced corners',
    title: 'Industrial Equipment Cases, Mumbai | Raman Flight Case',
    desc: 'Protective cases for testing instruments, machine parts, field and demo equipment, planned around your sizes and weight. Made in Vasai-Virar, near Mumbai.',
    h1: 'Cases for industrial equipment',
    intro: 'Testing instruments, demo units and machine parts often travel between factory, site and customer. A dedicated case keeps every part in its place and makes it easy to see if something is missing.',
    uses: ['Testing and measuring instruments', 'Sales demo and exhibition units', 'Machine parts and components', 'Service kits for field engineers'],
    plan: [['A place for each part', 'Separate compartments stop parts hitting each other and make checking quicker.'], ['Weight and lifting', 'Share the full loaded weight, so handles and wheels are chosen for it.'], ['Repeat orders', 'If you need several matching cases, tell us the quantity at the start.'], ['Site conditions', 'Tell us about dust, rain and rough handling, so the build can be discussed honestly.']],
    faq: [['Can you make several identical cases?', 'Yes. Share the quantity and delivery location with your measurements for a combined quote.'], ['Can you work from a drawing?', 'Yes. Send a dimensioned drawing with weight and photos. Physical measurements are useful as a cross-check.'], ['Do you share the design before building?', 'The layout, price and delivery details are confirmed with you before manufacturing begins.']] },
  { slug: 'tool-cases', key: 'tools', name: 'Tool Cases', image: 'foam-case.jpg', alt: 'Black equipment case with egg-crate foam lid and divided compartments',
    title: 'Custom Tool Cases in Mumbai & Virar | Raman Flight Case',
    desc: 'Custom tool cases with fitted compartments for tools, spares and accessories. Made in Vasai-Virar for technicians and crews in Mumbai. Request a quote.',
    h1: 'Custom tool cases',
    intro: 'Loose tools damage each other and go missing. A tool case with a fixed place for each item keeps the kit complete and ready for the next job.',
    uses: ['Technicians and service teams', 'Event, light and sound crews', 'Camera and production crews', 'Workshops that send tools to site'],
    plan: [['Layout by use', 'The tools you need first should be the easiest to reach.'], ['Compartments or foam', 'Compartments suit mixed tools. Fitted foam suits precision tools.'], ['Weight', 'Metal tools add up quickly. Two smaller cases can be easier to carry than one large one.'], ['Room to grow', 'Leave space if you plan to add tools later.']],
    faq: [['How do I share my tool list?', 'Lay the tools out on the floor, take a photo from above with a measuring tape in view, and send it on WhatsApp with the list.'], ['Can the tool case have wheels?', 'Yes. Tell us the approximate loaded weight and where the case will be used.'], ['Can power tools and hand tools share a case?', 'Yes, with separate compartments, if the loaded weight stays practical.']] },
  { slug: 'trolley-flight-cases', key: 'trolleys', name: 'Trolley Cases', image: 'road-case.jpg', alt: 'Flight case with aluminum edging that can be planned with wheels and handles',
    title: 'Trolley Flight Cases with Wheels | Raman Flight Case, Mumbai',
    desc: 'Flight cases with wheels for heavy equipment that moves between venues, vehicles and sites. Made in Vasai-Virar, near Mumbai. Send your size for a quote.',
    h1: 'Trolley flight cases with wheels',
    intro: 'If a case takes two people to lift, wheels save time at every venue. A trolley case is planned around the loaded weight and the surfaces it rolls on.',
    uses: ['Heavy equipment moved by one or two people', 'Touring, exhibitions and events', 'Rental equipment', 'Cables, stands and bulk accessories'],
    plan: [['Loaded weight', 'Wheels and handles are chosen for the full weight, not the empty case.'], ['Floor and access', 'Smooth halls, rough ground, lifts and stairs all need different choices.'], ['Vehicle size', 'Check the door and floor of your vehicle, so cases fit side by side.'], ['Brakes', 'Ask for brakes if the case will stand on a slope or be used as a work surface.']],
    faq: [['Should I choose two wheels or four?', 'Two wheels suit lighter cases that are tilted and pulled. Four wheels suit heavy cases that are pushed upright.'], ['Can wheels be removed for transport?', 'Mention this in your request, so the options and cost can be discussed before the build.'], ['Will the case fit through my door or lift?', 'Measure the narrowest door or lift on your route and send it with your equipment size.']] },
  {"slug": "amplifier-rack-cases", "key": "audio", "name": "Amplifier & Rack Cases", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "Amplifier Flight Case & Rack Case, Mumbai | Raman Flight Case", "desc": "Rack flight cases for amplifiers, wireless receivers, processors and power units. Planned by rack units, depth and weight. Made in Vasai-Virar, near Mumbai.", "h1": "Amplifier flight cases and rack cases", "intro": "Rack equipment is heavy at the front and full of connectors at the back. A rack case holds each unit on rails, leaves room for cables and lets you wire the system once instead of at every event.", "uses": ["Power amplifiers", "Wireless microphone receivers", "Crossovers, processors and equalisers", "Power distribution and patch panels"], "plan": [["Rack units", "Rack height is counted in units (U). One unit is 44.45 mm. Add up the units you have now and leave space for the ones you plan to add."], ["Usable depth", "Measure the deepest unit with its plugs connected. Connectors at the back often need more space than people expect."], ["Air flow", "Amplifiers get warm. Front and rear lids that come off, and empty space where the manual asks for it, let air move."], ["Total weight", "Amplifiers add up quickly. The loaded weight decides the handles, the wheels and whether two smaller racks are better than one."]], "faq": [["How many U do I need?", "Check the front panel height of each unit in its manual and add them together. If you are unsure, send photos of the front of each unit with a measuring tape."], ["Can the amplifier stay in the case while it is running?", "Rack cases are usually planned with front and rear covers that come off, so the equipment stays inside. Keep the ventilation space given in the amplifier manual."], ["Can a mixer sit on top of the rack?", "A combined case can be discussed. Send the mixer size along with the rack units, so the height and weight stay practical."]]},
  {"slug": "moving-head-light-flight-cases", "key": "custom", "name": "Moving Head & Stage Light Cases", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "PAR Light & Moving Head Flight Cases | Raman Flight Case", "desc": "Flight cases for moving heads, beam lights, LED PARs and DMX controllers, with a fitted space for each light. Made in Vasai-Virar for crews in Mumbai.", "h1": "Flight cases for PAR lights and moving heads", "intro": "Moving lights have a heavy base, a moving yoke and a lens that must not be hit. A fitted case supports the base, holds the head still and keeps clamps and cables away from the glass.", "uses": ["Moving head and beam lights", "LED PAR and wash lights", "DMX controllers and dimmers", "Clamps, safety wires and cables"], "plan": [["One, two or four in a case", "Two lights in a case are easier to lift. Four save space in the vehicle but need wheels and more people."], ["Head position", "Tell us how the head locks or rests for transport, so the padding supports it in that position."], ["Clamps on or off", "If clamps stay fitted to the lights, the case has to be deeper. Tell us how your crew works."], ["Stacking", "Matching case sizes stack better and fill the vehicle with less wasted space."]], "faq": [["What details do you need for a moving head case?", "The brand and model, width, depth and height with the head in its transport position, weight, clamp type and how many lights you want in each case."], ["Can PAR lights and cables go in one case?", "Yes, with a separate compartment, so cables and clamps do not scratch the lenses."], ["Can you make many cases of the same size?", "Yes. Share the full quantity at the start, so all of them can be planned and quoted together."]]},
  {"slug": "camera-flight-cases", "key": "custom", "name": "Camera & Lens Cases", "image": "foam-case.jpg", "alt": "Black equipment case with egg-crate foam lid and divided compartments", "title": "Camera & Lens Flight Cases in Mumbai | Raman Flight Case", "desc": "Flight cases for cinema cameras, lenses, gimbals, monitors and lighting used on shoots. Fitted interiors, made in Vasai-Virar for crews across Mumbai.", "h1": "Camera and lens flight cases", "intro": "On a shoot, equipment is opened, packed and moved many times a day. A case with a clear place for each body, lens and battery is quicker to pack and makes a missing item easy to notice.", "uses": ["Cinema and video cameras", "Lens sets and filters", "Gimbals, monitors and wireless video", "Rental kits that go out often"], "plan": [["Built up or taken apart", "Decide if the camera travels with its cage, plate and lens fitted. That changes the size of the case completely."], ["Foam or dividers", "Cut foam holds one fixed kit. Dividers suit a kit that changes from shoot to shoot."], ["Checking the kit", "One space for each item lets the crew count everything at a glance at pack-up."], ["Carry or roll", "Tell us if the case goes in a car, a tempo or on a flight, so size and weight can be discussed first."]], "faq": [["What should I send for a camera case quote?", "A list of every item with its size, one photo of everything laid out with a measuring tape, the total weight and the quantity of cases."], ["Can I add lenses later?", "Mention it now, so spare space or movable dividers can be planned."], ["Can camera batteries go in the case on a flight?", "Airlines have their own rules for lithium batteries, and spare batteries normally travel in cabin baggage. Check with your airline before you pack."]]},
  {"slug": "drone-flight-cases", "key": "custom", "name": "Drone Cases", "image": "foam-case.jpg", "alt": "Black equipment case with egg-crate foam lid and divided compartments", "title": "Drone Flight Cases, Custom Made in Mumbai | Raman Flight Case", "desc": "Custom drone cases with space for the aircraft, controller, propellers, batteries and payload. Made to your measurements in Vasai-Virar, near Mumbai.", "h1": "Custom drone flight cases", "intro": "Drone arms, propellers, cameras and antennas are easy to damage in a loose box. A drone case is planned around how the aircraft folds and which parts come off before transport.", "uses": ["Survey and mapping drones", "Filming drones with cameras", "Agriculture and larger drones", "Training kits and spare parts"], "plan": [["Folded or assembled", "Measure the drone the way it will travel, with arms folded or propellers removed."], ["Camera and gimbal", "The camera should not carry any weight. Padding supports the body and leaves the gimbal free."], ["Batteries and charger", "Give batteries their own compartment, away from loose metal parts and tools."], ["Field use", "Tell us if you open the case on the ground, in a vehicle or in dusty places."]], "faq": [["Do I need to send the drone to you?", "Start with the model, measurements and photos. We will tell you if we need to check the actual drone for a close fit."], ["Can the controller and tablet fit in the same case?", "Yes. Add them to the list with their sizes, so each one gets its own space."], ["Can drone batteries fly in the case?", "Rules for lithium batteries depend on their size and the airline. Check with the airline before travel."]]},
  {"slug": "mixer-flight-cases", "key": "audio", "name": "Mixer Flight Cases", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "Mixer Flight Case, Made to Size, Mumbai | Raman Flight Case", "desc": "Mixer flight cases for analogue and digital mixing consoles, with space for faders, plugs and cables. Made to your mixer’s size in Vasai-Virar, near Mumbai.", "h1": "Mixer flight cases, made for your console", "intro": "A mixer has faders and knobs on top and sockets at the back, and both break when a box presses on them. A mixer flight case leaves clear space above the controls and supports the body from below.", "uses": ["Small and medium analogue mixers", "Digital mixing consoles", "Mixer and amplifier combinations", "Mixers used with a laptop"], "plan": [["Exact model", "Mixers with similar names can have different sizes. For example, tell us if yours is a Yamaha MG16XU or another MG model, and measure it as well."], ["Space above the faders", "The lid needs clearance, so nothing touches the faders and knobs when the case is stacked or tilted."], ["Working inside the case", "If the mixer stays in the case during the show, plan the cable space at the back and a lid that lifts off."], ["Laptop shelf and wheels", "A sliding shelf for a laptop or wheels can be discussed. Both change the size, weight and price."]], "faq": [["What size do I send for a mixer flight case?", "Width, depth and height at the highest knob, with the model name. Add the space the plugs need behind the mixer if they stay connected."], ["What is the price of a mixer flight case?", "It depends on the mixer size, the interior, a laptop shelf, wheels and quantity. Send the model and measurements for a quote."], ["Can the mixer and amplifier go in one case?", "A combined case with a mixer on top and a rack below can be discussed. Check first that your crew can still lift the total weight."]]},
  {"slug": "keyboard-flight-cases", "key": "instruments", "name": "Keyboard Flight Cases", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "Keyboard Flight Case: 61, 76, 88 Key | Raman Flight Case", "desc": "Keyboard flight cases for 61, 76 and 88 key keyboards, synthesizers and stage pianos. Made to your model’s size in Vasai-Virar, near Mumbai. Get a quote.", "h1": "Keyboard flight cases for 61, 76 and 88 keys", "intro": "A keyboard is long, and its keys and screen should never carry weight. A keyboard flight case supports the body from end to end and keeps the lid away from the keys, knobs and display.", "uses": ["61 key arranger keyboards", "76 and 88 key stage pianos", "Synthesizers and workstations", "MIDI controllers"], "plan": [["Number of keys is not enough", "Two 61 key keyboards can differ in length and depth. Send the exact model and measured size."], ["Support under the body", "Padding goes under the strong parts of the body and at both ends, so the keyboard does not slide."], ["Pedal, adapter and cables", "A separate space keeps the adapter and pedal from scratching the keys."], ["Carrying", "An 88 key case is long and heavy. Handles at both ends, or wheels at one end, make it easier to move."]], "faq": [["Which measurements do you need for a keyboard case?", "Length, depth and height at the highest knob or screen, plus weight. Include the music stand if it stays fitted."], ["Can the keyboard stand fit in the same case?", "It can be planned, but it adds weight and length. A separate bag or case for the stand is often easier to carry."], ["Can you supply cases with wheels for 88 key keyboards?", "Yes, wheels can be added. Tell us the weight and if the case has to go up stairs."]]},
  {"slug": "guitar-flight-cases", "key": "instruments", "name": "Guitar Flight Cases", "image": "foam-case.jpg", "alt": "Black equipment case with egg-crate foam lid and divided compartments", "title": "Guitar Flight Case, Custom Made, Mumbai | Raman Flight Case", "desc": "Guitar flight cases for electric, acoustic and bass guitars, with neck support and space for pedals. Made to size in Vasai-Virar, near Mumbai.", "h1": "Guitar flight cases", "intro": "The neck and headstock are the weak points of a guitar. A hard case supports the neck, holds the body still and keeps weight off the bridge and strings.", "uses": ["Electric guitars", "Acoustic guitars", "Bass guitars", "Two or more guitars, or a guitar with pedals"], "plan": [["Shape and size", "Send the total length, body width at the widest point, and body depth. An acoustic body needs a much deeper case than an electric one."], ["Neck support", "The neck should rest on padding, with the headstock free, so a knock does not go straight to it."], ["Pedals and cables", "Pedals are heavy and hard. They need their own closed compartment, away from the guitar."], ["Flying with it", "Check your airline’s size limit first. It decides how large the outside of the case can be."]], "faq": [["Can one case hold two guitars?", "Yes. Send the size of both. A padded divider keeps them apart, and the weight will be higher."], ["Can you make a pedalboard case?", "Yes. Send the board length, width and the height of the tallest pedal with its plug in."], ["Is a hard case better than a gig bag?", "A gig bag is lighter for daily travel. A hard case protects better when the guitar is stacked with other equipment or handled by others."]]},
  {"slug": "microphone-flight-cases", "key": "audio", "name": "Microphone Cases", "image": "foam-case.jpg", "alt": "Black equipment case with egg-crate foam lid and divided compartments", "title": "Microphone Flight Case with Foam, Mumbai | Raman Flight Case", "desc": "Microphone flight cases with a separate foam space for each mic, plus receivers, clips and cables. Made to your list in Vasai-Virar, near Mumbai.", "h1": "Microphone flight cases", "intro": "Loose microphones get dented grilles and go missing after an event. A case with one space for each microphone protects them and shows straight away if one has not come back.", "uses": ["Wired vocal microphones", "Wireless handheld and lapel sets", "Drum and instrument microphone kits", "Clips, adapters and batteries"], "plan": [["Count first", "Tell us how many microphones you have today and how many you may add."], ["Foam space for each one", "Microphones have different diameters. Measure the thickest part of each model."], ["Receivers and transmitters", "Wireless receivers can go in the same case or in a rack. Tell us how you set up on site."], ["Clips and cables", "Keep these in a separate section, so metal parts do not hit the grilles."]], "faq": [["How many microphones can one case hold?", "It depends on their size and the case you can carry comfortably. Send your list and we will suggest a layout."], ["Can stands go in the same case?", "Stands are long and heavy, so they usually travel better in a trunk or a separate case."], ["Can you make a case for a wireless mic set with its receiver?", "Yes. Send the size of the receiver, the microphones and the adapter."]]},
  {"slug": "cable-trunk-cases", "key": "trolleys", "name": "Cable Trunks", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "Cable Trunk & Cable Flight Cases, Mumbai | Raman Flight Case", "desc": "Cable trunks and flight cases on wheels for audio, power and lighting cables, stands and clamps. Made in Vasai-Virar for event crews in Mumbai.", "h1": "Cable trunks and cable flight cases", "intro": "Cables are heavy, get tangled and are always needed first. A cable trunk with dividers and wheels keeps each type apart and saves time at load-in and load-out.", "uses": ["Audio and snake cables", "Power cables and distribution", "Lighting and DMX cables", "Stands, clamps and accessories"], "plan": [["Dividers", "Sections for each type or length of cable make them quicker to find."], ["Weight", "A trunk full of copper cable is very heavy. Two medium trunks are often safer to move than one large one."], ["Wheels and brakes", "Wheels are chosen for the loaded weight. Brakes help on ramps and in vehicles."], ["Matching sizes", "Trunks with the same width and height stack and load better in a truck."]], "faq": [["What size of cable trunk do I need?", "Coil your cables the way you normally do, put them together on the floor and measure the length, width and height of the pile. Weigh a few coils too."], ["Can dividers be moved?", "Ask for this in your request, so the options can be planned before the build."], ["Can a trunk double as a work table?", "Tell us if you want to use the top as a surface, so the height and lid can be discussed."]]},
  {"slug": "speaker-flight-cases", "key": "audio", "name": "Speaker Flight Cases", "image": "road-case.jpg", "alt": "Aluminum-edged flight case with metal corners, latches and a padded interior", "title": "Speaker Flight Case, Made to Size, Mumbai | Raman Flight Case", "desc": "Speaker flight cases for PA tops, monitors, line array boxes and subwoofers, planned by size and weight. Made in Vasai-Virar, near Mumbai. Get a quote.", "h1": "Speaker flight cases", "intro": "Speakers are heavy, and their grilles, corners and connectors take the damage during transport. A speaker case protects the cabinet and makes it easier to roll, stack and load.", "uses": ["PA and DJ speakers", "Stage monitors", "Line array boxes", "Subwoofers"], "plan": [["One or two in a case", "Two speakers in a case save space, but check that your crew can lift the loaded weight."], ["Handles and mounts", "Measure over the handles, feet and mounting points, not only the cabinet."], ["Front grille", "The grille should face padding that does not press on it."], ["Wheels", "Most speaker cases need wheels. Tell us about stairs, ramps and rough ground on your usual venues."]], "faq": [["Do I need a case or a cover?", "A cover protects from dust and scratches. A case also protects from knocks and stacking, which matters if the speakers travel often."], ["What details do you need for a quote?", "The model, width, depth, height, weight, how many speakers go in each case and the total number of cases."], ["Can you make cases for speaker pairs?", "Yes. Send the size of one speaker and tell us if stands or cables go in the same case."]]}
];

export const homeFaq = [
  ['Where is Raman Flight Case located?', 'We are based in Virar East, Palghar district, Maharashtra, close to Mumbai. Call or WhatsApp +91 80879 09448 before visiting.'],
  ['What is a flight case?', 'A flight case is a strong protective box for moving equipment. It usually has rigid panels, metal edges and corners, latches, and a padded interior that stops the equipment moving.'],
  ['How much does a flight case cost?', 'Our custom flight cases start at ₹9,999. The final price depends on the size, interior layout, hardware, wheels and quantity. Send your equipment’s measurements and we will share the price before manufacturing begins.'],
  ['What should I send to get a quote?', 'Send the equipment name or model, length, width, height, weight, quantity, a few photos and your delivery city.'],
  ['Which equipment can you supply cases for?', 'Musical instruments, DJ and audio equipment, LED and LCD displays, industrial equipment and tools, plus custom and trolley cases for other equipment.']
];

const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
export const business = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': SITE + '/#business', name: 'Raman Flight Case', url: SITE + '/',
  telephone: '+918087909448', image: SITE + '/assets/road-case.jpg', logo: SITE + '/assets/raman-logo.jpg',
  description: 'Supplier of custom flight cases for instruments, DJ and audio gear, displays, tools and industrial equipment.',
  address: { '@type': 'PostalAddress', streetAddress: 'Phoolpada Road, Virar East', addressLocality: 'Virar', addressRegion: 'Maharashtra', postalCode: '401305', addressCountry: 'IN' },
  areaServed: ['Mumbai', 'Virar', 'Vasai', 'Thane', 'Palghar']
};
export const social = (title, desc, path, image) => `<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Raman Flight Case">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/${image}">
<meta name="twitter:card" content="summary_large_image">`;
export const faqHtml = (items) => items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ');

const contact = await readFile(new URL('contact.html', pub), 'utf8');
const header = contact.slice(contact.indexOf('<a class="skip"'), contact.indexOf('<main'));
const footer = contact.slice(contact.indexOf('<footer'), contact.indexOf('</html>'));

const links = { 'Guitars and bass guitars': 'guitar-flight-cases', 'Keyboards, synthesizers and MIDI controllers': 'keyboard-flight-cases', 'Mixing consoles': 'mixer-flight-cases', 'Amplifiers and rack equipment': 'amplifier-rack-cases', 'Microphones, stands and cables': 'microphone-flight-cases', 'Cables, stands and bulk accessories': 'cable-trunk-cases', 'Mixer and amplifier combinations': 'amplifier-rack-cases' };
for (const p of pages) {
  const path = '/' + p.slug;
  await writeFile(new URL(p.slug + '.html', pub), `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#151617">
${social(p.title, p.desc, path, p.image)}
<link rel="icon" href="/assets/favicon-96.png" sizes="96x96" type="image/png">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/styles.css">
<script src="/script.js" defer></script>
${ld({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', name: p.name, serviceType: p.name, description: p.desc, url: SITE + path, provider: { '@id': SITE + '/#business' }, areaServed: business.areaServed },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: SITE + path }] }
] })}
</head>
<body id="top">
${header}<main id="main">
  <section class="hero page-hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.name)}</span></nav>
        <h1>${esc(p.h1)}</h1>
        <p class="hero-lead">${esc(p.intro)}</p>
        <div class="actions"><a class="button" href="/contact?case=${p.key}#quote">Request a quote <span aria-hidden="true">↗</span></a><a class="button outline" href="https://wa.me/918087909448">WhatsApp us <span aria-hidden="true">↗</span></a></div>
      </div>
      <figure class="hero-figure"><img src="/assets/${p.image}" width="1024" height="1024" fetchpriority="high" alt="${esc(p.alt)}"></figure>
    </div>
  </section>
  <section class="section light">
    <div class="wrap about-grid">
      <div><h2>What it’s for</h2><ul class="use-list">${p.uses.map((u) => `<li>${links[u] ? `<a href="/${links[u]}">${esc(u)}</a>` : esc(u)}</li>`).join('')}</ul></div>
      <div><h2>How we plan it</h2><dl class="plan-list">${p.plan.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></div>
    </div>
  </section>
  <section class="section faq-section">
    <div class="wrap faq-grid">
      <div><h2>Common questions</h2><p class="faq-more"><a href="/flight-case-price-guide">What decides the price</a><a href="/how-to-measure-for-a-flight-case">How to measure your equipment</a></p></div>
      <div class="faq">
        ${faqHtml(p.faq)}
      </div>
    </div>
  </section>
  <section class="section light more-cases">
    <div class="wrap"><h2>Other flight cases</h2><ul class="case-links">${pages.filter((o) => o !== p).map((o) => `<li><a href="/${o.slug}">${esc(o.name)}</a></li>`).join('')}</ul><p class="made-by">Supplied by <a href="/">Raman Flight Case, flight case company in Mumbai and Virar</a>.</p></div>
  </section>
  <section class="final-cta"><div class="wrap cta-row"><div><h2>Send us your size.</h2></div><a class="button button-dark" href="/contact?case=${p.key}#quote">Request a quote <span aria-hidden="true">↗</span></a></div></section>
</main>
${footer}</html>
`);
}
export const guides = [
  { slug: 'flight-case-price-guide', name: 'Flight case price guide', title: 'Flight Case Price in India: What Decides the Cost',
    desc: 'What decides a flight case price in India: size, panels, foam, hardware, wheels and quantity. See what to send for an accurate quote and how to save money.',
    h1: 'What decides the price of a flight case?',
    intro: 'Two cases that look alike can have very different prices. These are the things that change the cost, and the details that help you get an accurate quote the first time.',
    parts: [['What is the starting price?', ['Our custom flight cases start at ₹9,999. Larger cases, cut foam, rack rails and wheels cost more, so send your equipment size for the exact price.']],
    
      ['Size', ['Size has the biggest effect. A larger case needs more panel, edging and foam, and often more handles and stronger hardware.', 'Measure the equipment, not the old case. Extra empty space costs money and lets the equipment move.']],
      ['Interior', ['An open interior is the simplest. Dividers take more work. Foam cut to the shape of one item takes the most, because every opening has to be measured.']],
      ['Hardware and wheels', ['Latches, handles, corners and wheels are chosen for the loaded weight. Heavy equipment needs stronger parts, and wheels with brakes cost more than a case without wheels.']],
      ['Quantity', ['Several identical cases can share the same measurements and cutting plan. If you will need more later, mention it at the start.']],
      ['Delivery', ['A finished case is mostly air, so transport depends on its size as well as its weight. Include your delivery city when you ask for a price.']],
      ['How to keep the cost sensible', ['Carry items that travel together in one case, if the weight stays practical.', 'Choose dividers instead of fully cut foam when the equipment is not fragile.', 'Pay for wheels only where the weight needs them.', 'When you compare quotes, check that size, panel, foam, hardware and delivery are the same in each.']]
    ],
    faq: [['Can you give a price without measurements?', 'Only a rough idea. An accurate price needs the length, width, height, weight, interior and quantity.'], ['Is a ready-made case cheaper than a custom case?', 'It can be, if your equipment fits it properly. A custom case makes sense when the fit is poor or the equipment is fragile or expensive.']] },
  { slug: 'how-to-measure-for-a-flight-case', name: 'How to measure for a case', title: 'How to Measure Equipment for a Flight Case (5 Steps)',
    desc: 'Measure your equipment for a flight case in five steps: length, width, height, parts that stick out, weight, accessories and photos to send for a quote.',
    h1: 'How to measure your equipment for a flight case',
    intro: 'A good fit starts with good measurements. You need a tape measure, a weighing scale and a phone camera. Write every size in centimetres.',
    parts: [
      ['1. Measure the widest points', ['Put the equipment on a flat floor. Measure length, width and height at the widest points, not only the main body.']],
      ['2. Include everything that sticks out', ['Add knobs, feet, handles, antennas and connectors. If a cable stays plugged in, measure with the plug in place.', 'Note which parts are delicate, so no padding presses on them.']],
      ['3. Weigh it', ['Weigh the equipment with its accessories. The total decides the handles and wheels. If the scale is too small, look for the weight in the product manual.']],
      ['4. List the accessories', ['Adapters, cables, stands and remotes need space too. Put them beside the equipment and take one photo of everything.']],
      ['5. Take clear photos', ['Take photos from the front, side, back and top, with the tape measure visible. Send the brand and model name as well.']],
      ['Before you send it', ['Measure twice. Then check your car door, lift or staircase, because the finished case will be bigger than the equipment.']]
    ],
    faq: [['Should I add extra space for foam?', 'No. Send the exact size of the equipment. The padding space is added when the case is planned.'], ['I only know the model number. Is that enough?', 'It helps, but please measure as well. Models can have different versions, stands or fittings.']] },
  {"slug": "flight-case-vs-road-case", "name": "Flight case or road case?", "title": "Flight Case vs Road Case: What Is the Difference?", "desc": "What a flight case is, how it differs from a road case and an ATA case, the parts it is made of, and how to choose the right type for your equipment.", "h1": "Flight case, road case or ATA case?", "intro": "These names are often used for the same kind of box: rigid panels, metal edges, strong corners and a padded interior. The difference is mostly in how the case will be used.", "parts": [["What is a flight case?", ["A flight case is a rigid protective box for equipment that is moved often. The name comes from cases made for air transport, but most of them travel by van and truck."]], ["What is a road case?", ["Road case is the name touring crews use. It usually means a larger case on wheels for sound, lighting and stage equipment. In India, people often call these flight cases too."]], ["What is an ATA case?", ["ATA refers to ATA 300, an airline industry specification for shipping containers. A case should only be called ATA rated if it was built and tested for it. If you need this, ask any manufacturer for proof in writing."]], ["The main parts", ["Panels: the flat sides, commonly plywood with a hard surface.", "Edging and corners: metal parts that take the knocks.", "Latches and hinges: they keep the lid closed and in line.", "Handles and wheels: chosen for the loaded weight.", "Interior: foam, dividers or rack rails that stop the equipment moving."]], ["Which one should you choose?", ["For one fragile item, choose a case with a fitted interior.", "For a kit that changes, choose dividers.", "For amplifiers and receivers, choose a rack case.", "For heavy equipment moved to many venues, choose a trolley case with wheels."]]], "faq": [["Is a flight case waterproof?", "Not by default. A normal case protects from knocks and light dust. Tell the manufacturer if the case will stand in rain."], ["Can I check in a flight case on a plane?", "Only if its size and weight are within your airline’s limits. Check those limits before you order."]]},
  {"slug": "flight-case-kya-hota-hai", "lang": "hi", "name": "फ्लाइट केस की जानकारी हिंदी में", "title": "फ्लाइट केस क्या होता है? कीमत, साइज़ और ऑर्डर की जानकारी", "desc": "फ्लाइट केस क्या होता है, किस सामान के लिए बनता है, कीमत किन बातों पर निर्भर करती है और नाप कैसे लें। वसई-विरार, मुंबई के पास बने कस्टम फ्लाइट केस।", "h1": "फ्लाइट केस क्या होता है?", "intro": "फ्लाइट केस एक मज़बूत बॉक्स होता है, जिसमें महंगा या नाज़ुक सामान सुरक्षित ले जाया जाता है। इसमें सख़्त पैनल, मेटल के किनारे और कॉर्नर, लॉक, हैंडल और अंदर फोम या खाने होते हैं।", "parts": [["किस सामान के लिए बनता है?", ["DJ कंट्रोलर, मिक्सर और एम्प्लीफायर", "LED, LCD टीवी और मॉनिटर", "गिटार, कीबोर्ड और दूसरे वाद्य यंत्र", "कैमरा, लेंस, ड्रोन और स्टेज लाइट", "मशीन के पार्ट, टेस्टिंग उपकरण और औज़ार"]], ["कीमत किन बातों पर निर्भर करती है?", ["केस का साइज़, अंदर का फोम या खाने, हैंडल और पहिए, कितने केस चाहिए और डिलीवरी का शहर। सही कीमत के लिए सामान का नाप भेजना ज़रूरी है।"]], ["नाप कैसे लें?", ["सामान को सीधी ज़मीन पर रखें और लंबाई, चौड़ाई और ऊँचाई सेंटीमीटर में नापें। बटन, हैंडल और बाहर निकले हुए हिस्से भी नाप में जोड़ें।", "फोम के लिए अलग से जगह न जोड़ें। सिर्फ़ सामान का असली नाप भेजें।"]], ["ऑर्डर के लिए क्या भेजें?", ["सामान का नाम या मॉडल नंबर, नाप, वज़न, दो-तीन फ़ोटो, कितने केस चाहिए और आपका शहर। यह सब WhatsApp पर +91 80879 09448 पर भेज सकते हैं।"]]], "faq": [["क्या मेरे नाप का केस बन सकता है?", "हाँ। केस आपके सामान के नाप के हिसाब से प्लान किया जाता है। बनाने से पहले साइज़ और कीमत आपके साथ पक्की की जाती है।"], ["रमन फ्लाइट केस कहाँ है?", "फूलपाड़ा रोड, विरार ईस्ट, पालघर, महाराष्ट्र 401305। आने से पहले फ़ोन कर लें।"]]}
];
const dates = { 'flight-case-vs-road-case': '2026-12-24', 'flight-case-kya-hota-hai': '2026-12-24' };
for (const p of guides) {
  const path = '/' + p.slug;
  await writeFile(new URL(p.slug + '.html', pub), `<!doctype html>
<html lang="${p.lang || 'en-IN'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#151617">
${social(p.title, p.desc, path, 'road-case.jpg').replace('content="website"', 'content="article"')}
<link rel="icon" href="/assets/favicon-96.png" sizes="96x96" type="image/png">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/styles.css">
<script src="/script.js" defer></script>
${ld({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Article', inLanguage: p.lang || 'en-IN', headline: p.title, description: p.desc, image: SITE + '/assets/road-case.jpg', datePublished: p.slug in dates ? dates[p.slug] : '2026-12-23', mainEntityOfPage: SITE + path, author: { '@type': 'Organization', name: 'Raman Flight Case', url: SITE + '/' }, publisher: { '@id': SITE + '/#business' } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: SITE + path }] }
] })}
</head>
<body id="top">
${header}<main id="main" class="light guide">
  <article class="wrap guide-body">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.name)}</span></nav>
    <h1>${esc(p.h1)}</h1>
    <p class="guide-intro">${esc(p.intro)}</p>
    ${p.parts.map(([t, x]) => `<h2>${esc(t)}</h2>\n    ${x.map((y) => `<p>${esc(y)}</p>`).join('\n    ')}`).join('\n    ')}
    <h2>${p.lang ? 'सवाल और जवाब' : 'Questions'}</h2>
    ${p.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n    ')}
    <p class="guide-next"><a class="button button-dark" href="/design-your-case">Design your case in 3D <span aria-hidden="true">↗</span></a> <a class="text-link" href="/contact#quote">Request a quote</a></p>
    <p class="guide-more">Read next: ${guides.filter((o) => o !== p).map((o) => `<a href="/${o.slug}"${o.lang ? ` lang="${o.lang}"` : ''}>${esc(o.name)}</a>`).join(', ')}, <a href="/custom-flight-cases">Custom flight cases</a>, <a href="/">Flight case company in Mumbai and Virar</a></p>
  </article>
</main>
${footer}</html>
`);
}
const radios = (name, items) => items.map(([v, l], i) => `<label class="pick${name === 'color' ? ' swatch swatch-' + l.toLowerCase() : ''}"><input type="radio" name="${name}" value="${v}" data-label="${l}"${i ? '' : ' checked'}><span>${l}</span></label>`).join('');
const dt = 'Design Your Flight Case in 3D | Raman Flight Case', dd = 'Enter your equipment size, choose the colour, interior and wheels, see your flight case in 3D and send the design on WhatsApp for a price.';
await writeFile(new URL('design-your-case.html', pub), `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${dt}</title>
<meta name="description" content="${dd}">
<meta name="theme-color" content="#151617">
${social(dt, dd, '/design-your-case', 'road-case.jpg')}
<link rel="icon" href="/assets/favicon-96.png" sizes="96x96" type="image/png">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/styles.css">
<script src="/script.js" defer></script>
<script src="/designer.js" type="module"></script>
</head>
<body id="top">
${header}<main id="main" class="designer-page">
  <div class="wrap">
    <div class="designer-head"><h1>Design your flight case</h1><p>Enter your equipment size and see the case change. Then send it to us on WhatsApp for a price.</p></div>
    <div class="designer-grid">
      <div class="designer-view">
        <div class="designer-stage" data-stage><canvas role="img" aria-label="3D preview of your flight case. Swipe or drag sideways to turn it all the way round."></canvas><p class="turn-hint" hidden><span aria-hidden="true">↔</span> Swipe to turn 360°</p><p class="stage-fallback">The 3D preview is not available on this device. You can still fill in the details and send them.</p></div>
        <div class="stage-controls"><button type="button" id="turn-left" aria-label="Turn left">←</button><button type="button" id="auto-turn" aria-pressed="false">Turn 360°</button><button type="button" id="toggle-lid">Open case</button><button type="button" id="turn-right" aria-label="Turn right">→</button></div>
        <p class="stage-note">This is an illustration. Final size, colour and hardware are confirmed with you before the build.</p>
      </div>
      <form id="designer" class="designer-form">
        <label>What will it carry?<input name="equipment" maxlength="80" placeholder="Example: Pioneer DJ controller"></label>
        <fieldset><legend>Equipment size in cm</legend>
          <div class="size-row"><label>Length<input name="len" type="number" inputmode="numeric" min="10" max="250" value="62"></label><label>Width<input name="width" type="number" inputmode="numeric" min="10" max="150" value="37"></label><label>Height<input name="height" type="number" inputmode="numeric" min="5" max="150" value="32"></label></div>
          <div class="presets"><span>Example shapes:</span><button type="button" data-size="75,40,12">Controller</button><button type="button" data-size="125,40,15">Keyboard</button><button type="button" data-size="125,20,75">TV</button><button type="button" data-size="50,45,45">Amplifier</button></div>
        </fieldset>
        <fieldset><legend>Colour idea</legend><div class="picks">${radios('color', [['#26282b', 'Black'], ['#1f4f96', 'Blue'], ['#a3262a', 'Red'], ['#8a9095', 'Grey']])}</div></fieldset>
        <fieldset><legend>Interior</legend><div class="picks">${radios('interior', [['dividers', 'Dividers'], ['fitted', 'Fitted foam'], ['open', 'Open space']])}</div></fieldset>
        <fieldset><legend>Wheels</legend><div class="picks">${radios('wheels', [['yes', 'With wheels'], ['no', 'No wheels']])}</div></fieldset>
        <div class="size-row"><label>Weight (kg)<input name="weight" type="number" inputmode="decimal" min="0" max="500" placeholder="Optional"></label><label>Quantity<input name="quantity" type="number" inputmode="numeric" min="1" max="500" value="1"></label><label>City<input name="city" maxlength="60" placeholder="Optional"></label></div>
        <p id="design-summary" class="design-summary" aria-live="polite"></p>
        <a id="send-design" class="button" href="https://wa.me/918087909448" target="_blank" rel="noopener">Send design on WhatsApp <span aria-hidden="true">↗</span></a>
        <a class="form-alt" href="/contact#quote">Use the quote form instead</a>
      </form>
    </div>
  </div>
</main>
${footer}</html>
`);
await writeFile(new URL('sitemap.xml', pub), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/design-your-case', ...pages.map((p) => '/' + p.slug), ...guides.map((p) => '/' + p.slug), '/contact'].map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(new URL('robots.txt', pub), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
export { ld };
console.log(pages.length + ' product pages written');
