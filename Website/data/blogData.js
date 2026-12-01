export const blogCategories = [
  'All Articles',
  'Upper GI',
  'Hepatology',
  'Endoscopy',
  'Lower GI & Screening',
  'Functional GI',
  'Pancreas',
  'Biliary & ERCP',
  'IBD Care'
];

const defaultAuthor = {
  name: 'Dr. Sushant Kumar Sethi',
  title: 'Senior Consultant & Head of Academics, Department of Gastroenterology & Hepatology',
  institution: 'Apollo Hospitals, Bhubaneswar',
  qualifications: 'MBBS (SCB Cuttack), MD Medicine (SCB Cuttack), DNB Gastroenterology (Apollo New Delhi), Fellowship in EUS & ERCP (AIG Hyderabad)',
  registrations: '13014/1997 (Orissa Council of Medical Registration) | 23911/DELHI/2000 (Delhi Medical Council)',
  experience: '25+ Years Clinical Experience'
};

export const blogPosts = [
  {
    slug: 'understanding-gerd-and-acid-reflux',
    title: 'Understanding GERD & Acid Reflux: Causes, Symptoms & Clinical Evaluation',
    subtitle: 'Heartburn is common, but chronic gastroesophageal reflux disease can cause silent damage. Here is how we evaluate and treat it.',
    excerpt: 'How chronic acid reflux affects the esophageal lining, when endoscopy or pH testing is advised, and evidence-based treatment pathways.',
    category: 'Upper GI',
    tags: ['GERD', 'Acid Reflux', 'Endoscopy', 'Upper GI', 'Digestive Health'],
    readingTime: '5 min read',
    publishedAt: '12 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog1-oesophagus-position.svg',
    coverImageAlt: 'Medical diagram illustrating the anatomical position of the esophagus connecting the throat to the stomach',
    coverImageCaption: 'Diagram showing the position of the esophagus relative to the stomach. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Over-the-counter antacids provide temporary symptom relief but do not repair underlying mucosal inflammation.',
      'Upper GI endoscopy is the definitive visual test to evaluate esophagitis, rule out peptic strictures, and detect Barrett’s esophagus.',
      'Ambulatory pH/impedance monitoring is recommended when reflux symptoms persist despite optimized acid suppression.',
      'Key lifestyle modifications: dining 3 hours before sleep, reducing acidic/fatty triggers, and elevating the head of the bed.'
    ],
    sections: [
      {
        heading: 'What is GERD vs. Occasional Acid Reflux?',
        paragraphs: [
          'Most people experience occasional reflux after a heavy, spicy meal. However, Gastroesophageal Reflux Disease (GERD) is diagnosed when gastric acid flows backward into the esophagus frequently enough (two or more times a week) to cause troublesome symptoms or tissue injury.',
          'The lower esophageal sphincter (LES) is a muscular ring at the junction between your esophagus and stomach. Under normal physiology, it relaxes to allow food into the stomach and closes firmly to prevent acid backup. When this barrier weakens or transiently relaxes abnormally, acidic gastric juices irritate the delicate squamous lining of the esophagus.'
        ]
      },
      {
        heading: 'How Acid Reflux Injures the Esophagus',
        paragraphs: [
          'Repeated exposure to acidic gastric content compromises the mucosal barrier of the esophagus. Over time, chronic irritation can lead to erosive esophagitis, microscopic mucosal tears, and fibrous scarring that causes narrowing (peptic strictures).',
          'In a subset of patients with chronic reflux, persistent irritation can cause the normal squamous cell lining of the lower esophagus to be replaced by specialized columnar intestinal-type epithelium—a condition known as Barrett’s esophagus, which requires structured endoscopic surveillance.'
        ],
        image: '/images/medical/blog1-oesophagus-layers.svg',
        imageAlt: 'Diagram showing the mucosal and muscular layers of the esophagus',
        imageCaption: 'Diagram showing the mucosal and muscular layers of the esophagus. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'When Endoscopy Is Recommended',
        paragraphs: [
          'Upper GI endoscopy is the definitive visual examination to assess esophageal mucosal injury (esophagitis) and rule out complications such as Barrett\'s esophagus, while ambulatory pH/impedance monitoring may be advised when reflux symptoms persist despite a normal endoscopy.',
          'During gastroscopy, a high-definition flexible video endoscope allows the gastroenterologist to directly visualize the gastroesophageal junction, assess hiatal hernias, and obtain targeted biopsies to confirm mucosal healing or screen for cellular dysplasia.'
        ],
        image: '/images/medical/blog1-barretts-endoscopy.jpg',
        imageAlt: 'Real endoscopic photograph showing mucosal changes of Barrett\'s esophagus at the lower esophagus',
        imageCaption: 'Real endoscopic photograph showing mucosal changes of Barrett\'s esophagus at the lower esophagus. Source: Samir / Wikimedia Commons.'
      },
      {
        heading: 'Recognizing Warning Red Flags & Care Pathways',
        paragraphs: [
          'Certain symptoms—known as "red flags"—warrant immediate gastroenterology evaluation to prevent long-term complications.',
          'Medical therapy centers on targeted acid suppression, predominantly with modern Proton Pump Inhibitors (PPIs) or Potassium-Competitive Acid Blockers (P-CABs), titrated to the lowest effective dose alongside foundational dietary and sleep hygiene adaptations.'
        ],
        callout: {
          type: 'warning',
          title: 'Specialist Red Flags',
          text: 'If you experience food sticking in your chest (dysphagia), painful swallowing (odynophagia), vomiting blood or dark material, or unintentional weight loss, seek prompt specialist consultation.'
        }
      }
    ],
    faqs: [
      {
        question: 'Is taking daily antacids safe long term?',
        answer: 'Occasional antacid use is safe, but relying on them daily for weeks masks progressive inflammation. If you require acid suppressants for more than two consecutive weeks, a gastroenterology review is recommended.'
      },
      {
        question: 'Will GERD resolve on its own?',
        answer: 'Mild acute reflux caused by temporary lifestyle habits can improve with diet. Chronic GERD, however, usually requires structured medical therapy and clinical surveillance to ensure mucosal healing.'
      }
    ]
  },
  {
    slug: 'fatty-liver-disease-stages-and-reversal',
    title: 'Fatty Liver Disease (MASLD): Stages, Evaluation & Early Lifestyle Management',
    subtitle: 'Steatotic liver disease is now the leading chronic liver condition globally. Early recognition and metabolic intervention are crucial for long-term health.',
    excerpt: 'Understanding steatosis, MASH, FibroScan liver stiffness scoring, and realistic metabolic steps to protect long-term liver health.',
    category: 'Hepatology',
    tags: ['Fatty Liver', 'MASLD', 'Hepatology', 'FibroScan', 'Liver Health'],
    readingTime: '6 min read',
    publishedAt: '05 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog2-liver-stages-niddk.gif',
    coverImageAlt: 'Medical illustration comparing a healthy liver with fatty liver, fibrotic liver, and cirrhotic liver stages',
    coverImageCaption: 'Progression of liver disease from healthy liver to steatosis, fibrosis, and cirrhosis. Source: NIDDK / NIH via Wikimedia Commons (Public Domain).',
    keyTakeaways: [
      'Fatty liver disease often improves significantly—and in many early-stage cases can reverse—with sustained weight management and metabolic control.',
      'Metabolic dysfunction-associated steatotic liver disease (MASLD) frequently coexists with insulin resistance, obesity, dyslipidemia, and hypertension.',
      'Non-invasive liver elastography (FibroScan) accurately quantifies both hepatic fat accumulation (CAP score) and liver stiffness (fibrosis stage).',
      'Gradual, sustainable weight reduction of 7–10% of total body weight is the most effective intervention to reduce liver inflammation and fibrosis.'
    ],
    sections: [
      {
        heading: 'From Healthy Liver to Cirrhosis: The Spectrum of MASLD',
        paragraphs: [
          'Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD)—formerly termed NAFLD—is a progressive spectrum beginning with simple steatosis (fat accumulation inside liver cells) and potentially advancing to Metabolic Dysfunction-Associated Steatohepatitis (MASH), characterized by cellular ballooning, inflammation, and progressive scarring.',
          'Because the liver possesses no pain receptors within its parenchyma, fatty liver disease is notoriously silent. The majority of individuals experience no overt symptoms until substantial fibrosis or complications have developed.'
        ]
      },
      {
        heading: 'Understanding Steatosis at the Cellular Level',
        paragraphs: [
          'Under the microscope, steatosis is characterized by triglycerides accumulating within vacuoles inside hepatocytes, displacing the nucleus toward the periphery.',
          'When fat accumulation is accompanied by lipotoxicity and oxidative stress, liver cells undergo chronic injury. Early-stage steatosis often improves significantly—and in many early-stage cases can reverse—with sustained weight management and metabolic control.'
        ],
        image: '/images/medical/blog2-nafld-histology-nih.jpg',
        imageAlt: 'Microscopic liver tissue showing excess fat droplets inside hepatocytes in steatotic liver disease',
        imageCaption: 'Microscopic liver tissue showing excess fat droplets (white spaces) inside hepatocytes in steatotic liver disease. Credit: Dr. David Kleiner, NCI / NIH (Public Domain).'
      },
      {
        heading: 'Non-Invasive Liver Staging with FibroScan',
        paragraphs: [
          'Historically, liver biopsy was required to differentiate simple fatty liver from advanced fibrosis. Today, transient elastography (FibroScan) provides an accurate, painless, non-invasive assessment within 10 minutes.',
          'FibroScan measures two critical parameters: the Controlled Attenuation Parameter (CAP score) in dB/m to grade liver steatosis, and Liver Stiffness Measurement (LSM) in kilopascals (kPa) to stage liver fibrosis (F0 to F4).'
        ],
        image: '/images/medical/blog2-fibroscan-device.jpg',
        imageAlt: 'Transient elastography (FibroScan) system used for non-invasive liver stiffness and steatosis assessment',
        imageCaption: 'Transient elastography (FibroScan) system used for non-invasive liver stiffness and steatosis assessment. Source: Communication Echosens / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'Evidence-Based Lifestyle & Metabolic Care',
        paragraphs: [
          'Management of MASLD requires a multidisciplinary approach focusing on metabolic health. A Mediterranean-style diet emphasizing vegetables, legumes, whole grains, nuts, and healthy fats while strictly eliminating sugar-sweetened beverages and refined carbohydrates is recommended.',
          'Targeting at least 150 to 300 minutes of moderate-intensity aerobic exercise per week improves hepatic insulin sensitivity independently of weight loss.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can fatty liver disease be reversed completely?',
        answer: 'In early to moderate stages (simple steatosis and early MASH), fatty liver disease often improves significantly—and in many cases reverses completely—with sustained weight reduction (7–10%), dietary modification, and control of blood sugar and cholesterol.'
      },
      {
        question: 'Do I need medication for fatty liver?',
        answer: 'Medications are considered for patients with confirmed steatohepatitis (MASH) or significant fibrosis, or to optimize underlying diabetes, lipids, and hypertension under specialist guidance.'
      }
    ]
  },
  {
    slug: 'what-to-expect-during-upper-gi-endoscopy',
    title: 'Upper GI Endoscopy (Gastroscopy): What to Expect Before, During, and After',
    subtitle: 'A comprehensive clinical overview of preparation, procedure steps, diagnostic biopsy, and balanced risk awareness.',
    excerpt: 'A step-by-step clinical guide to fasting preparation, throat anesthesia, optional sedation, biopsy sampling, and potential procedure risks.',
    category: 'Endoscopy',
    tags: ['Endoscopy', 'Gastroscopy', 'Diagnostic', 'Biopsy', 'Digestive Health'],
    readingTime: '5 min read',
    publishedAt: '28 October 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog3-upper-gi-endoscopy.svg',
    coverImageAlt: 'Medical diagram showing a flexible upper GI endoscope passing through the esophagus into the stomach',
    coverImageCaption: 'Diagram of an Upper GI Endoscopy (Gastroscopy) examination. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Upper GI endoscopy directly examines the esophagus, stomach lining, and first part of the small intestine (duodenum).',
      'Strict fasting (nil by mouth for 6 to 8 hours) is essential for clear mucosal visibility and patient safety.',
      'The examination is routinely performed with local throat spray and optional conscious sedation, typically taking 8 to 15 minutes.',
      'Small pinch biopsies can be taken painlessly during the test to detect H. pylori infection, celiac disease, or cellular changes.'
    ],
    sections: [
      {
        heading: 'What Is an Upper GI Endoscopy (Gastroscopy)?',
        paragraphs: [
          'An Upper Gastrointestinal Endoscopy (also known as an esophagogastroduodenoscopy or EGD) is an outpatient diagnostic procedure that allows a specialist gastroenterologist to directly visualize the mucosal lining of the upper digestive tract.',
          'Using a slender, flexible tube fitted with a high-definition video camera and LED illumination, the clinician guides the scope through the mouth, throat, esophagus, stomach, and into the duodenum.'
        ],
        image: '/images/endoscopy-procedure-live-sethi.jpg',
        imageAlt: 'Dr. Sushant Kumar Sethi performing an Upper GI Endoscopy in the endoscopy suite with real-time mucosal visualization on screen',
        imageCaption: 'Dr. Sushant Kumar Sethi performing a diagnostic Upper GI Endoscopy using high-definition video endoscopy with real-time mucosal display.'
      },
      {
        heading: 'What the Gastroenterologist Examines',
        paragraphs: [
          'During the examination, the physician systematically inspects the entire mucosal surface: evaluating the esophageal lining for acid erosion or strictures, examining the gastric fundus, body, and antrum for gastritis or ulcers, and inspecting the duodenal bulb and second part of the duodenum.',
          'Specialized optical imaging filters (such as Narrow Band Imaging) highlight subtle vascular patterns, aiding in the early detection of precancerous dysplastic lesions.'
        ],
        image: '/images/medical/blog3-stomach-parts-cruk.svg',
        imageAlt: 'Anatomical regions of the stomach examined during upper GI endoscopy',
        imageCaption: 'Anatomical regions of the stomach examined during upper GI endoscopy. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'Mucosal Biopsies & H. pylori Testing',
        paragraphs: [
          'If abnormal tissue, inflammation, or ulcers are detected, tiny biopsy forceps are passed through the instrument channel to sample minute tissue fragments. Because the inner lining of the digestive tract lacks somatic pain fibers, taking biopsies is painless.',
          'Biopsies are sent for microscopic histology and Rapid Urease Testing to check for Helicobacter pylori bacteria, evaluate celiac disease enteropathy, or assess Barrett’s esophagus.'
        ],
        image: '/images/medical/blog3-endoscopic-biopsy.jpg',
        imageAlt: 'Endoscopic view illustrating systematic mucosal biopsy sampling in the lower esophagus',
        imageCaption: 'Endoscopic view illustrating systematic mucosal biopsy sampling in the lower esophagus. Source: Samir / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'Potential Discomforts & Risks to Discuss With Your Doctor',
        paragraphs: [
          'While upper GI endoscopy is a routine and safe day-care procedure, all medical investigations carry standard considerations that patients should discuss before providing informed consent.',
          'Common temporary discomforts include a mild sore throat for 24 hours, a feeling of abdominal bloating or fullness from air insufflation, and transient drowsiness if conscious sedation is administered (requiring an adult attendant to accompany you home).',
          'Uncommon and rare complications include minor bleeding at the biopsy site (which almost always stops spontaneously), allergic reactions to sedative medications, aspiration of gastric fluid, or very rarely, a small tear (perforation) in the esophageal or gastric wall.'
        ],
        image: '/images/endoscopy-suite-team-monitor.jpg',
        imageAlt: 'Clinical endoscopy team monitoring live high-definition upper GI imaging during an outpatient endoscopy procedure',
        imageCaption: 'Endoscopy clinical team monitoring real-time upper GI imaging, patient comfort, and procedural safety in the endoscopy suite.'
      }
    ],
    faqs: [
      {
        question: 'How long do I need to fast before endoscopy?',
        answer: 'You must maintain complete fasting (no solid food or milk) for at least 6 to 8 hours prior to the procedure. Clear sips of water may be permitted up to 2 hours before examination unless instructed otherwise.'
      },
      {
        question: 'Will I gag during the procedure?',
        answer: 'A local anesthetic throat spray significantly numbs the gag reflex. Patients who choose gentle conscious sedation typically rest comfortably throughout the test.'
      }
    ]
  },
  {
    slug: 'colonoscopy-screening-guidelines-india',
    title: 'Colonoscopy Screening in India: When to Get Tested, Preparation & Polyp Prevention',
    subtitle: 'Who needs a colonoscopy, split-dose bowel cleansing protocols, polyp removal, and procedure safety considerations.',
    excerpt: 'Who needs a screening or diagnostic colonoscopy, split-dose bowel preparation tips, polyp detection, and safety considerations.',
    category: 'Lower GI & Screening',
    tags: ['Colonoscopy', 'Colorectal Screening', 'Polyp Prevention', 'Lower GI', 'Endoscopy'],
    readingTime: '6 min read',
    publishedAt: '20 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog4-colonoscopy-cruk.svg',
    coverImageAlt: 'Medical diagram showing a flexible colonoscope examining the entire length of the large intestine',
    coverImageCaption: 'Diagram of a diagnostic and screening colonoscopy examination. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Colonoscopy is the gold standard for inspecting the large intestine, terminal ileum, and detecting precancerous polyps.',
      'Average-risk adults should discuss screening beginning at age 45–50, or earlier if family history of colorectal cancer exists.',
      'Split-dose oral bowel preparation produces superior mucosal cleansing and significantly enhances polyp detection rates.',
      'Most small polyps can be safely and painlessly removed during the same procedure (polypectomy).'
    ],
    sections: [
      {
        heading: 'Why Colonoscopy Matters for Digestive & Colon Health',
        paragraphs: [
          'Colonoscopy is a direct visual examination of the entire large intestine (rectum, sigmoid, descending, transverse, ascending colon, and cecum) using a thin, flexible high-definition video scope.',
          'In India, shifting dietary patterns, sedentary lifestyles, and delayed evaluation of rectal bleeding have made early colon evaluation increasingly important—not only for diagnosing colitis or bleeding sources, but also for identifying and removing precancerous polyps before they progress.'
        ]
      },
      {
        heading: 'When Should You Consider a Colonoscopy?',
        paragraphs: [
          'A gastroenterologist may recommend colonoscopy either for preventive screening or to investigate active symptoms.',
          'Preventive Screening: Average-risk adults are generally advised to discuss colorectal screening starting at age 45–50, or earlier (often age 40, or 10 years prior to the youngest affected first-degree relative) if there is a family history of colorectal cancer or advanced polyps.',
          'Diagnostic Evaluation (Do Not Delay Regardless of Age): Persistent or unexplained blood in the stool (bright red or dark maroon); unexplained iron-deficiency anemia; persistent change in bowel habits lasting more than 4–6 weeks; chronic diarrhea, suspected Inflammatory Bowel Disease (IBD), or unexplained weight loss; abnormal findings on a CT scan or positive stool occult blood (FIT) test.'
        ]
      },
      {
        heading: 'Identifying and Removing Polyps Early',
        paragraphs: [
          'Most colorectal cancers develop slowly over several years from small mucosal growths called adenomatous polyps.',
          'During a colonoscopy, if a polyp is identified, it can often be removed during the same sitting (polypectomy) using snare cautery and sent for microscopic pathology analysis to confirm complete excision.'
        ],
        image: '/images/medical/blog4-colonic-polyp.jpg',
        imageAlt: 'Real colonoscopic photograph of a colonic polyp detected during examination',
        imageCaption: 'Real colonoscopic photograph of a benign-appearing colonic polyp detected during examination. Source: Wikimedia Commons.'
      },
      {
        heading: 'Endoscopic Resection & Mucosal Preservation',
        paragraphs: [
          'Advanced endoscopic techniques allow localized resection of flat or sessile lesions without requiring external abdominal surgery.',
          'Periodic surveillance colonoscopy is scheduled based on the number, size, and histology of removed polyps.'
        ],
        image: '/images/medical/blog4-bowel-local-resection.svg',
        imageAlt: 'Diagram illustrating localized removal of an early-stage mucosal lesion in the bowel',
        imageCaption: 'Diagram illustrating localized removal of an early-stage mucosal lesion in the bowel. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'How to Prepare for a Colonoscopy & Potential Risks',
        paragraphs: [
          'Preparation requires following a low-residue diet for 1 to 2 days prior (avoiding seeds, nuts, raw salads, and heavy fibrous skins) and completing a prescribed split-dose polyethylene glycol (PEG) cleansing solution.',
          'Diagnostic colonoscopy is routinely performed as a day-care procedure under mild conscious sedation. Common temporary effects include mild abdominal bloating or gas cramping. Rare risks include post-polypectomy bleeding, adverse reaction to sedation, or bowel wall perforation.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How long does a colonoscopy take?',
        answer: 'The examination typically takes 20 to 40 minutes, with additional recovery time if conscious sedation is used.'
      },
      {
        question: 'Can I resume normal food the same day?',
        answer: 'Most patients start with light liquids and soft meals after recovery, unless a large polyp was removed and specific dietary precautions are advised.'
      }
    ]
  },
  {
    slug: 'irritable-bowel-syndrome-diet-lifestyle',
    title: 'Irritable Bowel Syndrome (IBS): Gut-Brain Axis, Indian Diet Adjustments & Long-Term Care',
    subtitle: 'Practical guidance on IBS subtypes, adapting low-FODMAP principles for Indian meals, stress modulation, and red-flag symptoms.',
    excerpt: 'Practical guidance on IBS subtypes, adapting low-FODMAP principles for Indian meals, stress modulation, and red-flag symptoms that require testing.',
    category: 'Functional GI',
    tags: ['IBS', 'Gut-Brain Axis', 'Diet', 'FODMAP', 'Functional GI'],
    readingTime: '6 min read',
    publishedAt: '15 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog5-adult-digestive-system.png',
    coverImageAlt: 'Anatomical illustration of the complete adult gastrointestinal tract from esophagus to rectum',
    coverImageCaption: 'Overview of the adult human digestive tract. Source: BruceBlaus / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'IBS is a common disorder of gut-brain interaction, classified into IBS-D, IBS-C, and IBS-M subtypes.',
      'Visceral hypersensitivity causes normal intestinal gas or contractions to register as sharp pain or urgency.',
      'Tailoring low-FODMAP principles for traditional Indian meals helps identify personal food triggers without nutritional deficiency.',
      'Always consult a gastroenterologist to exclude red-flag organic pathology (such as bleeding, fever, or weight loss).'
    ],
    sections: [
      {
        heading: 'What Is Irritable Bowel Syndrome (IBS)?',
        paragraphs: [
          'Irritable Bowel Syndrome (IBS) is a common disorder of gut-brain interaction characterized by recurrent abdominal pain or cramping linked to changes in bowel frequency or stool form.',
          'Unlike Inflammatory Bowel Disease (IBD), IBS does not cause visible ulceration or structural damage to the intestinal lining, yet it can significantly affect daily comfort, work productivity, and sleep. Clinicians classify IBS into subtypes based on predominant stool patterns: IBS-D (Diarrhea-predominant), IBS-C (Constipation-predominant), and IBS-M (Mixed alternating constipation and diarrhea).'
        ]
      },
      {
        heading: 'The Gut-Brain Axis: Why Stress & Diet Interact',
        paragraphs: [
          'The digestive tract contains an intricate network of nerves (the enteric nervous system) that communicates continuously with the brain.',
          'In people with IBS, heightened visceral sensitivity means normal intestinal gas or contractions can register as sharp pain or urgency. Prior gastrointestinal infections ("post-infectious IBS"), microbiome shifts, poor sleep, and psychological stress can amplify these signals.'
        ],
        image: '/images/medical/blog5-ibs-gut-brain-factors.jpg',
        imageAlt: 'Scientific diagram of central nervous system (CNS), enteric nervous system (ENS), microbiota, and dietary factors in IBS',
        imageCaption: 'Scientific diagram of central nervous system (CNS), enteric nervous system (ENS), microbiota, and dietary factors in IBS. Source: Henstrom & D\'Amato / PMC4752571 via Wikimedia Commons (CC BY 4.0).'
      },
      {
        heading: 'Practical Indian Dietary Adjustments for IBS',
        paragraphs: [
          'A structured, short-term low-FODMAP elimination and reintroduction approach—guided by a doctor or clinical dietitian—often helps identify personal food triggers without causing nutritional deficiency.',
          'Common Indian high-FODMAP triggers to evaluate carefully: excess raw onion and garlic, large portions of rajma/chole/urad dal, milk in lactose-intolerant individuals, wheat-heavy meals, apples, mangoes, and artificial sweeteners.',
          'Generally better-tolerated Indian staples: plain rice, idli/dosa in moderate portions, moong dal (well-cooked), curd/buttermilk, firm banana, carrot, cucumber, bottle gourd (lauki), and ginger/jeera infusions. Soluble fiber (such as isabgol / psyllium husk) is often beneficial when introduced gradually with plenty of water.'
        ],
        image: '/images/medical/blog5-large-intestine-openstax.jpg',
        imageAlt: 'Detailed anatomy of the colon and haustra involved in stool transit and water absorption',
        imageCaption: 'Detailed anatomy of the colon and haustra involved in stool transit and water absorption. Source: OpenStax College / Wikimedia Commons (CC BY 3.0).'
      },
      {
        heading: 'Red-Flag Symptoms: When It Is NOT Just IBS',
        paragraphs: [
          'IBS is a clinical diagnosis that requires excluding organic disease.',
          'Seek prompt gastroenterology evaluation if you notice: symptom onset after age 45–50; blood in stool or black tarry stools; unintentional weight loss or persistent fever; diarrhea that wakes you up from sleep at night; or anemia or a family history of colon cancer, IBD, or celiac disease.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does IBS increase my risk of colorectal cancer?',
        answer: 'No. IBS is a functional gut-brain disorder and does not cause intestinal inflammation, dysplasia, or increase colorectal cancer risk.'
      },
      {
        question: 'Can medications help with IBS pain?',
        answer: 'Yes. Antispasmodics, targeted motility agents, and low-dose gut-directed neuromodulators can substantially reduce pain and normalize bowel habits under specialist supervision.'
      }
    ]
  },
  {
    slug: 'acute-chronic-pancreatitis-management',
    title: 'Acute & Chronic Pancreatitis: Warning Signs, Causes & Evidence-Based Management',
    subtitle: 'Recognizing severe abdominal pain, gallstone triggers, in-hospital acute care, and long-term enzyme management.',
    excerpt: 'Recognizing severe upper abdominal pain, gallstone and alcohol-related triggers, hospital care for acute attacks, and enzyme replacement in chronic disease.',
    category: 'Pancreas',
    tags: ['Pancreas', 'Pancreatitis', 'Gallstones', 'Emergency Care', 'Enzymes'],
    readingTime: '6 min read',
    publishedAt: '08 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog6-pancreas-position-cruk.svg',
    coverImageAlt: 'Medical diagram illustrating the position of the pancreas in relation to the liver, gallbladder, bile duct, and duodenum',
    coverImageCaption: 'Diagram showing the retroperitoneal position of the pancreas behind the stomach. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Acute pancreatitis is a medical emergency requiring urgent in-hospital fluid resuscitation and monitoring.',
      'Gallstones and heavy alcohol use are the two leading causes of acute pancreatic inflammation.',
      'Severe upper abdominal pain radiating to the back accompanied by nausea or fever demands immediate emergency care.',
      'Chronic pancreatitis requires Pancreatic Enzyme Replacement Therapy (PERT), diabetes control, and strict alcohol/smoking cessation.'
    ],
    sections: [
      {
        heading: 'Understanding the Pancreas and Pancreatitis',
        paragraphs: [
          'The pancreas sits deep in the upper abdomen behind the stomach and performs two vital roles: producing digestive enzymes (exocrine function) to break down fats, proteins, and carbohydrates, and secreting insulin and glucagon (endocrine function) to regulate blood sugar.',
          'Pancreatitis occurs when digestive enzymes activate prematurely inside the pancreas itself, causing inflammation and tissue autodigestion.'
        ]
      },
      {
        heading: 'Common Causes in Clinical Practice',
        paragraphs: [
          'Because the common bile duct and the main pancreatic duct share an exit into the duodenum, biliary and metabolic factors are leading triggers.',
          'Gallstones: A small stone migrating out of the gallbladder can temporarily block the pancreatic duct opening, triggering acute pancreatitis.',
          'Alcohol consumption: Heavy or sustained alcohol intake is a major cause of both acute flares and progression to chronic pancreatitis.',
          'Other clinically important causes: severely elevated blood triglycerides (>500–1000 mg/dL), certain medications, autoimmune pancreatitis, structural duct anomalies, smoking, and genetic predisposition.'
        ],
        image: '/images/medical/blog6-accessory-organs-openstax.jpg',
        imageAlt: 'Anatomical relationship between the liver, gallbladder, common bile duct, and pancreatic duct entering the duodenum',
        imageCaption: 'Anatomical relationship between the liver, gallbladder, common bile duct, and pancreatic duct entering the duodenum. Source: OpenStax College / Wikimedia Commons (CC BY 3.0).'
      },
      {
        heading: 'Emergency Warning Signs of Acute Pancreatitis',
        paragraphs: [
          'Acute pancreatitis is a medical emergency requiring immediate hospital evaluation. Go to an emergency department promptly if you experience:',
          'Sudden, severe upper abdominal pain that often radiates straight through to the back; persistent nausea and vomiting with inability to keep fluids down; fever, rapid heartbeat, abdominal swelling, or yellowing of the eyes (jaundice); or dizziness, confusion, or shortness of breath.'
        ],
        callout: {
          type: 'warning',
          title: 'Immediate Emergency Care Required',
          text: 'Never attempt home remedies or wait for an outpatient appointment with severe, unrelenting upper abdominal pain radiating to the back. Seek nearest emergency hospital care.'
        }
      },
      {
        heading: 'How Acute vs. Chronic Pancreatitis Are Managed',
        paragraphs: [
          'Acute Pancreatitis: Managed in the hospital with carefully monitored intravenous fluids, pain control, early nutritional support once tolerated, and targeted treatment of the underlying cause (such as ERCP if there is an impacted bile duct stone with cholangitis, or planned gallbladder surgery once inflammation settles).',
          'Chronic Pancreatitis: Long-standing inflammation can gradually cause duct scarring, calcifications, chronic pain, fat malabsorption (oily, foul-smelling stools), weight loss, and pancreatogenic diabetes (Type 3c). Long-term care includes strict alcohol and tobacco cessation, small low-fat balanced meals, Pancreatic Enzyme Replacement Therapy (PERT) taken with meals, fat-soluble vitamin monitoring, diabetes care, and endoscopic or surgical duct drainage when strictures or stones cause obstruction.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can gallstone pancreatitis happen again?',
        answer: 'Yes. Unless the underlying gallbladder stones are removed surgically (cholecystectomy), the risk of recurrent attacks remains high once the acute inflammation subsides.'
      },
      {
        question: 'What is PERT therapy for chronic pancreatitis?',
        answer: 'Pancreatic Enzyme Replacement Therapy consists of enteric-coated capsules containing lipase, protease, and amylase taken with meals to ensure proper digestion and prevent nutrient malabsorption.'
      }
    ]
  },
  {
    slug: 'gallstones-bile-duct-stones-and-ercp',
    title: 'Gallstones, Bile Duct Stones & ERCP: Symptoms, Diagnosis & Therapeutic Endoscopy',
    subtitle: 'How stones move from the gallbladder into the common bile duct, signs of obstructive jaundice, and how ERCP clears blockages.',
    excerpt: 'How stones move from the gallbladder into the common bile duct, warning signs of obstructive jaundice, and how ERCP clears blockages safely.',
    category: 'Biliary & ERCP',
    tags: ['Gallstones', 'Bile Duct', 'ERCP', 'Jaundice', 'Therapeutic Endoscopy'],
    readingTime: '6 min read',
    publishedAt: '22 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog7-gallstones-blausen.png',
    coverImageAlt: 'Medical illustration showing gallstones inside the gallbladder and obstructing the bile duct',
    coverImageCaption: 'Anatomical illustration of gallstones (cholelithiasis) inside the gallbladder and biliary ducts. Source: BruceBlaus / Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Gallstones in the gallbladder can migrate into the common bile duct, obstructing bile flow and causing jaundice.',
      'Signs of common bile duct obstruction include tea-colored urine, clay-colored stools, yellowing eyes, and right upper pain.',
      'Therapeutic ERCP allows endoscopic removal of ductal stones and stent placement without open abdominal surgery.',
      'Following ERCP stone clearance, laparoscopic gallbladder removal is typically planned to prevent recurrence.'
    ],
    sections: [
      {
        heading: 'Gallstones vs. Common Bile Duct Stones',
        paragraphs: [
          'Gallstones are hardened deposits of cholesterol or bile pigment that form inside the gallbladder. Many gallstones remain silent and are discovered incidentally on an abdominal ultrasound.',
          'However, if a stone blocks the outlet of the gallbladder, it causes biliary colic (sharp right upper abdominal pain, often after a fatty meal) or gallbladder inflammation (cholecystitis). When a stone slips out of the gallbladder and lodges in the common bile duct (choledocholithiasis), it blocks bile flow from the liver to the intestine.',
          'This requires timely gastroenterology evaluation because blocked bile can lead to obstructive jaundice, acute cholangitis (a serious bile duct infection), or gallstone pancreatitis.'
        ]
      },
      {
        heading: 'Warning Symptoms That Need Prompt Evaluation',
        paragraphs: [
          'Key warning signs of common bile duct involvement include:',
          'Intense right upper abdominal or central upper stomach pain lasting more than 30 minutes; yellowing of the eyes or skin (jaundice) accompanied by dark tea-colored urine and pale stools; fever with chills and shivering alongside abdominal pain (a sign of possible cholangitis — seek urgent medical care); and persistent nausea, vomiting, or skin itching.'
        ]
      },
      {
        heading: 'How Therapeutic ERCP Clears Bile Duct Stones',
        paragraphs: [
          'ERCP (Endoscopic Retrograde Cholangiopancreatography) is a specialized therapeutic endoscopic procedure performed under fluoroscopic (X-ray) guidance and conscious sedation:',
          'A specialized side-viewing duodenoscope is passed through the mouth into the duodenum where the bile duct opens. Contrast dye is gently injected under fluoroscopy to map the biliary tree and locate the stone or narrowing.',
          'A small controlled incision (sphincterotomy) is made at the duct exit so the stone can be safely extracted into the intestine using a tiny balloon catheter or wire basket. If stricture or infection is present, a temporary biliary stent is placed to maintain drainage.'
        ],
        image: '/images/medical/blog7-ercp-procedure-cruk.svg',
        imageAlt: 'Detailed diagram of Endoscopic Retrograde Cholangiopancreatography (ERCP) accessing the bile and pancreatic ducts',
        imageCaption: 'Detailed diagram of Endoscopic Retrograde Cholangiopancreatography (ERCP) accessing the bile and pancreatic ducts. Source: Cancer Research UK / Wikimedia Commons (CC BY-SA 4.0).'
      },
      {
        heading: 'Procedure Risks & Follow-Up Planning',
        paragraphs: [
          'ERCP is a specialized therapeutic intervention rather than a simple diagnostic test. Your specialist will discuss its benefits and potential risks prior to consent—including post-ERCP pancreatitis (the most common complication), bleeding after sphincterotomy, infection (cholangitis), and rare duct or duodenal perforation.',
          'After bile duct stones are cleared via ERCP, doctors typically discuss subsequent laparoscopic gallbladder removal (cholecystectomy) with a surgeon to prevent future stone migration.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does ERCP remove the gallbladder?',
        answer: 'No. ERCP clears stones and relieves blockages in the bile duct. Gallbladder removal (cholecystectomy) is performed separately by a surgeon to prevent future stones.'
      },
      {
        question: 'How soon can jaundice clear after ERCP?',
        answer: 'Once bile duct drainage is re-established, bilirubin levels typically begin decreasing within 24 to 48 hours, with yellowing of the eyes and skin resolving over several days.'
      }
    ]
  },
  {
    slug: 'ulcerative-colitis-and-ibd-care-guide',
    title: 'Ulcerative Colitis & Inflammatory Bowel Disease (IBD): Diagnosis, Classification & Remission Care',
    subtitle: 'Understanding proctitis vs. pancolitis, colonoscopic biopsy confirmation, modern maintenance therapies, and cancer surveillance.',
    excerpt: 'Understanding proctitis vs. pancolitis, colonoscopic biopsy confirmation, modern maintenance therapies, and colon cancer surveillance in long-standing IBD.',
    category: 'IBD Care',
    tags: ['Ulcerative Colitis', 'IBD', 'Colonoscopy', 'Biopsy', 'Remission Care'],
    readingTime: '7 min read',
    publishedAt: '25 November 2026',
    updatedAt: '30 November 2026',
    author: defaultAuthor,
    coverImage: '/images/medical/blog8-colitis-classification.jpg',
    coverImageAlt: 'Color-coded anatomical diagram showing proctitis, left-sided colitis, and pancolitis patterns in ulcerative colitis',
    coverImageCaption: 'Montreal classification of ulcerative colitis extent: proctitis, left-sided colitis, and extensive/pancolitis. Source: Wikimedia Commons (CC BY-SA 4.0).',
    keyTakeaways: [
      'Ulcerative colitis causes continuous mucosal inflammation of the colon and rectum, distinct from patchy transmural Crohn’s disease.',
      'Diagnosis requires excluding infectious mimics through stool tests, inflammatory markers, and ileocolonoscopy with biopsies.',
      'Modern IBD treatment targets both clinical symptom relief and endoscopic mucosal healing to prevent disease progression.',
      'Never stop maintenance therapy (such as 5-ASA or biologics) abruptly, even during extended periods of feeling well.'
    ],
    sections: [
      {
        heading: 'What Is Ulcerative Colitis?',
        paragraphs: [
          'Ulcerative Colitis (UC) is a chronic form of Inflammatory Bowel Disease (IBD) in which an overactive immune response causes continuous inflammation and superficial ulcers in the inner mucosal lining of the large intestine (colon and rectum).',
          'Unlike Crohn\'s disease—which can affect any segment of the digestive tract in patchy areas—ulcerative colitis begins in the rectum and extends upward in a continuous pattern. Doctors classify UC by how much of the colon is involved (Montreal Classification): Ulcerative Proctitis (limited to the rectum), Left-Sided Colitis (extends up to the splenic flexure), and Extensive Colitis / Pancolitis (involves most or all of the colon).'
        ]
      },
      {
        heading: 'Common Symptoms & Flare Warning Signs',
        paragraphs: [
          'Frequent loose stools mixed with blood and mucus; urgent need to pass stools (tenesmus) or waking at night to use the restroom; and lower abdominal cramping, fatigue, and iron-deficiency anemia.',
          'Seek urgent hospital assessment if you pass more than 6 bloody stools per day, develop fever, rapid heart rate, severe abdominal distension, or marked weakness (possible acute severe colitis).'
        ]
      },
      {
        heading: 'How Ulcerative Colitis Is Confirmed: Colonoscopy & Biopsy',
        paragraphs: [
          'Because infectious colitis (such as amoebiasis, bacterial dysentery, or intestinal tuberculosis in India) can mimic IBD, accurate diagnosis requires stool infection testing, inflammatory markers (such as CRP and fecal calprotectin), and ileocolonoscopy with mucosal biopsies.',
          'Endoscopy allows direct visualization of mucosal erythema, loss of vascular pattern, friability, and ulcerations.'
        ],
        image: '/images/medical/blog8-colitis-endoscopy.jpg',
        imageAlt: 'Real endoscopic photograph illustrating mucosal inflammation and ulceration in inflammatory bowel disease',
        imageCaption: 'Real endoscopic photograph illustrating mucosal inflammation and ulceration in inflammatory bowel disease. Source: Samir / Wikimedia Commons (CC BY-SA 3.0).'
      },
      {
        heading: 'Histopathology Biopsy & Crypt Architecture',
        paragraphs: [
          'Microscopic examination of mucosal biopsies demonstrates crypt architectural distortion, crypt abscesses, and lamina propria plasmacytosis that definitively confirm chronic idiopathic IBD.',
          'Histology also rules out granulomas (which would suggest Crohn’s disease or tuberculosis) and dysplasia.'
        ],
        image: '/images/medical/blog8-colitis-biopsy-histology.jpg',
        imageAlt: 'Microscopic histopathology (H&E stain) of an endoscopic biopsy in active ulcerative colitis',
        imageCaption: 'Microscopic histopathology (H&E stain) of an endoscopic biopsy in active ulcerative colitis. Source: KGH / Wikimedia Commons (CC BY-SA 3.0).'
      },
      {
        heading: 'Modern Treatment Goals: Symptom Control & Mucosal Healing',
        paragraphs: [
          'While ulcerative colitis is a long-term condition without a single permanent cure, structured medical therapy helps most patients achieve sustained clinical and endoscopic remission:',
          '5-ASA Medications (Mesalamine): First-line oral and/or topical (suppository/enema) maintenance therapy for mild-to-moderate disease.',
          'Short-Term Corticosteroids: Used strictly to calm acute flares—not as long-term maintenance due to side effects.',
          'Immunomodulators, Biologics & Small-Molecule Therapies: Considered for moderate-to-severe or steroid-dependent disease after screening for latent infections (including tuberculosis and hepatitis B).',
          'Important Caution: Never stop maintenance medication abruptly once symptoms improve; consistent adherence significantly reduces flare frequency.'
        ]
      },
      {
        heading: 'Long-Term Surveillance & Healthy Living With IBD',
        paragraphs: [
          'Patients with extensive ulcerative colitis lasting 8–10 years or longer are advised to undergo periodic surveillance colonoscopy to monitor for microscopic dysplasia.',
          'Maintaining balanced nutrition, correcting iron and vitamin D/B12 deficiencies, keeping vaccinations up to date, and attending regular gastroenterology follow-ups support a full, active life.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I stop taking mesalamine once bleeding stops?',
        answer: 'No. Stopping maintenance medication is the most common cause of symptom relapse. Maintenance therapy prevents recurrent flares and reduces long-term cancer risk.'
      },
      {
        question: 'Is surgery ever necessary for ulcerative colitis?',
        answer: 'Surgery (proctocolectomy) is considered when medical therapy cannot control severe acute colitis or if precancerous dysplasia is detected on surveillance biopsies.'
      }
    ]
  }
];
