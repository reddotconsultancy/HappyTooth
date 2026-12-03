// Area pages — /dentist-in/[locality]
//
// These target "dentist in <place>" searches from the towns around the two
// clinics. HappyTooth has exactly two physical locations, so an area page never
// claims a branch it does not have: it names the nearer clinic, says how far it
// actually is, and is written for someone deciding whether the drive is worth
// it. Distances are road distances, rounded.
//
// Each entry carries its own copy. Pages that only swap a place name into the
// same sentences are doorway pages, and Google treats them as such.

export interface AreaFaq {
 q: string;
 a: string;
}

export interface Area {
 slug: string;
 /** Place name as people write it in search. */
 name: string;
 /** Alternative spellings worth having in the body copy once. */
 alsoSpelled?: string;
 metaTitle: string;
 metaDesc: string;
 heading: string;
 /** Which clinic serves this area. */
 clinic: "murukkumpuzha" | "kallambalam";
 /** Road distance and drive time to the serving clinic. */
 km: number;
 mins: number;
 /** Opening paragraphs, specific to this place. */
 intro: string[];
 /** The drive, written from this place. */
 gettingHere: string[];
 /** What people from this area most often come for. */
 commonReasons: string[];
 faqs: AreaFaq[];
 /** Other area slugs to link to. */
 nearby: string[];
}

export const CLINICS = {
 murukkumpuzha: {
  slug: "murukkumpuzha",
  name: "Happy Tooth Smile Studio - Murukkumpuzha",
  short: "Murukkumpuzha",
  schemaId: "https://happytoothdental.in/#clinic-murukkumpuzha",
  address: "Ground Floor, Mangalasseri Tower, Thoppumukku, Murukkumpuzha, Thiruvananthapuram 695302",
  phone: "+91 73561 00602",
  telLink: "tel:+917356100602",
  waLink: "https://wa.me/917356100602",
  mapUrl: "https://maps.app.goo.gl/cQFJMx9Nu4Sbyz6B6",
  hours: "Open all 7 days, 9:30 AM to 6:30 PM",
  page: "/clinics/murukkumpuzha",
 },
 kallambalam: {
  slug: "kallambalam",
  name: "Happy Tooth Dental Care - Kallambalam",
  short: "Kallambalam",
  schemaId: "https://happytoothdental.in/#clinic-kallambalam",
  address: "Alinmoodu, Kallambalam to Varkala Road, Kallambalam, Thiruvananthapuram 695605",
  phone: "+91 87144 70808",
  telLink: "tel:+918714470808",
  waLink: "https://wa.me/918714470808",
  mapUrl: "https://maps.app.goo.gl/ve3hNRyxmV5PFGxR7",
  hours: "Monday to Saturday, 9:30 AM to 6:30 PM",
  page: "/clinics/kallambalam",
 },
} as const;

export const areas: Area[] = [
 {
  slug: "mangalapuram",
  name: "Mangalapuram",
  clinic: "murukkumpuzha",
  km: 2,
  mins: 5,
  metaTitle: "Dentist in Mangalapuram | Specialist Dental Clinic 5 Minutes Away",
  metaDesc:
   "Looking for a dentist near Mangalapuram? HappyTooth Smile Studio at Thoppumukku is about 2 km from Mangalapuram junction, open all 7 days, with an MDS Endodontist on site. Free parking.",
  heading: "Dentist in Mangalapuram",
  intro: [
   "Mangalapuram does not lack dental clinics. What it lacks, like most of the belt north of the city, is somewhere you can be sure a specialist is doing the specialist work. That is the reason most of our Mangalapuram patients give for making the short drive to Thoppumukku instead of walking into the nearest signboard.",
   "HappyTooth Smile Studio is a specialist-led practice. Your first visit is a consultation and a diagnosis, and the treatment that follows is carried out by the dentist trained for it. Root canals go to an MDS Endodontist, braces to an orthodontist, children to a paediatric dentist. A general dentist attempting all three is the normal arrangement in this area, and it is the thing we deliberately do not do.",
  ],
  gettingHere: [
   "From Mangalapuram junction on NH 66, take the Pothencode to Murukkumpuzha road west; the studio is about 2 km on, roughly five minutes. It is on the ground floor of Mangalasseri Tower, right at Thoppumukku junction, so you are not hunting through side lanes.",
   "There is private parking on site with room for six or more cars. Being on the ground floor also means no stairs, which matters more than people expect when they arrive with a swollen face.",
  ],
  commonReasons: [
   "Root canal treatment, including molars that another clinic has started and left unfinished",
   "Dental implants for a missing back tooth, where the alternative offered elsewhere was a bridge that grinds down healthy teeth",
   "Braces and aligner consultations for school and college age patients",
   "Sunday and holiday appointments, because Mangalapuram patients who work in the city cannot easily take a weekday off",
  ],
  faqs: [
   {
    q: "Is there a HappyTooth clinic in Mangalapuram itself?",
    a: "No. We have two clinics, at Murukkumpuzha and Kallambalam. The Murukkumpuzha studio is the one that serves Mangalapuram, about 2 km away, five minutes by road. We would rather tell you that plainly than list an address we do not have.",
   },
   {
    q: "Do I need an appointment, or can I walk in?",
    a: "Walk-ins are seen, but an appointment means you are not waiting. Call or WhatsApp +91 73561 00602 and we will give you a slot, usually the same day or the next.",
   },
   {
    q: "Can a root canal be finished in one visit?",
    a: "Most straightforward cases are completed in a single sitting. Molars with extra canals, curved roots or calcified canals may need a second visit. We tell you which yours is after the X-ray, before treatment starts, not halfway through.",
   },
  ],
  nearby: ["kaniyapuram", "kazhakkoottam", "pothencode", "attingal"],
 },
 {
  slug: "kaniyapuram",
  name: "Kaniyapuram",
  clinic: "murukkumpuzha",
  km: 5,
  mins: 11,
  metaTitle: "Dentist in Kaniyapuram | Root Canal & Implant Clinic Nearby",
  metaDesc:
   "Specialist dental care about 5 km from Kaniyapuram at HappyTooth Smile Studio, Thoppumukku. MDS Endodontist on site, open all 7 days, on-site parking. Call +91 73561 00602.",
  heading: "Dentist in Kaniyapuram",
  intro: [
   "Kaniyapuram is closer to our Smile Studio than most people realise. The drive is about 5 km and around ten minutes, which is usually less time than the wait at a busier clinic in town.",
   "The practice was built around one idea that is easy to say and harder to run: every case is handled by the right specialist, not by whoever is free. It is why patients with a failed root canal, a tooth another clinic recommended extracting, or a child who will not sit in a chair tend to end up here.",
  ],
  gettingHere: [
   "From Kaniyapuram take the Chirayinkeezhu road north; the studio is at Thoppumukku junction in Murukkumpuzha, on the ground floor of Mangalasseri Tower. Allow about ten to twelve minutes, a little more in morning traffic.",
   "Private parking on site, step-free entrance, and the building is right at the junction, so first-time visitors rarely call for directions.",
  ],
  commonReasons: [
   "Painful teeth that need a specialist opinion rather than a straight extraction",
   "Single-sitting root canal treatment by an MDS Endodontist",
   "Scaling, fillings and routine family check-ups for households in the area",
   "Emergency appointments at weekends, when most clinics along this stretch are shut",
  ],
  faqs: [
   {
    q: "How far is the clinic from Kaniyapuram?",
    a: "About 5 km by the Chirayinkeezhu road, which is roughly ten to twelve minutes of driving. The address is Mangalasseri Tower, Thoppumukku, Murukkumpuzha.",
   },
   {
    q: "Do you open on Sundays?",
    a: "Yes. The Murukkumpuzha studio is open all seven days including Sundays and public holidays, 9:30 AM to 6:30 PM. An infected tooth that flares up on a weekend does not have to wait for Monday.",
   },
   {
    q: "Will I be told the cost before treatment starts?",
    a: "Yes. You get the diagnosis, the options and the cost of each before anything begins. Where a root canal needs a crown afterwards, that crown is planned and priced as part of the same treatment, not introduced later as a surprise.",
   },
  ],
  nearby: ["kazhakkoottam", "mangalapuram", "menamkulam", "pothencode"],
 },
 {
  slug: "kazhakkoottam",
  name: "Kazhakkoottam",
  alsoSpelled: "Kazhakoottam",
  clinic: "murukkumpuzha",
  km: 7,
  mins: 18,
  metaTitle: "Dentist in Kazhakkoottam | Specialist Clinic for Technopark Staff",
  metaDesc:
   "Dental clinic about 7 km from Kazhakkoottam and Technopark. Specialist-led treatment at HappyTooth Smile Studio, open all 7 days so you can book around work. Free parking.",
  heading: "Dentist in Kazhakkoottam",
  intro: [
   "Kazhakkoottam, spelled Kazhakoottam about as often, is where most of our working-age patients come from. Technopark is there, and the pattern is familiar: a tooth has been aching for weeks, every appointment slot is during office hours, and the problem gets postponed until it becomes an emergency.",
   "Two things make the Smile Studio workable for that. It is open all seven days, so a Sunday morning appointment is a normal booking rather than a favour. And treatment is planned to a stated number of visits, which matters when each visit costs you half a day.",
  ],
  gettingHere: [
   "From Kazhakkoottam junction it is about 7 km: north on NH 66 to Kaniyapuram, then the Chirayinkeezhu road to Murukkumpuzha. Allow around fifteen to twenty minutes in normal traffic. The studio is at Thoppumukku junction, ground floor of Mangalasseri Tower.",
   "Parking is on site and free, which is the part Technopark staff usually mention. No stairs, and the entrance is a few steps from where you park.",
  ],
  commonReasons: [
   "Smile design, veneers and whitening before weddings and client-facing roles",
   "Root canal treatment completed in as few visits as the case genuinely allows",
   "Dental implants to replace a tooth lost years ago",
   "Aligners rather than fixed braces, for adults who do not want visible metal at work",
  ],
  faqs: [
   {
    q: "Is there a dental clinic closer to Technopark?",
    a: "There are several, and if you need a routine filling the nearest one may suit you fine. The reason people drive the 7 km to us is specialist work: root canals by an MDS Endodontist, implants, orthodontics and smile design handled by the dentist trained in that field.",
   },
   {
    q: "Can I get an appointment outside working hours?",
    a: "The studio runs 9:30 AM to 6:30 PM, seven days a week. For most Technopark patients the answer is a Saturday or Sunday slot, or an early morning appointment before work.",
   },
   {
    q: "How many visits does a smile design take?",
    a: "It depends on whether you are having whitening, veneers, or a full set of crowns, and we will not quote a number before seeing your teeth. What we will do at the consultation is give you the plan, the number of appointments and the total cost in writing.",
   },
  ],
  nearby: ["kaniyapuram", "menamkulam", "mangalapuram", "pothencode"],
 },
 {
  slug: "menamkulam",
  name: "Menamkulam",
  clinic: "murukkumpuzha",
  km: 9,
  mins: 23,
  metaTitle: "Dentist in Menamkulam | Family & Specialist Dental Clinic",
  metaDesc:
   "HappyTooth Smile Studio is about 9 km from Menamkulam. Specialist-led dentistry, open all 7 days, on-site parking and step-free access. Call +91 73561 00602.",
  heading: "Dentist in Menamkulam",
  intro: [
   "Menamkulam sits in the stretch between Kazhakkoottam and the coast, close enough to the city that most people assume their dental options lie south. Going north instead puts the Smile Studio about twenty minutes away, usually with far less traffic to fight.",
   "What you get for that drive is a practice where the person treating you is the person trained for your case. Our clinical director is an MDS in Endodontics, and the rest of the team is organised the same way, by specialisation rather than by whoever has a free chair.",
  ],
  gettingHere: [
   "Head north through Kaniyapuram and take the Chirayinkeezhu road; the studio is at Thoppumukku junction in Murukkumpuzha, about 9 km in all. It is on the ground floor of Mangalasseri Tower, right at the junction.",
   "There is parking on site, so you are not leaving the car on the roadside. The entrance is step-free.",
  ],
  commonReasons: [
   "Second opinions before agreeing to an extraction",
   "Root canal retreatment where an earlier attempt has failed",
   "Children's dental care with a paediatric dentist rather than a general dentist",
   "Dentures and full-mouth rehabilitation for older family members",
  ],
  faqs: [
   {
    q: "Why go north instead of into the city?",
    a: "Traffic, parking and waiting time, mostly. The drive north is about twenty minutes with parking at the door, which for many patients is quicker door to chair than a clinic in town.",
   },
   {
    q: "Do you treat children?",
    a: "Yes, with a paediatric dentist rather than a general dentist seeing children between adult appointments. First visits, fluoride, fillings in milk teeth and habit problems such as thumb sucking are all handled there.",
   },
   {
    q: "Is the clinic accessible for elderly patients?",
    a: "The studio is on the ground floor with no stairs from the parking area to the chair, which is the main reason families bring older relatives there rather than to a first-floor clinic.",
   },
  ],
  nearby: ["kazhakkoottam", "kaniyapuram", "mangalapuram", "pothencode"],
 },
 {
  slug: "pothencode",
  name: "Pothencode",
  clinic: "murukkumpuzha",
  km: 9,
  mins: 14,
  metaTitle: "Dentist in Pothencode | Root Canal, Implants & Family Dentistry",
  metaDesc:
   "Specialist dental clinic about 9 km from Pothencode. HappyTooth Smile Studio, Thoppumukku: MDS Endodontist on site, open all 7 days, free parking. Call +91 73561 00602.",
  heading: "Dentist in Pothencode",
  intro: [
   "Pothencode is inland from the highway, which means patients here are used to driving for anything specialised. The Smile Studio is about 9 km away, and the reason to make that particular drive is that the specialist work is done in house rather than referred on to someone in the city.",
   "That is the practical difference. A clinic that refers your root canal elsewhere costs you a second set of appointments, a second opinion on the crown, and nobody holding the whole case. Here the diagnosis, the root canal and the crown that protects it afterwards are one plan with one price.",
  ],
  gettingHere: [
   "Take the Pothencode to Murukkumpuzha road west, across NH 66 at Mangalapuram; the studio is at Thoppumukku junction in Murukkumpuzha, roughly fifteen minutes in normal conditions.",
   "Parking is on site with room for six or more cars, and the clinic is on the ground floor, right on the road you arrive by.",
  ],
  commonReasons: [
   "Root canal treatment and the crown afterwards, planned as one course",
   "Routine family check-ups, scaling and fillings",
   "Implants and bridges for missing teeth",
   "Wisdom tooth assessment and extraction when it is genuinely needed",
  ],
  faqs: [
   {
    q: "How long is the drive from Pothencode?",
    a: "About 9 km, which is roughly fifteen minutes outside peak hours. The clinic is at Thoppumukku junction in Murukkumpuzha, on the same Pothencode to Murukkumpuzha road.",
   },
   {
    q: "Do you always try to save a tooth?",
    a: "That is the stated position of the practice. Almost every tooth someone arrives wanting extracted, we want to assess for saving first. Extraction is recommended when there is genuinely no other option, and we will show you why on the X-ray.",
   },
   {
    q: "What are the opening hours?",
    a: "The Murukkumpuzha studio is open all seven days, 9:30 AM to 6:30 PM, including Sundays and public holidays.",
   },
  ],
  nearby: ["mangalapuram", "kaniyapuram", "attingal", "kazhakkoottam"],
 },
 {
  slug: "attingal",
  name: "Attingal",
  clinic: "kallambalam",
  km: 9,
  mins: 15,
  metaTitle: "Dentist in Attingal | Specialist Root Canal Centre Nearby",
  metaDesc:
   "Dental clinic about 9 km from Attingal at Alinmoodu, Kallambalam, plus a second studio 15 km south at Murukkumpuzha. Specialist root canal treatment. Call +91 87144 70808.",
  heading: "Dentist in Attingal",
  intro: [
   "Attingal sits between our two clinics. Kallambalam is the closer, about 9 km north; Murukkumpuzha is about 15 km south, and which one suits you depends more on your day than on the distance.",
   "The Kallambalam centre is the original practice and the one built around root canal treatment, which is where its reputation in this district came from. The Murukkumpuzha studio is the larger, newer facility and the one open on Sundays. Call either number and we will tell you honestly which is better for your case.",
  ],
  gettingHere: [
   "For Kallambalam, head north on NH 66 and turn towards Varkala at Kallambalam junction; the centre is at Alinmoodu on that road, about fifteen minutes from Attingal.",
   "For Murukkumpuzha, head south on NH 66 to Mangalapuram and turn west to Thoppumukku junction, about 15 km and half an hour in all. That studio has on-site parking and is open seven days a week.",
  ],
  commonReasons: [
   "Root canal treatment at the centre that specialises in it",
   "Cases another clinic has declined or recommended for extraction",
   "Crowns, bridges and dentures",
   "Family check-ups where the whole household is seen in one trip",
  ],
  faqs: [
   {
    q: "Which clinic should I go to from Attingal?",
    a: "Kallambalam is closer, about 9 km, and is the root canal centre. Murukkumpuzha is about 15 km south, is the larger facility and opens on Sundays. For a weekday root canal, Kallambalam. For weekend appointments, implants or smile design, Murukkumpuzha.",
   },
   {
    q: "Are both clinics run by the same doctor?",
    a: "Both are led by Dr. Thushara Sudhakaran, BDS, MDS in Endodontics, who is the clinical director of the practice. The team of specialists works across the two locations.",
   },
   {
    q: "Is Kallambalam open on Sundays?",
    a: "No. Kallambalam runs Monday to Saturday, 9:30 AM to 6:30 PM. If you need a Sunday appointment, the Murukkumpuzha studio is open all seven days.",
   },
  ],
  nearby: ["chirayinkeezhu", "kadakkavoor", "mangalapuram", "pothencode"],
 },
 {
  slug: "varkala",
  name: "Varkala",
  clinic: "kallambalam",
  km: 11,
  mins: 21,
  metaTitle: "Dentist in Varkala | Root Canal & Dental Clinic 20 Minutes Away",
  metaDesc:
   "HappyTooth Dental Care & Root Canal Centre is about 11 km from Varkala on the Kallambalam road. Specialist endodontics, crowns and family dentistry. Call +91 87144 70808.",
  heading: "Dentist in Varkala",
  intro: [
   "The Kallambalam centre sits on the Kallambalam to Varkala road, which makes it the straightforward choice for anyone in Varkala town or the cliff area: one road, about 11 km, no navigating through the city.",
   "It is the practice that built HappyTooth's name in this district, and it did so on root canal treatment specifically. Dr. Thushara Sudhakaran is an MDS in Endodontics, which is the specialisation covering root canals, pulp disease and saving teeth that have been badly infected.",
  ],
  gettingHere: [
   "Take the Varkala to Kallambalam road east; the centre is at Alinmoodu, before Kallambalam junction. Around twenty minutes from Varkala town.",
   "If you are visiting Varkala rather than living there, note that we also see international patients and can work to a compressed treatment schedule where the case allows it.",
  ],
  commonReasons: [
   "Root canal treatment, including teeth other clinics have given up on",
   "Emergency pain relief for visitors and residents",
   "Crowns and restorative work after an old filling has failed",
   "Scaling, whitening and routine check-ups",
  ],
  faqs: [
   {
    q: "How far is the clinic from Varkala?",
    a: "About 11 km along the Kallambalam road, roughly twenty minutes. The centre is at Alinmoodu.",
   },
   {
    q: "Can you treat me if I am only in Varkala for a short stay?",
    a: "Often yes. We see international and visiting patients regularly, and where the case allows we compress treatment into fewer appointments. Send an X-ray or a photograph on WhatsApp first and we will tell you what is realistic in your window.",
   },
   {
    q: "What are the opening hours?",
    a: "Kallambalam is open Monday to Saturday, 9:30 AM to 6:30 PM. The Murukkumpuzha studio, further south, is open all seven days.",
   },
  ],
  nearby: ["kadakkavoor", "chirayinkeezhu", "navaikulam", "attingal"],
 },
 {
  slug: "kadakkavoor",
  name: "Kadakkavoor",
  clinic: "kallambalam",
  km: 12,
  mins: 20,
  metaTitle: "Dentist in Kadakkavoor | Specialist Dental & Root Canal Centre",
  metaDesc:
   "Dental clinic about 12 km from Kadakkavoor at Alinmoodu, Kallambalam. Root canal treatment by an MDS Endodontist, crowns, dentures and family dentistry.",
  heading: "Dentist in Kadakkavoor",
  intro: [
   "Kadakkavoor is on the coastal belt north of Chirayinkeezhu, and the nearest HappyTooth clinic is the Kallambalam root canal centre, about 12 km inland.",
   "Most patients who make that drive are doing it for one of two reasons: a tooth that has been hurting long enough that the local option has run out of ideas, or a root canal that was done elsewhere and has flared up again. Both are endodontic cases, and endodontics is what this centre was set up to do.",
  ],
  gettingHere: [
   "Head inland and east towards Kallambalam; the centre is at Alinmoodu on the Kallambalam to Varkala road, roughly twenty minutes from Kadakkavoor.",
   "If you are travelling with an elderly patient or someone in acute pain, call ahead on +91 87144 70808 and we will have a slot ready rather than have you wait.",
  ],
  commonReasons: [
   "Root canal retreatment after a previous attempt has failed",
   "Severe toothache and dental abscesses",
   "Crowns, bridges and dentures",
   "Routine scaling and check-ups for the family",
  ],
  faqs: [
   {
    q: "Is a failed root canal always a lost tooth?",
    a: "No. Retreatment is a recognised procedure and it is a significant part of what this centre does. The original filling material is removed, the canals are re-cleaned and shaped, and the tooth is sealed again. Whether it is worth doing in your case depends on how much sound tooth is left, which an X-ray will show.",
   },
   {
    q: "How far is the clinic?",
    a: "About 12 km, roughly twenty minutes, at Alinmoodu on the Kallambalam to Varkala road.",
   },
   {
    q: "Do you offer treatment in instalments?",
    a: "Costs are given in full before treatment starts, and for longer courses such as implants or full-mouth work the payments follow the stages of treatment. Ask at the consultation and we will set it out for your case.",
   },
  ],
  nearby: ["chirayinkeezhu", "varkala", "attingal", "navaikulam"],
 },
 {
  slug: "chirayinkeezhu",
  name: "Chirayinkeezhu",
  clinic: "kallambalam",
  km: 16,
  mins: 28,
  metaTitle: "Dentist in Chirayinkeezhu | Root Canal & General Dentistry",
  metaDesc:
   "HappyTooth Dental Care & Root Canal Centre is about 16 km from Chirayinkeezhu at Alinmoodu, Kallambalam. Specialist endodontics and family dental care.",
  heading: "Dentist in Chirayinkeezhu",
  intro: [
   "From Chirayinkeezhu our Kallambalam root canal centre is about 16 km north east, around half an hour on the road.",
   "It is a small centre rather than a large one, and it is organised around a single strength: saving teeth. The clinical director is an MDS in Endodontics with more than a thousand root canals behind her, and the practice built its name in this district on cases other clinics had written off.",
  ],
  gettingHere: [
   "Head north east towards Kallambalam; the centre is at Alinmoodu on the Kallambalam to Varkala road. Roughly half an hour.",
   "Our larger Murukkumpuzha studio is actually closer, about 10 km south by the Kaniyapuram road and around twenty minutes, and is open all seven days, so for a weekend appointment that is the one to call.",
  ],
  commonReasons: [
   "Root canal treatment and retreatment",
   "Teeth recommended for extraction elsewhere, assessed for saving first",
   "Fillings, scaling and routine check-ups",
   "Crowns after root canal treatment",
  ],
  faqs: [
   {
    q: "Which clinic is nearer, Kallambalam or Murukkumpuzha?",
    a: "Murukkumpuzha is the nearer one, about 10 km from Chirayinkeezhu, with Kallambalam about 16 km. Kallambalam is the root canal centre and runs Monday to Saturday. Murukkumpuzha is the larger studio and is open all seven days.",
   },
   {
    q: "Will treatment hurt?",
    a: "You are anaesthetised properly before anything begins, so there should be no pain during the procedure. Expect mild soreness for a day or two after a root canal. Most patients are back to normal the next day.",
   },
   {
    q: "Do I need a referral?",
    a: "No. You can book directly. Bring any previous X-rays or prescriptions if you have them, as it saves repeating work.",
   },
  ],
  nearby: ["kadakkavoor", "attingal", "varkala", "navaikulam"],
 },
 {
  slug: "navaikulam",
  name: "Navaikulam",
  clinic: "kallambalam",
  km: 3,
  mins: 6,
  metaTitle: "Dentist in Navaikulam | Specialist Root Canal Centre 5 Minutes Away",
  metaDesc:
   "Dental clinic about 3 km from Navaikulam at Alinmoodu, Kallambalam. Root canal treatment by an MDS Endodontist, crowns, extractions and family dentistry.",
  heading: "Dentist in Navaikulam",
  intro: [
   "Navaikulam is on NH 66 just north of Kallambalam, which makes our root canal centre the closest specialist option you have: about 3 km, roughly five to six minutes.",
   "The centre has been running since 2021 and is the practice this district knows us by. It is led by Dr. Thushara Sudhakaran, BDS, MDS in Endodontics, and the work it is known for is saving teeth that were on their way to being pulled.",
  ],
  gettingHere: [
   "Head south on NH 66 to Kallambalam junction, then turn towards Varkala; the centre is at Alinmoodu on that road. About five to six minutes in total.",
   "Call +91 87144 70808 before you set out if you are in pain, and we will keep a slot rather than have you wait with a toothache.",
  ],
  commonReasons: [
   "Severe toothache, abscesses and emergency pain relief",
   "Root canal treatment in a single sitting where the case allows",
   "Extractions when a tooth genuinely cannot be saved",
   "Crowns, fillings and routine family dentistry",
  ],
  faqs: [
   {
    q: "How soon can I be seen if I am in pain?",
    a: "Usually the same day. Call +91 87144 70808 and say it is urgent. Kallambalam runs Monday to Saturday; on a Sunday, call the Murukkumpuzha studio on +91 73561 00602 instead.",
   },
   {
    q: "How much does a root canal cost?",
    a: "It depends on the tooth. A single-rooted front tooth and a molar with four canals are different pieces of work. You get the exact cost after the X-ray and before treatment starts, including the crown if one is needed.",
   },
   {
    q: "Can the tooth be saved, or will it be pulled?",
    a: "The position of the practice is that almost every tooth someone wants extracted is worth assessing for saving first. Whether yours can be depends on how much sound structure remains, which the X-ray will show you as clearly as it shows us.",
   },
  ],
  nearby: ["attingal", "kadakkavoor", "chirayinkeezhu", "varkala"],
 },
];

export function getArea(slug: string) {
 return areas.find((a) => a.slug === slug);
}

export function getAllAreaSlugs() {
 return areas.map((a) => a.slug);
}

export function getAreasForClinic(clinic: Area["clinic"]) {
 return areas.filter((a) => a.clinic === clinic);
}
