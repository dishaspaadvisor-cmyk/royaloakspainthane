import { SpaService } from './servicesTypes';
import { SITE_CONFIG } from './siteConfig';

export const SERVICES_PART_1: SpaService[] = [
  {
    id: 'srv-01',
    catalogNumber: 1,
    name: 'Serenity Back Relaxation',
    slug: 'serenity-back-relaxation',
    category: 'Relaxation & Aromatherapy',
    searchIntent: 'Relaxing Back Massage',
    primaryKeyword: 'Back Massage in Thane',
    secondaryKeywords: ['Shoulder and back massage Thane West', 'Post-work back relaxation massage'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Focused upper-body format (confirm exact duration with front desk upon booking)',
    image: SITE_CONFIG.images.therapistShoulder,
    imageAlt: 'Spa therapist performing Serenity Back Relaxation upper-shoulder massage at Royal Oak Spa Thane West',
    shortDescription:
      'Targeted upper-back, shoulder, and lower-lumbar bodywork designed to unwind everyday desk posture fatigue without a full-body session.',
    whatIsIt:
      'Serenity Back Relaxation is a concentrated regional massage focussing exclusively on the posterior torso—spanning the trapezius ridge, shoulder blades, paraspinal muscles, and lower back. Unlike a full-body ritual, every minute is dedicated to the zones that accumulate tension from long commutes along Ghodbunder Road and extended laptop work.',
    historyAndOrigin:
      'Regional back bodywork draws on classic European effleurage and petrissage methods developed in the nineteenth century, combined with gentle palm compression techniques used across modern urban day spas.',
    technique:
      'Your therapist begins with warm palms to spread light botanical carrier oil across the back, followed by slow gliding strokes along the spine, thumb kneading around the shoulder blades, and rhythmic forearm compression across tight lumbar bands.',
    howSessionWorks:
      'After a brief consultation on pressure preference and sensitive spots, you lie comfortably face-down on a padded table with a contoured face cradle. Warm towels prepare the muscles before focused work moves systematically from the neck base down to the hips.',
    whatToExpect:
      'Expect steady, unhurried pressure rather than abrupt popping or cracking. The therapist checks in during the opening minutes to calibrate intensity between soothing light touch and moderate muscular release.',
    suitableFor: [
      'Office and IT professionals experiencing upper-shoulder tightness',
      'Frequent drivers navigating Thane–Mumbai traffic',
      'First-time spa guests seeking a concise introduction to bodywork',
    ],
    potentialBenefits: [
      'Helps ease everyday stiffness around the neck, shoulders, and lower back',
      'Supports calmer breathing and mental decompression after work',
      'Prepares tired postural muscles for more restful evening sleep',
    ],
    doesNotTreat:
      'This relaxation therapy does not diagnose, treat, or cure slipped discs, sciatica, spinal fractures, chronic orthopaedic conditions, or neurological disorders.',
    consultDoctorIf: [
      'You have recent spinal surgery, acute herniated discs, or radiating numbness',
      'You experience unexplained fever, skin infections, or severe sudden back pain',
      'You are managing uncontrolled cardiovascular issues or are in early pregnancy',
    ],
    preparation: [
      'Avoid a heavy meal immediately prior to lying face-down',
      'Arrive 10 minutes early to share pressure preferences with reception',
      'Remove watches, chains, and rings before entering the suite',
    ],
    duringSession: [
      'Only the back is uncovered while the lower body remains neatly draped',
      'Room temperature and lighting are kept low and comfortable',
      'Speak up immediately if pressure feels too firm or too light',
    ],
    aftercare: [
      'Drink a glass of plain water or warm herbal infusion post-session',
      'Avoid strenuous heavy lifting for the remainder of the evening',
      'Take a warm shower after allowing oils to absorb briefly if desired',
    ],
    hygieneAndPrivacy:
      'Single-use face cradle covers, freshly laundered cotton sheets, and sanitized treatment surfaces are prepared for every guest in private enclosed rooms.',
    features: ['Focused Upper & Lower Back Work', 'Adjustable Pressure Levels', 'Private Enclosed Suite', 'Warm Towel Finish'],
    faqs: [
      {
        question: 'Is Serenity Back Relaxation suitable for men with desk stiffness?',
        answer:
          'Yes. It is one of the most practical choices for men and working professionals in Thane dealing with shoulder and mid-back tightness.',
      },
      {
        question: 'Can I request firmer pressure on my shoulders?',
        answer:
          'Yes, let your therapist know during the opening check-in so they can lean more firmly into knots around the shoulder blades.',
      },
      {
        question: 'Does this involve spinal cracking or chiropractic adjustments?',
        answer:
          'No. Royal Oak Spa therapists perform smooth soft-tissue massage only and never perform medical or chiropractic spinal manipulation.',
      },
      {
        question: 'How do I confirm today’s slot availability?',
        answer:
          'Call +91 73043 12365 or message us on WhatsApp so reception can confirm room availability and session duration.',
      },
    ],
    relatedServiceSlugs: ['deep-tissue-massage-thane', 'swedish-massage-thane', 'head-scalp-massage-thane'],
    relatedLocationSlugs: ['thane-west', 'manpada-thane', 'ghodbunder-road-thane'],
    seoTitle: 'Serenity Back Relaxation Massage in Thane | Royal Oak Spa',
    metaDescription:
      'Unwind shoulder and lower-back stiffness with Serenity Back Relaxation at Royal Oak Spa Thane West. Book your private session near R Mall, Manpada.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-02',
    catalogNumber: 2,
    name: 'Balinese Harmony Ritual',
    slug: 'balinese-massage-thane',
    category: 'Asian & Traditional Bodywork',
    searchIntent: 'Traditional Balinese Massage',
    primaryKeyword: 'Balinese Massage in Thane',
    secondaryKeywords: ['Traditional Balinese Massage Thane West', 'Balinese full body spa Manpada'],
    availability: 'confirmed',
    availabilityLabel: 'Available Daily · Core Menu',
    durationNote: 'Standard & extended ritual durations confirmed at booking',
    image: SITE_CONFIG.images.thaiBalinese,
    imageAlt: 'Traditional Balinese massage treatment suite with warm woven accents and herbal bowls in Thane',
    shortDescription:
      'A flowing Indonesian full-body ritual uniting long skin-rolling strokes, gentle joint stretching, and rhythmic acupressure with warm aromatic oils.',
    whatIsIt:
      'Balinese Harmony Ritual is a multi-technique full-body oil massage rooted in the island wellness traditions of Bali. It seamlessly transitions between soothing long strokes, gentle palm percussion, skin rolling, and focused thumb pressure to refresh both tired muscles and restless mental energy.',
    historyAndOrigin:
      'Balinese massage evolved over centuries in Indonesia, absorbing influences from Indian, Chinese, and Southeast Asian holistic bodywork practices into a cohesive spa discipline prized across luxury resorts worldwide.',
    technique:
      'Using warmed botanical massage oil, the therapist alternates between sweeping full-limb strokes, rhythmic thumb-slide acupressure along muscular ridges, gentle passive stretches of the arms and calves, and soft percussion.',
    howSessionWorks:
      'The treatment covers back, shoulders, legs, feet, arms, and upper chest in an uninterrupted rhythmic sequence designed to warm tissue gradually before applying deeper palm pressure.',
    whatToExpect:
      'Compared to classic Swedish massage, Balinese work feels noticeably deeper and more varied in tempo, balancing firm thumb compression with soothing continuous glides.',
    suitableFor: [
      'Guests wanting both relaxation and moderate-to-firm muscular attention',
      'Professionals experiencing sluggishness after long flights or travel',
      'Couples or solo guests seeking an aromatic, resort-style spa experience in Thane',
    ],
    potentialBenefits: [
      'Promotes a balanced sense of deep physical calm and refreshed circulation',
      'Eases general muscle tightness across calves, shoulders, and lower back',
      'Nourishes dry skin with warm aromatic botanical oils',
    ],
    doesNotTreat:
      'Not intended as medical therapy for vascular disease, acute sports tears, arthritis flare-ups, or chronic pain disorders.',
    consultDoctorIf: [
      'You have fragile varicose veins, blood clots, or bleeding disorders',
      'You have allergies to botanical essential oils or nut-based carrier oils',
      'You are recovering from recent surgery or fractures',
    ],
    preparation: [
      'Mention any fragrance sensitivities before oil selection',
      'Shower beforehand or use the private suite shower prior to the ritual',
      'Switch mobile devices to silent to preserve quiet ambience',
    ],
    duringSession: [
      'Full draping protocol protects your privacy across every position change',
      'Aromatic oil is warmed before contact so strokes never feel cold',
      'Tell your therapist if thumb acupressure needs lighter or firmer depth',
    ],
    aftercare: [
      'Rest quietly for 10 minutes with warm herbal tea if offered',
      'Stay hydrated throughout the day',
      'Wait at least 30–60 minutes before washing with harsh soaps so skin stays conditioned',
    ],
    hygieneAndPrivacy:
      'Freshly laundered towels, sanitized shower rooms, and sealed oil dispensers are maintained for every Balinese session at our Pride Park suite.',
    features: ['Warm Aromatic Oil', 'Thumb Acupressure & Stretching', 'Full-Body Rhythm', 'Private Shower Suite'],
    faqs: [
      {
        question: 'How is Balinese massage different from Traditional Thai massage?',
        answer:
          'Balinese massage uses warm aromatic oils on skin with long flowing strokes and thumb pressure, whereas Traditional Thai massage is performed dry over loose attire with deeper assisted yoga-style stretching.',
      },
      {
        question: 'Is Balinese massage too intense for first-time guests?',
        answer:
          'No. The pressure naturally blends soothing glides with moderate acupressure, and your therapist adjusts depth to your comfort.',
      },
      {
        question: 'Do men regularly book Balinese massage in Thane?',
        answer:
          'Yes, Balinese Harmony Ritual is one of our most frequently requested full-body treatments for men seeking balanced tension relief and calm.',
      },
      {
        question: 'Can I pair Balinese massage with a Jacuzzi session?',
        answer:
          'Enquire with reception regarding private suite availability for combined hydrotherapy or scrub extensions.',
      },
    ],
    relatedServiceSlugs: ['traditional-thai-massage-thane', 'swedish-massage-thane', 'full-body-aromatic-oil-massage-thane'],
    relatedLocationSlugs: ['manpada-thane', 'thane-west', 'hiranandani-estate-thane'],
    seoTitle: 'Balinese Massage in Thane West | Balinese Harmony Ritual',
    metaDescription:
      'Experience authentic Balinese Massage in Thane West at Royal Oak Spa Manpada. Flowing strokes, acupressure, and warm aromatic oils in private suites.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-03',
    catalogNumber: 3,
    name: 'Deep Muscle Recovery Therapy',
    slug: 'deep-tissue-massage-thane',
    category: 'Asian & Traditional Bodywork',
    searchIntent: 'Deep Tissue Therapeutic Massage',
    primaryKeyword: 'Deep Tissue Massage in Thane',
    secondaryKeywords: ['Deep tissue massage for men Thane', 'Firm pressure massage Manpada'],
    availability: 'confirmed',
    availabilityLabel: 'Available Daily · Core Menu',
    durationNote: 'Confirm 60 or 90-minute recovery format at reception',
    image: SITE_CONFIG.images.aromatherapyStones,
    imageAlt: 'Warm botanical oils and basalt accents prepared for Deep Muscle Recovery Therapy in Thane',
    shortDescription:
      'Slow, deliberate, firm-pressure bodywork reaching deeper muscle layers to address stubborn knots from workouts, driving, and desk posture.',
    whatIsIt:
      'Deep Muscle Recovery Therapy applies sustained, slow-moving strokes and cross-fibre friction to reach dense connective tissue and deeper muscular bands beneath the surface. Rather than speed, it relies on patience and steady breathing.',
    historyAndOrigin:
      'Modern deep tissue methodology evolved during the mid-twentieth century as physiotherapists and structural bodyworkers refined slow myofascial release and trigger-point compression techniques.',
    technique:
      'Using minimal oil so hands maintain firm traction without slipping, the therapist warms superficial muscle first, then applies braced thumbs, knuckles, and forearms slowly across tight bands in the neck, upper back, glutes, and calves.',
    howSessionWorks:
      'Your session begins with an assessment of where you carry the heaviest muscular load. Warm-up glides give way to targeted slow holds on dense knots while you breathe steadily to help muscles yield.',
    whatToExpect:
      'Firm, deliberate sensations—sometimes described as "good ache"—without sharp or unbearable discomfort. Good communication ensures intensity remains constructive, never bruising.',
    suitableFor: [
      'Men and athletes recovering from regular gym training, running, or cycling',
      'Professionals carrying chronic stiffness from long commutes and heavy work schedules',
      'Guests who find light relaxation massages too gentle',
    ],
    potentialBenefits: [
      'Helps release tight muscular knots and postural rigidity',
      'Supports comfortable range of motion in stiff shoulders and hips',
      'Leaves heavy legs and backs feeling lighter after physical exertion',
    ],
    doesNotTreat:
      'Does not treat torn ligaments, acute muscle strains, bone fractures, deep vein thrombosis, or medical neuromuscular disease.',
    consultDoctorIf: [
      'You have an acute sports injury, swelling, or fresh bruising',
      'You take blood-thinning medication or have osteoporosis',
      'You experience sharp nerve pain shooting down an arm or leg',
    ],
    preparation: [
      'Hydrate well before arriving so muscle tissue responds smoothly',
      'Wait 48 hours after intense leg day or heavy soreness if muscles feel acutely inflamed',
      'Inform your therapist about old injuries or sensitive joints',
    ],
    duringSession: [
      'Breathe slowly and deeply as firm pressure is applied',
      'Never tense against the stroke; signal immediately if pressure crosses into sharp pain',
      'Expect slower pacing than Swedish or Aroma treatments',
    ],
    aftercare: [
      'Drink plenty of water over the next 24 hours',
      'Light gentle stretching or a warm bath helps settle mild post-session tenderness',
      'Avoid maximal-effort gym workouts later the same evening',
    ],
    hygieneAndPrivacy:
      'Conducted in quiet, private, climate-controlled suites with clean linens and strict adherence to respectful draping.',
    features: ['Slow Cross-Fibre Work', 'Forearm & Elbow Compression', 'Customizable Firm Depth', 'Post-Workout Focus'],
    faqs: [
      {
        question: 'Should Deep Tissue Massage hurt?',
        answer:
          'No. You may feel firm pressure on tight knots, but it should never cause sharp pain or force you to hold your breath. Always guide your therapist on comfort.',
      },
      {
        question: 'Is Deep Muscle Recovery Therapy good for men who lift weights?',
        answer:
          'Yes, it is especially suited to gym-goers and runners in Thane seeking targeted release across tight lats, quads, hamstrings, and shoulders.',
      },
      {
        question: 'Can I request medium-firm pressure instead of maximum pressure?',
        answer:
          'Yes. Every session is tailored to your tolerance, starting gradually as muscles warm up.',
      },
      {
        question: 'What is the difference between Deep Tissue and Swedish Massage?',
        answer:
          'Swedish uses lighter, brisker gliding strokes for overall relaxation, while Deep Tissue uses slower, firmer pressure aimed at dense muscle layers.',
      },
    ],
    relatedServiceSlugs: ['traditional-thai-massage-thane', 'balinese-massage-thane', 'serenity-back-relaxation'],
    relatedLocationSlugs: ['thane-west', 'ghodbunder-road-thane', 'kapurbawdi-thane'],
    seoTitle: 'Deep Tissue Massage in Thane | Deep Muscle Recovery Therapy',
    metaDescription:
      'Relieve stubborn muscle knots with Deep Tissue Massage in Thane West at Royal Oak Spa Manpada. Skilled firm-pressure recovery for professionals and athletes.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-04',
    catalogNumber: 4,
    name: 'Sole Harmony Reflexology',
    slug: 'foot-reflexology-thane',
    category: 'Asian & Traditional Bodywork',
    searchIntent: 'Foot Reflexology Therapy',
    primaryKeyword: 'Foot Reflexology in Thane',
    secondaryKeywords: ['Foot massage Thane West', 'Leg and foot relaxation Manpada'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Dedicated lower-leg & foot session (confirm duration upon booking)',
    image: SITE_CONFIG.images.thaiBalinese,
    imageAlt: 'Serene foot reflexology and lower-leg wellness space at Royal Oak Spa Thane',
    shortDescription:
      'Restorative thumb-and-knuckle acupressure across the soles, ankles, and calves to soothe tired feet after standing or walking all day.',
    whatIsIt:
      'Sole Harmony Reflexology focuses on the feet, ankles, and lower legs using rhythmic thumb walking, soothing warm lotion, and gentle ankle mobilization. Ideal as a standalone reset or paired alongside back work.',
    historyAndOrigin:
      'Foot reflex bodywork traces back thousands of years to ancient Chinese and Egyptian foot-pressure practices, refined in the twentieth century into systematic foot-zone stimulation across Asia and Europe.',
    technique:
      'Starting with a warm towel cleanse, the therapist works systematically from toes and plantar arches up through the Achilles tendon and calf muscles using smooth thumb-walking and firm knuckle sweeps.',
    howSessionWorks:
      'Seated comfortably in a reclined lounge chair or lying supine on a cushioned table, you enjoy focused lower-extremity work while upper-body tension naturally settles.',
    whatToExpect:
      'Pleasant, grounded pressure along the arches and heels combined with soothing calf strokes that relieve that heavy end-of-day feeling.',
    suitableFor: [
      'Retail, hospitality, and field professionals spending hours on their feet',
      'Runners and walkers around Upvan Lake or Yeoor trails',
      'Guests preferring a clothed lower-leg session without full-body oil',
    ],
    potentialBenefits: [
      'Eases everyday soreness in arches, heels, and calves',
      'Encourages deep mental relaxation through rhythmic foot stimulation',
      'Leaves legs feeling lighter and refreshed',
    ],
    doesNotTreat:
      'Does not diagnose or cure plantar fasciitis, gout, diabetic neuropathy, fungal infections, or internal organ diseases.',
    consultDoctorIf: [
      'You have diabetic foot ulcers, reduced sensation, or open cuts on your feet',
      'You have active gout flare-ups, deep vein thrombosis, or ankle sprains',
      'You have contagious skin or nail infections',
    ],
    preparation: [
      'Wear loose trousers or shorts that roll comfortably above the knee',
      'Let the therapist know if you are ticklish or have sensitive heels',
    ],
    duringSession: [
      'Feet are wrapped in warm steamed towels before oil or balm application',
      'Consistent, calming rhythm covers every zone of both feet and calves',
    ],
    aftercare: [
      'Wear supportive footwear home',
      'Hydrate gently and avoid prolonged standing immediately afterward',
    ],
    hygieneAndPrivacy:
      'Fresh towels, sanitized basins/warm wraps, and thoroughly cleaned hands and surfaces are guaranteed for every foot treatment.',
    features: ['Warm Towel Foot Cleanse', 'Arch & Heel Thumb-Walking', 'Calf Tension Release', 'No Full Undressing Required'],
    faqs: [
      {
        question: 'Do I need to undress for Sole Harmony Reflexology?',
        answer:
          'No. You remain comfortably clothed; simply roll trousers above the calves or change into provided spa shorts.',
      },
      {
        question: 'Is foot reflexology painful?',
        answer:
          'Tender spots in the arch can feel noticeable, but pressure is always kept relaxing and adjusted to your preference.',
      },
      {
        question: 'Can men book just a foot massage after work?',
        answer:
          'Yes, call or WhatsApp reception to confirm standalone slot availability.',
      },
      {
        question: 'Does reflexology treat medical conditions?',
        answer:
          'No, it is purely a comforting wellness and relaxation therapy.',
      },
    ],
    relatedServiceSlugs: ['traditional-thai-massage-thane', 'head-scalp-massage-thane', 'serenity-back-relaxation'],
    relatedLocationSlugs: ['manpada-thane', 'naupada-thane', 'majiwada-thane'],
    seoTitle: 'Foot Reflexology in Thane West | Sole Harmony Reflexology',
    metaDescription:
      'Soothe tired feet and heavy calves with Sole Harmony Reflexology at Royal Oak Spa Thane West. Hygienic, calming foot bodywork near R Mall.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-05',
    catalogNumber: 5,
    name: 'Four-Hand Couples Signature Therapy',
    slug: 'four-hand-couples-signature-therapy-thane',
    category: 'Signature & Four-Hand Rituals',
    searchIntent: 'Four-Hand Couples Signature Therapy',
    primaryKeyword: 'Couples Spa in Thane',
    secondaryKeywords: ['Four hand couple massage Thane West', 'Couple wellness ritual Manpada'],
    availability: 'confirmed',
    availabilityLabel: 'Available by Advance Booking · Couple Suite',
    durationNote: 'Advance reservation required to coordinate couple suite & therapists',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Private luxury couples spa suite in warm dark oak and ivory linen at Royal Oak Spa Thane',
    shortDescription:
      'A synchronized dual-suite wellness experience where partners enjoy coordinated full-body relaxation together in complete privacy.',
    whatIsIt:
      'Four-Hand Couples Signature Therapy brings partners into a shared private sanctuary for coordinated, rhythmic bodywork. Tailored to each partner’s preferred oil and pressure, it transforms routine self-care into an unhurried shared celebration.',
    historyAndOrigin:
      'Synchronized multi-therapist and couple spa suites emerged from international luxury resort hospitality, prioritizing shared tranquility for anniversaries, milestones, and restorative weekend retreats.',
    technique:
      'Synchronized long soothing strokes, gentle scalp decompression, and rhythmic back and shoulder tension release performed side-by-side in an unbroken ambient tempo.',
    howSessionWorks:
      'Both guests arrive together for a brief consultation—selecting individual pressure levels (gentle, medium, or firm) before entering a warm, candle-lit private suite.',
    whatToExpect:
      'A refined, peaceful atmosphere with calm acoustics, soft warm lighting, coordinated pace, and complete privacy.',
    suitableFor: [
      'Married couples and partners celebrating anniversaries or quiet weekends in Thane',
      'Busy working partners looking to unplug together away from phones',
    ],
    potentialBenefits: [
      'Shared mental decompression in an unhurried hospitality setting',
      'Simultaneous full-body relaxation tailored to each partner’s pressure comfort',
    ],
    doesNotTreat:
      'Purely a luxury wellness and relaxation experience; does not address medical injuries or clinical conditions.',
    consultDoctorIf: [
      'Either partner is pregnant (consult your obstetrician before spa booking)',
      'Either partner has acute fever, skin infections, or recent surgery',
    ],
    preparation: [
      'Book at least 24 hours ahead for weekends and evenings to reserve the couple suite',
      'Share any individual fragrance or pressure differences upfront',
    ],
    duringSession: [
      'Private twin tables inside one enclosed suite',
      'Draping and respectful spa etiquette are strictly observed throughout',
    ],
    aftercare: [
      'Enjoy quiet conversation over herbal tea post-treatment',
      'Plan a calm, unhurried evening afterward',
    ],
    hygieneAndPrivacy:
      'Private enclosed couple suite with dedicated linens, warm towels, and strict door privacy throughout your booking window.',
    features: ['Private Couple Sanctuary', 'Individual Pressure Customization', 'Coordinated Rhythm', 'Advance Booking Recommended'],
    faqs: [
      {
        question: 'Can my partner and I choose different massage pressures?',
        answer:
          'Yes. One partner can request gentle Swedish-style pressure while the other chooses firmer deep muscle work.',
      },
      {
        question: 'How far in advance should we book a couples session in Thane?',
        answer:
          'For Friday evenings, Saturdays, and Sundays, booking a day ahead ensures our dedicated couple suite and therapist team are reserved.',
      },
      {
        question: 'Is this a strictly legitimate wellness couple spa?',
        answer:
          'Yes. Royal Oak Spa Thane operates strictly as a professional, dignified wellness centre with transparent spa draping and conduct standards.',
      },
      {
        question: 'Can we upgrade to include the Jacuzzi suite?',
        answer:
          'Yes, explore our Four-Hand Couples Therapy with Jacuzzi or ask reception when confirming your date.',
      },
    ],
    relatedServiceSlugs: [
      'four-hand-couples-therapy-jacuzzi-thane',
      'luxury-four-hand-massage-thane',
      'balinese-massage-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'hiranandani-estate-thane', 'kolshet-thane'],
    seoTitle: 'Four-Hand Couples Signature Therapy | Couple Spa in Thane',
    metaDescription:
      'Book a private Four-Hand Couples Signature Therapy at Royal Oak Spa Thane West. Refined couple spa suite near R Mall, Manpada.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-06',
    catalogNumber: 6,
    name: 'Four-Hand Couples Therapy with Jacuzzi',
    slug: 'four-hand-couples-therapy-jacuzzi-thane',
    category: 'Jacuzzi & Scrub Rituals',
    searchIntent: 'Four-Hand Couples Therapy with Jacuzzi',
    primaryKeyword: 'Jacuzzi Spa for Couples in Thane',
    secondaryKeywords: ['Couples massage with jacuzzi Thane West', 'Private jacuzzi spa Manpada'],
    availability: 'confirmed',
    availabilityLabel: 'Available by Advance Booking · Private Jacuzzi Suite',
    durationNote: 'Extended couple suite + hydrotherapy format confirmed upon reservation',
    image: SITE_CONFIG.images.jacuzziSuite,
    imageAlt: 'Private sunken stone jacuzzi suite with warm lighting and ivory robes at Royal Oak Spa Thane',
    shortDescription:
      'Our premier couple experience combining synchronized full-body massage with private warm hydrotherapy immersion.',
    whatIsIt:
      'Four-Hand Couples Therapy with Jacuzzi unites extended full-body relaxation bodywork with unhurried private time in a warm hydrotherapy Jacuzzi bath. Designed as a complete multi-hour-style sanctuary experience without leaving Thane.',
    historyAndOrigin:
      'Hydrotherapy bathing dates back to Roman thermae and Japanese onsen culture; modern boutique spas pair warm-water jet buoyancy with aromatic massage to deepen physical calm.',
    technique:
      'The ritual pairs coordinated warm oil massage across the body with soothing hydrotherapy jet immersion that gently eases surface muscle tension.',
    howSessionWorks:
      'Upon arrival in your private Jacuzzi suite, your therapist team completes your bodywork consultation, performs the full-body massage, and leaves you with private time to unwind in the freshly prepared warm bath.',
    whatToExpect:
      'Freshly filled and sanitized water, plush robes, soft ambient lighting, and attentive yet discreet hospitality.',
    suitableFor: [
      'Couples seeking Thane’s most complete private spa & hydrotherapy experience',
      'Anniversary celebrations and stress-free weekend getaways',
    ],
    potentialBenefits: [
      'Warm water buoyancy complements massage for thorough physical relaxation',
      'Creates a restorative break from city noise and digital fatigue',
    ],
    doesNotTreat:
      'Not a clinical hydrotherapy treatment for cardiovascular disease, skin lesions, or medical rehabilitation.',
    consultDoctorIf: [
      'Either partner is pregnant (hot tubs and high water temperatures are not advised)',
      'Either partner has uncontrolled high/low blood pressure or heart conditions',
      'You have open wounds or heat sensitivity',
    ],
    preparation: [
      'Bring appropriate swimwear if preferred for the Jacuzzi phase',
      'Reserve at least 24–48 hours ahead for prime weekend slots',
    ],
    duringSession: [
      'Water temperature is checked before immersion for comfort',
      'Therapists step out completely during your private Jacuzzi soak',
    ],
    aftercare: [
      'Rehydrate thoroughly with water after warm-water immersion',
      'Stand up slowly when exiting the warm tub',
    ],
    hygieneAndPrivacy:
      'The Jacuzzi basin is drained, disinfected, and refilled fresh for every individual booking, with private lockable suite access.',
    features: ['Freshly Filled Private Jacuzzi', 'Plush Robes & Towels', 'Couple Massage Suite', 'Full Privacy Protocol'],
    faqs: [
      {
        question: 'Is the Jacuzzi drained and cleaned before every couple booking?',
        answer:
          'Yes. Hygiene is non-negotiable—every tub is thoroughly sanitized and freshly filled prior to each reservation.',
      },
      {
        question: 'Do therapists stay in the room during the Jacuzzi soak?',
        answer:
          'No. Guests enjoy complete privacy during their warm hydrotherapy soak.',
      },
      {
        question: 'How early should we book the Jacuzzi couple suite?',
        answer:
          'Please contact +91 73043 12365 or WhatsApp +91 86556 35975 at least one day ahead for evening or weekend bookings.',
      },
      {
        question: 'Are bathrobes and towels provided?',
        answer:
          'Yes, freshly laundered robes, towels, and shower amenities are included inside the suite.',
      },
    ],
    relatedServiceSlugs: [
      'four-hand-couples-signature-therapy-thane',
      'four-hand-massage-jacuzzi-thane',
      'full-body-oil-massage-jacuzzi-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'ghodbunder-road-thane', 'pokhran-road-thane'],
    seoTitle: 'Four-Hand Couples Therapy with Jacuzzi | Jacuzzi Spa Thane',
    metaDescription:
      'Reserve a private Four-Hand Couples Therapy with Jacuzzi at Royal Oak Spa Thane West. Sanitized hydrotherapy suite and couple massage near R Mall.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-07',
    catalogNumber: 7,
    name: 'Luxury Four-Hand Massage',
    slug: 'luxury-four-hand-massage-thane',
    category: 'Signature & Four-Hand Rituals',
    searchIntent: 'Luxury Four-Hand Massage',
    primaryKeyword: 'Four Hand Massage in Thane',
    secondaryKeywords: ['Four hand synchronization massage Thane West', 'Luxury massage for men Thane'],
    availability: 'confirmed',
    availabilityLabel: 'Available by Appointment · Dual Therapist',
    durationNote: 'Dual-therapist booking; confirm slot with reception',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Luxury Four-Hand Massage preparation in warm timber suite at Royal Oak Spa Thane',
    shortDescription:
      'Two therapists working in mirrored harmony—delivering simultaneous full-body strokes that quiet an overactive mind faster than solo sessions.',
    whatIsIt:
      'Luxury Four-Hand Massage is an advanced, choreographed therapy in which two trained therapists work simultaneously on opposite or complementary sides of your body using synchronized tempo and balanced pressure.',
    historyAndOrigin:
      'Inspired by royal Asian dual-practitioner rituals and elevated across flagship boutique spas worldwide, four-hand synchronization challenges the brain to stop tracking individual strokes and drop rapidly into rest.',
    technique:
      'Mirrored effleurage from shoulders to ankles, paired simultaneous calf and forearm kneading, and alternating rhythmic figure-eight sweeps across the back.',
    howSessionWorks:
      'Both therapists align on your chosen pressure level during check-in and coordinate breathing and hand speed so both left and right sides of your body experience matching weight and rhythm.',
    whatToExpect:
      'An enveloping, deeply immersive sensation where dual symmetry keeps tension from shifting side to side.',
    suitableFor: [
      'Busy executives and business owners who struggle to switch off mentally',
      'Guests seeking an elevated flagship spa ritual in Thane West',
    ],
    potentialBenefits: [
      'Encourages rapid mental quietness when an overactive mind resists unwinding',
      'Covers twice the muscular area in balanced rhythmic symmetry',
    ],
    doesNotTreat:
      'Intended strictly for luxury stress relief and physical comfort, not clinical medical care.',
    consultDoctorIf: [
      'You are hypersensitive to touch or easily overstimulated',
      'You have fever, acute inflammation, or recent surgery',
    ],
    preparation: [
      'Reserve ahead so two synchronized therapists are scheduled together',
      'Arrive early enough to settle your breathing before entering the suite',
    ],
    duringSession: [
      'Both therapists mirror pressure evenly across left and right limbs',
      'Quiet room environment with zero unnecessary conversation',
    ],
    aftercare: [
      'Take a few unhurried minutes sitting upright before driving home',
      'Hydrate with warm water or herbal tea',
    ],
    hygieneAndPrivacy:
      'Performed strictly inside a spacious private room with full professional draping and transparent conduct rules.',
    features: ['Two Synchronized Therapists', 'Mirrored Pressure Rhythm', 'Deep Mental Switch-Off', 'Warm Botanical Oils'],
    faqs: [
      {
        question: 'Why choose a Four-Hand Massage over a regular single-therapist massage?',
        answer:
          'When two therapists move in synchronized mirrored rhythm, your mind stops predicting the next stroke and relaxes far more deeply, while both sides of the back and legs receive simultaneous attention.',
      },
      {
        question: 'Can I request firm pressure from both therapists?',
        answer:
          'Yes, both therapists coordinate their depth before beginning so neither side feels lighter or heavier.',
      },
      {
        question: 'Is Luxury Four-Hand Massage available for solo male guests?',
        answer:
          'Yes, it is a popular executive wellness choice for men in Thane seeking maximum decompression in one visit.',
      },
      {
        question: 'Do I need to book ahead for Four-Hand sessions?',
        answer:
          'Yes, advance confirmation ensures two compatible therapists are free at your preferred hour.',
      },
    ],
    relatedServiceSlugs: [
      'four-hand-massage-body-scrub-thane',
      'four-hand-massage-jacuzzi-thane',
      'balinese-massage-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'thane-west', 'kapurbawdi-thane'],
    seoTitle: 'Luxury Four-Hand Massage in Thane | Royal Oak Spa',
    metaDescription:
      'Experience synchronized Luxury Four-Hand Massage in Thane West at Royal Oak Spa Manpada. Two therapists working in calm mirrored harmony.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-08',
    catalogNumber: 8,
    name: 'Four-Hand Massage & Body Scrub',
    slug: 'four-hand-massage-body-scrub-thane',
    category: 'Signature & Four-Hand Rituals',
    searchIntent: 'Four-Hand Massage and Body Scrub',
    primaryKeyword: 'Four Hand Massage and Body Scrub Thane',
    secondaryKeywords: ['Body scrub and massage Thane West', 'Exfoliation spa ritual Manpada'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Extended scrub + massage combination; confirm at booking',
    image: SITE_CONFIG.images.aromatherapyStones,
    imageAlt: 'Botanical exfoliation and massage oils arranged at Royal Oak Spa Thane',
    shortDescription:
      'Synchronized four-hand bodywork paired with a gentle full-body exfoliation to leave skin refreshed and muscles deeply calm.',
    whatIsIt:
      'This combined ritual opens with invigorating full-body exfoliation to buff away dull surface skin cells caused by Mumbai-Thane humidity and pollution, followed by a warm shower and synchronized four-hand oil massage.',
    historyAndOrigin:
      'Pairing exfoliation with oil massage echoes traditional Southeast Asian bridal and palace bathing rituals designed to renew skin texture before deep nourishment.',
    technique:
      'Circular buffing strokes with fine botanical scrub grains, warm rinse-off, and mirrored four-hand relaxation sweeps.',
    howSessionWorks:
      'The scrub prepares pores and warms the skin first; after a brief rinse inside your private suite shower, you return to fresh linens for the synchronized four-hand massage.',
    whatToExpect:
      'Refreshed, smooth skin texture paired with comprehensive muscular relaxation.',
    suitableFor: [
      'Guests preparing for weddings, festive gatherings, or travel',
      'Professionals exposed to daily dust, sun, and commute stress',
    ],
    potentialBenefits: [
      'Gently polishes dry surface skin for a smoother feel',
      'Enhances oil absorption during the synchronized massage phase',
    ],
    doesNotTreat:
      'Not a dermatological treatment for eczema, psoriasis, acne lesions, or sunburn.',
    consultDoctorIf: [
      'You have active rashes, sunburn, open cuts, or sensitive reactive skin',
      'You shaved or waxed within the last 24 hours',
    ],
    preparation: [
      'Avoid shaving or waxing the day before an exfoliating scrub',
      'Inform reception of any nut or botanical ingredient allergies',
    ],
    duringSession: [
      'Gentle pressure is used during exfoliation to avoid redness',
      'Fresh linens replace scrub sheets immediately after your rinse',
    ],
    aftercare: [
      'Avoid direct harsh midday sun immediately post-exfoliation',
      'Keep skin hydrated with water and gentle moisturizer',
    ],
    hygieneAndPrivacy:
      'Private shower enclosure inside the suite with single-use scrub portions and fresh dry linens.',
    features: ['Botanical Body Exfoliation', 'Private Suite Shower', 'Synchronized Four-Hand Massage', 'Fresh Linen Changeover'],
    faqs: [
      {
        question: 'Does the body scrub happen before or after the massage?',
        answer:
          'Exfoliation happens first so dull surface skin is cleared and rinsed away before rich botanical oils are massaged in.',
      },
      {
        question: 'Is the scrub harsh on sensitive skin?',
        answer:
          'No, fine-grain formulations and gentle circular strokes are used, and you should inform your therapist of any sensitive patches.',
      },
      {
        question: 'Is a shower included in the room?',
        answer:
          'Yes, scrub combinations take place in suites equipped with private shower access.',
      },
      {
        question: 'How do I book this combination?',
        answer:
          'Contact reception via call or WhatsApp so we can confirm therapist and scrub suite availability.',
      },
    ],
    relatedServiceSlugs: [
      'luxury-four-hand-massage-thane',
      'four-hand-massage-scrub-jacuzzi-thane',
      'full-body-massage-body-scrub-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'dhokali-thane', 'thane-west'],
    seoTitle: 'Four-Hand Massage & Body Scrub in Thane | Royal Oak Spa',
    metaDescription:
      'Combine synchronized four-hand massage with gentle body exfoliation at Royal Oak Spa Thane West. Refresh skin and soothe tired muscles.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-09',
    catalogNumber: 9,
    name: 'Four-Hand Massage & Jacuzzi Therapy',
    slug: 'four-hand-massage-jacuzzi-thane',
    category: 'Jacuzzi & Scrub Rituals',
    searchIntent: 'Four-Hand Massage and Jacuzzi Therapy',
    primaryKeyword: 'Four Hand Massage with Jacuzzi Thane',
    secondaryKeywords: ['Jacuzzi massage Thane West', 'Solo jacuzzi spa Manpada'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Extended hydrotherapy + dual-therapist slot; confirm at reception',
    image: SITE_CONFIG.images.jacuzziSuite,
    imageAlt: 'Private stone jacuzzi bath and dark timber lounge for Four-Hand Massage & Jacuzzi Therapy',
    shortDescription:
      'A deeply indulgent solo or executive retreat combining dual-therapist synchronized massage with a private warm Jacuzzi soak.',
    whatIsIt:
      'Designed for guests seeking maximum restoration in a single appointment, this therapy pairs the mirrored calm of a Luxury Four-Hand Massage with unhurried warm-water hydrotherapy inside a private Jacuzzi suite.',
    historyAndOrigin:
      'Combining dual-practitioner bodywork with thermal bathing mirrors classic European and East Asian spa circuits built around heat, touch, and quiet rest.',
    technique:
      'Simultaneous mirrored full-body oil massage followed by gentle hydro-jet soaking in warm sanitized water.',
    howSessionWorks:
      'You begin with your four-hand massage while muscles are dry and receptive, then transition privately into the warm prepared Jacuzzi bath.',
    whatToExpect:
      'Unhurried pacing, deep quietude, fresh robes, and complete room privacy during the bath.',
    suitableFor: [
      'Solo professionals celebrating milestones or unwinding after intense travel',
      'Guests wanting both dual-therapist bodywork and private Jacuzzi access',
    ],
    potentialBenefits: [
      'Layered sensory calm from synchronized touch and warm water immersion',
      'Supports deep relaxation after high-pressure workweeks',
    ],
    doesNotTreat:
      'Strictly for leisure wellness; does not treat medical vascular or orthopaedic illnesses.',
    consultDoctorIf: [
      'You have uncontrolled blood pressure, heart conditions, or dizziness with heat',
      'You have open wounds or acute skin infections',
    ],
    preparation: [
      'Confirm Jacuzzi suite readiness in advance via phone or WhatsApp',
      'Avoid alcohol before thermal water immersion',
    ],
    duringSession: [
      'Therapists maintain respectful draping during massage and vacate the suite before your soak',
    ],
    aftercare: [
      'Drink plenty of water post-soak and rest comfortably before driving',
    ],
    hygieneAndPrivacy:
      'Sanitized, freshly drawn Jacuzzi basin and enclosed private suite for every single booking.',
    features: ['Synchronized Four-Hand Work', 'Private Sanitized Jacuzzi', 'Plush Robes & Tea', 'Advance Confirmation'],
    faqs: [
      {
        question: 'Can a solo guest book the Four-Hand & Jacuzzi ritual?',
        answer:
          'Yes, this experience is tailored for individual guests seeking the full synchronized massage plus private bath soak.',
      },
      {
        question: 'Do I soak before or after the massage?',
        answer:
          'Typically massage is performed first or as arranged during check-in; soaking afterward lets warm water melt away remaining tension.',
      },
      {
        question: 'Is water changed for every guest?',
        answer:
          'Always. The Jacuzzi is drained, cleaned, and refilled fresh prior to every appointment.',
      },
      {
        question: 'How do I reserve this suite?',
        answer:
          'Use our Booking page or call +91 73043 12365 to verify Jacuzzi suite availability.',
      },
    ],
    relatedServiceSlugs: [
      'four-hand-couples-therapy-jacuzzi-thane',
      'four-hand-massage-scrub-jacuzzi-thane',
      'luxury-four-hand-massage-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'thane-west', 'hiranandani-estate-thane'],
    seoTitle: 'Four-Hand Massage & Jacuzzi Therapy in Thane | Royal Oak Spa',
    metaDescription:
      'Experience synchronized Four-Hand Massage & private Jacuzzi Therapy in Thane West at Royal Oak Spa Manpada. Book your serene hydrotherapy suite.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-10',
    catalogNumber: 10,
    name: 'Four-Hand Massage, Scrub & Jacuzzi Ritual',
    slug: 'four-hand-massage-scrub-jacuzzi-thane',
    category: 'Jacuzzi & Scrub Rituals',
    searchIntent: 'Four-Hand Massage, Scrub and Jacuzzi',
    primaryKeyword: 'Four Hand Massage Scrub Jacuzzi Thane',
    secondaryKeywords: ['Complete luxury spa ritual Thane', 'Full day spa package Manpada'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Flagship multi-stage ritual; advance booking required',
    image: SITE_CONFIG.images.jacuzziSuite,
    imageAlt: 'Complete Three-Stage Four-Hand Massage, Scrub and Jacuzzi Suite at Royal Oak Spa Thane',
    shortDescription:
      'Our most comprehensive three-stage ritual uniting botanical body exfoliation, synchronized four-hand massage, and private Jacuzzi relaxation.',
    whatIsIt:
      'This three-part sanctuary ritual leaves nothing rushed: beginning with skin-smoothing exfoliation, continuing into dual-therapist four-hand oil bodywork, and concluding with a quiet warm-water Jacuzzi soak.',
    historyAndOrigin:
      'Modelled after multi-step palace bathhouses and international destination resort rituals that sequence cleansing, bodywork, and thermal soaking.',
    technique:
      'Fine exfoliation sweeps, warm shower reset, mirrored four-hand aromatic massage, and warm hydrotherapy immersion.',
    howSessionWorks:
      'Allow unhurried time in your calendar. Each stage transitions seamlessly inside a single self-contained suite with fresh towel turnovers.',
    whatToExpect:
      'Total sensory restoration from head to toe without switching rooms.',
    suitableFor: [
      'Special occasions, personal milestones, and deep restorative resets',
      'Guests seeking an all-in-one signature spa experience in Thane West',
    ],
    potentialBenefits: [
      'Smoother skin texture alongside synchronized muscular release',
      'Complete departure from daily noise and screen fatigue',
    ],
    doesNotTreat:
      'A purely restorative spa ritual; makes no medical or dermatological cure claims.',
    consultDoctorIf: [
      'You have heat sensitivity, cardiac conditions, or reactive skin rashes',
      'You are pregnant or recently post-operative',
    ],
    preparation: [
      'Block ample unhurried time and reserve at least 24–48 hours ahead',
      'Avoid waxing or shaving 24 hours prior',
    ],
    duringSession: [
      'All three stages occur in one private suite with clean linen changes',
    ],
    aftercare: [
      'Hydrate well and enjoy a light meal afterward',
    ],
    hygieneAndPrivacy:
      'Highest sanitation standard across scrub preparation, freshly laundered sheets, and freshly filled Jacuzzi water.',
    features: ['3-Stage Sanctuary Ritual', 'Botanical Scrub + Four-Hand + Jacuzzi', 'Single Private Suite', 'Advance Reservation'],
    faqs: [
      {
        question: 'Do I have to move rooms between the scrub, massage, and Jacuzzi?',
        answer:
          'No, our Jacuzzi suite includes shower and massage space so your entire ritual flows inside one private sanctuary.',
      },
      {
        question: 'How far ahead should I enquire for this ritual?',
        answer:
          'Please book at least 24 hours in advance so reception can confirm suite and dual-therapist scheduling.',
      },
      {
        question: 'Can this be arranged for couples too?',
        answer:
          'Enquire directly with reception regarding couple availability for multi-stage Jacuzzi rituals.',
      },
      {
        question: 'Are robes and shower essentials provided?',
        answer:
          'Yes, plush robes, fresh towels, and shower amenities are ready inside your room.',
      },
    ],
    relatedServiceSlugs: [
      'full-body-massage-scrub-jacuzzi-thane',
      'thai-massage-scrub-jacuzzi-thane',
      'four-hand-couples-therapy-jacuzzi-thane',
    ],
    relatedLocationSlugs: ['manpada-thane', 'hiranandani-estate-thane', 'thane-west'],
    seoTitle: 'Four-Hand Massage, Scrub & Jacuzzi Ritual Thane | Royal Oak Spa',
    metaDescription:
      'Indulge in Royal Oak Spa Thane’s flagship 3-stage ritual: botanical body scrub, synchronized four-hand massage, and private Jacuzzi in Manpada.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-11',
    catalogNumber: 11,
    name: 'French Aromatherapy Massage',
    slug: 'french-aromatherapy-massage-thane',
    category: 'Relaxation & Aromatherapy',
    searchIntent: 'French Aromatherapy Massage',
    primaryKeyword: 'Aromatherapy Massage in Thane',
    secondaryKeywords: ['French aromatherapy spa Thane West', 'Essential oil massage Manpada'],
    availability: 'confirmed',
    availabilityLabel: 'Available Daily · Aromatic Menu',
    durationNote: 'Confirm preferred session duration with reception',
    image: SITE_CONFIG.images.aromatherapyStones,
    imageAlt: 'Amber botanical essential oil blends for French Aromatherapy Massage in Thane',
    shortDescription:
      'Gentle-to-medium sweeping massage pairing curated essential oil aromatics with calm lymphatic-style strokes for nervous-system quietude.',
    whatIsIt:
      'French Aromatherapy Massage blends European relaxation bodywork with fragrant botanical essential oils diluted in smooth skin-conditioning carrier oils. The focus is on olfactory calm, gentle fluid pacing, and soothing mental fatigue.',
    historyAndOrigin:
      'The term aromatherapy was coined in France in the early twentieth century by chemist René-Maurice Gattefossé, laying the foundation for modern spa use of diluted essential oils.',
    technique:
      'Slow, uninterrupted feathering and palm-gliding strokes along limbs and back, paired with rhythmic neck and temple relaxation while aromatic vapour rises gently.',
    howSessionWorks:
      'At check-in, you sample available aromatic oil profiles—such as calming floral, crisp herbal, or warm woody blends—before enjoying an unhurried full-body glide.',
    whatToExpect:
      'Soft, restorative pressure rather than aggressive deep kneading—ideal when stress feels mental and sensory.',
    suitableFor: [
      'Professionals dealing with high mental load, poor sleep rhythm, or travel fatigue',
      'Guests sensitive to heavy pressure who prefer soothing aromatic touch',
    ],
    potentialBenefits: [
      'Encourages deep mental calm through gentle scent and rhythmic strokes',
      'Softens dry skin and eases mild surface muscular restlessness',
    ],
    doesNotTreat:
      'Essential oil massage is not a medical substitute for treating clinical anxiety, insomnia disorders, respiratory illness, or allergies.',
    consultDoctorIf: [
      'You have asthma triggered by fragrances or severe botanical allergies',
      'You are pregnant or nursing (certain essential oils are avoided)',
    ],
    preparation: [
      'Let reception know of any scent sensitivities before oil preparation',
      'Avoid wearing strong synthetic cologne or perfume prior to your session',
    ],
    duringSession: [
      'Oils are diluted safely in gentle carrier blends and warmed in hand',
      'Room lighting stays subdued to enhance sensory rest',
    ],
    aftercare: [
      'Allow natural aromatics to linger lightly before showering',
      'Hydrate with warm water or caffeine-free tea',
    ],
    hygieneAndPrivacy:
      'Clean amber glass oil dispensers, hypoallergenic fresh cotton linens, and enclosed private rooms.',
    features: ['Curated Essential Oil Blends', 'Gentle-to-Medium Strokes', 'Calming Sensory Focus', 'Skin-Nourishing Oils'],
    faqs: [
      {
        question: 'Can I choose the aroma blend before my massage starts?',
        answer:
          'Yes, your therapist lets you preview available calming or refreshing oil blends during the opening check-in.',
      },
      {
        question: 'Is French Aromatherapy suitable for men?',
        answer:
          'Yes. Men seeking mental decompression and clean woody or herbal aromatics frequently choose this over heavier deep tissue sessions.',
      },
      {
        question: 'What if I have sensitive skin?',
        answer:
          'Always mention sensitive skin upfront so we can keep essential oil dilution mild or use unscented neutral carrier oil.',
      },
      {
        question: 'How does it differ from Full Body Aromatic Oil Massage?',
        answer:
          'French Aromatherapy emphasizes softer, continuous sensory-calming strokes, whereas Full Body Aromatic Oil Massage can incorporate firmer muscular work upon request.',
      },
    ],
    relatedServiceSlugs: ['full-body-aromatic-oil-massage-thane', 'swedish-massage-thane', 'balinese-massage-thane'],
    relatedLocationSlugs: ['thane-west', 'manpada-thane', 'pokhran-road-thane'],
    seoTitle: 'French Aromatherapy Massage in Thane | Royal Oak Spa',
    metaDescription:
      'De-stress gently with French Aromatherapy Massage at Royal Oak Spa Thane West. Curated essential oil blends and soothing strokes near R Mall.',
    published: true,
    lastUpdated: '2026-11-26',
  },
  {
    id: 'srv-12',
    catalogNumber: 12,
    name: 'Full Body Dry Relaxation Massage',
    slug: 'full-body-dry-massage-thane',
    category: 'Asian & Traditional Bodywork',
    searchIntent: 'Full Body Dry Massage',
    primaryKeyword: 'Full Body Dry Massage in Thane',
    secondaryKeywords: ['Dry massage without oil Thane West', 'Oil-free body massage Manpada'],
    availability: 'pending-owner-confirmation',
    availabilityLabel: 'Enquire at Reception to Confirm Slot',
    durationNote: 'Oil-free attire session; confirm slot duration at reception',
    image: SITE_CONFIG.images.therapistThai,
    imageAlt: 'Female therapist performing oil-free Full Body Dry Relaxation compression and stretches over cotton attire at Royal Oak Spa Thane',
    shortDescription:
      'Oil-free, full-body compression and stretching performed over comfortable loose cotton attire—ideal for quick post-office visits without needing a shower.',
    whatIsIt:
      'Full Body Dry Relaxation Massage delivers rhythmic palm compression, thumb acupressure, and gentle limb traction completely free of oils or lotions. Perfect for guests returning straight to meetings or home without oil residue.',
    historyAndOrigin:
      'Dry bodywork draws heavily from traditional East and Southeast Asian compression modalities that work directly through breathable cotton clothing.',
    technique:
      'Thumb-walking along energy and muscle lines, heel-of-hand rocking across the hips and back, and gentle assisted stretches of shoulders and hamstrings.',
    howSessionWorks:
      'You change into clean, loose two-piece cotton spa attire provided in your suite. The therapist moves smoothly from feet to scalp using rhythmic compression and stretching.',
    whatToExpect:
      'Clean, dry comfort throughout—zero stickiness, zero oil fragrance, and energizing yet soothing muscular relief.',
    suitableFor: [
      'Working professionals stopping by between errands or before returning to family dinners',
      'Guests who dislike the feel of massage oils on skin or hair',
    ],
    potentialBenefits: [
      'Eases stiffness through rhythmic palm compression and gentle movement',
      'Leaves you fresh and ready to dress immediately afterward',
    ],
    doesNotTreat:
      'Not intended as clinical physical therapy or medical treatment for joint dislocations or acute disc injuries.',
    consultDoctorIf: [
      'You have severe osteoporosis, joint hypermobility, or recent bone fractures',
      'You have acute lower-back nerve pain',
    ],
    preparation: [
      'Clean loose cotton spa wear is provided at check-in',
      'Communicate any tight joints or limited shoulder range beforehand',
    ],
    duringSession: [
      'You remain comfortably clothed throughout the entire session',
      'Breathe out gently during assisted stretches',
    ],
    aftercare: [
      'Hydrate lightly and enjoy easy upright posture afterward',
    ],
    hygieneAndPrivacy:
      'Freshly laundered cotton attire and sanitized dry linen covers prepared for every session.',
    features: ['100% Oil-Free Bodywork', 'Loose Cotton Attire Provided', 'Compression & Gentle Stretching', 'No Shower Required'],
    faqs: [
      {
        question: 'Do I have to take a shower after a Dry Relaxation Massage?',
        answer:
          'No. Because zero oil is used, you can change back into your clothes right after the session feeling clean and refreshed.',
      },
      {
        question: 'How is this different from Traditional Thai Massage?',
        answer:
          'Traditional Thai Massage includes deeper yoga-style assisted stretches, while Full Body Dry Relaxation focuses more gently on rhythmic compression and everyday unwinding.',
      },
      {
        question: 'Is spa clothing provided?',
        answer:
          'Yes, clean breathable cotton lounge attire is provided inside your private suite.',
      },
      {
        question: 'Can men book this during lunch or right after office hours?',
        answer:
          'Yes, it is a top time-saving choice for Thane executives.',
      },
    ],
    relatedServiceSlugs: ['traditional-thai-massage-thane', 'foot-reflexology-thane', 'serenity-back-relaxation'],
    relatedLocationSlugs: ['majiwada-thane', 'balkum-thane', 'ghodbunder-road-thane'],
    seoTitle: 'Full Body Dry Relaxation Massage in Thane | Royal Oak Spa',
    metaDescription:
      'Enjoy oil-free Full Body Dry Relaxation Massage in Thane West at Royal Oak Spa Manpada. Rhythmic compression over cotton attire, ideal for busy schedules.',
    published: true,
    lastUpdated: '2026-11-26',
  },
];
