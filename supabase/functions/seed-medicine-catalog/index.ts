import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Use service role for privileged inserts (bypass RLS for seeding)
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
);

const DATA_TSV = `S.No	Disease	Type	Medicine 1 (Indian Brand)	Dosage 1	Frequency 1	Duration 1	Description 1	Side Effects 1	Precautions 1	Medicine 2 (Indian Brand)	Dosage 2	Frequency 2	Duration 2	Description 2	Side Effects 2	Precautions 2
1	Hypertension	Cardiovascular	Telma 40 (Telmisartan)	40mg	Once daily	Long-term	ARB antihypertensive	Dizziness, headache	Monitor BP regularly	Amlodac 5 (Amlodipine)	5mg	Once daily	Long-term	Calcium channel blocker	Ankle swelling, fatigue	Avoid grapefruit
2	Diabetes Type 2	Endocrine	Glycomet 500 (Metformin)	500mg	Twice daily	Long-term	Biguanide antidiabetic	GI upset, lactic acidosis	Monitor kidney function	Amaryl 2 (Glimepiride)	2mg	Once daily	Long-term	Sulfonylurea	Hypoglycemia, weight gain	Monitor blood sugar
3	Asthma	Respiratory	Asthalin HFA (Salbutamol)	100mcg	2 puffs as needed	As required	Beta-2 agonist bronchodilator	Tremor, palpitations	Rinse mouth after use	Budecort 200 (Budesonide)	200mcg	Twice daily	Long-term	Inhaled corticosteroid	Oral thrush, hoarseness	Regular monitoring
4	Depression	Psychiatric	Prodep 20 (Fluoxetine)	20mg	Once daily	6-12 months	SSRI antidepressant	Nausea, insomnia	Monitor for suicidal thoughts	Nexito 10 (Escitalopram)	10mg	Once daily	6-12 months	SSRI antidepressant	Sexual dysfunction, drowsiness	Gradual discontinuation
5	Gastritis	Gastrointestinal	Pantop 40 (Pantoprazole)	40mg	Once daily	4-8 weeks	Proton pump inhibitor	Headache, diarrhea	Long-term use caution	Ranitac 150 (Ranitidine)	150mg	Twice daily	2-4 weeks	H2 receptor antagonist	Drowsiness, confusion	Check for interactions
6	Arthritis	Musculoskeletal	Voveran 50 (Diclofenac)	50mg	Twice daily	Short-term	NSAID anti-inflammatory	GI bleeding, kidney damage	Take with food	Nucoxia 90 (Etoricoxib)	90mg	Once daily	Short-term	COX-2 selective NSAID	Cardiovascular risk	Monitor BP
7	Migraine	Neurological	Sibelium 10 (Flunarizine)	10mg	Once daily	3-6 months	Calcium channel blocker	Weight gain, drowsiness	Monitor liver function	Rizact 10 (Rizatriptan)	10mg	As needed	Single dose	Triptan antimigraine	Chest tightness, dizziness	Avoid in cardiac disease
8	Epilepsy	Neurological	Epsolin 100 (Phenytoin)	100mg	Twice daily	Long-term	Anticonvulsant	Gum hyperplasia, ataxia	Regular blood monitoring	Levera 500 (Levetiracetam)	500mg	Twice daily	Long-term	Anticonvulsant	Behavioral changes, drowsiness	Monitor mood changes
9	Thyroid (Hypothyroid)	Endocrine	Thyronorm 50 (Levothyroxine)	50mcg	Once daily	Long-term	Thyroid hormone replacement	Palpitations, anxiety	Take on empty stomach	Eltroxin 100 (Levothyroxine)	100mcg	Once daily	Long-term	Thyroid hormone	Insomnia, weight loss	Morning dosing
10	Anxiety	Psychiatric	Alprazolam 0.25 (Alprax)	0.25mg	Twice daily	2-4 weeks	Benzodiazepine anxiolytic	Sedation, dependence	Gradual tapering	Etizola 0.5 (Etizolam)	0.5mg	Twice daily	2-4 weeks	Anxiolytic	Drowsiness, memory issues	Avoid alcohol
11	COPD	Respiratory	Tiotropium 18 (Spiriva)	18mcg	Once daily	Long-term	Long-acting anticholinergic	Dry mouth, constipation	Proper inhaler technique	Formoterol 12 (Foracort)	12mcg	Twice daily	Long-term	Long-acting beta agonist	Tremor, headache	Monitor heart rate
12	Tuberculosis	Infectious	Rifampicin 450 (Rimcure)	450mg	Once daily	6 months	Anti-TB antibiotic	Orange urine, hepatitis	Monitor liver function	Isoniazid 300 (INH)	300mg	Once daily	6 months	Anti-TB drug	Peripheral neuropathy	Give with B6 vitamin
13	Pneumonia	Infectious	Augmentin 625 (Amoxyclav)	625mg	Twice daily	7-10 days	Beta-lactam antibiotic	Diarrhea, allergic reactions	Check penicillin allergy	Azithromycin 500 (Zithromax)	500mg	Once daily	3-5 days	Macrolide antibiotic	GI upset, QT prolongation	Monitor ECG
14	UTI	Infectious	Norflox 400 (Norfloxacin)	400mg	Twice daily	7 days	Fluoroquinolone antibiotic	Nausea, CNS effects	Avoid in pregnancy	Nitrofurantoin 100 (Furadantin)	100mg	Four times daily	5-7 days	Urinary antiseptic	Pulmonary toxicity	Monitor lung function
15	Malaria	Parasitic	Lariago 250 (Chloroquine)	250mg	Weekly	Prophylaxis	Antimalarial	Retinal toxicity, nausea	Eye examination	Malarone (Atovaquone)	250mg	Once daily	3 days	Antimalarial combination	Headache, nausea	Take with food
16	Hepatitis B	Viral	Heptavir 100 (Lamivudine)	100mg	Once daily	Long-term	Nucleoside analog	Fatigue, headache	Monitor viral load	Tenofovir 300 (Tenvir)	300mg	Once daily	Long-term	Nucleotide analog	Kidney toxicity	Monitor renal function
17	Heart Failure	Cardiovascular	Cardace 2.5 (Ramipril)	2.5mg	Twice daily	Long-term	ACE inhibitor	Dry cough, hyperkalemia	Monitor potassium	Carvedilol 6.25 (Carloc)	6.25mg	Twice daily	Long-term	Beta blocker	Fatigue, bradycardia	Monitor heart rate
18	Angina	Cardiovascular	Sorbitrate 10 (Isosorbide)	10mg	Three times daily	Long-term	Nitrate vasodilator	Headache, hypotension	Nitrate-free interval	Atenolol 50 (Tenormin)	50mg	Once daily	Long-term	Beta blocker	Cold extremities	Monitor BP
19	Stroke Prevention	Cardiovascular	Ecosprin 75 (Aspirin)	75mg	Once daily	Long-term	Antiplatelet agent	GI bleeding, tinnitus	Monitor for bleeding	Clopivas 75 (Clopidogrel)	75mg	Once daily	Long-term	Antiplatelet	Bleeding, rash	Check platelet count
20	Cholesterol	Cardiovascular	Atorlip 20 (Atorvastatin)	20mg	Once daily	Long-term	HMG-CoA reductase inhibitor	Muscle pain, liver toxicity	Monitor liver enzymes	Rosuvas 10 (Rosuvastatin)	10mg	Once daily	Long-term	Statin	Myalgia, diabetes risk	Check muscle enzymes
21	Osteoporosis	Musculoskeletal	Calcirol 0.25 (Calcitriol)	0.25mcg	Twice daily	Long-term	Active vitamin D	Hypercalcemia	Monitor calcium levels	Fosamax 70 (Alendronate)	70mg	Once weekly	Long-term	Bisphosphonate	Esophageal irritation	Take upright
22	Gout	Metabolic	Zyloric 100 (Allopurinol)	100mg	Once daily	Long-term	Xanthine oxidase inhibitor	Rash, hepatotoxicity	Monitor uric acid	Colchicine 0.6 (Colchicine)	0.6mg	Twice daily	Short-term	Anti-inflammatory	Diarrhea, nausea	Reduce in renal disease
23	Insomnia	Sleep Disorder	Zolfresh 10 (Zolpidem)	10mg	At bedtime	Short-term	Non-benzodiazepine hypnotic	Daytime drowsiness	Avoid long-term use	Etilaam 1 (Etizolam)	1mg	At bedtime	Short-term	Anxiolytic hypnotic	Memory impairment	Gradual withdrawal
24	ADHD	Psychiatric	Methylphenidate 10 (Ritalin)	10mg	Twice daily	Long-term	CNS stimulant	Appetite suppression, insomnia	Monitor growth in children	Atomoxetine 25 (Attentrol)	25mg	Once daily	Long-term	Non-stimulant ADHD drug	Nausea, drowsiness	Monitor liver function
25	Schizophrenia	Psychiatric	Risnia 2 (Risperidone)	2mg	Twice daily	Long-term	Atypical antipsychotic	Weight gain, EPS	Monitor metabolic parameters	Oleanz 10 (Olanzapine)	10mg	Once daily	Long-term	Atypical antipsychotic	Sedation, diabetes risk	Regular monitoring
26	Bipolar Disorder	Psychiatric	Lithosun 300 (Lithium)	300mg	Twice daily	Long-term	Mood stabilizer	Tremor, polyuria	Monitor lithium levels	Divalproex 500 (Valproate)	500mg	Twice daily	Long-term	Mood stabilizer	Hair loss, weight gain	Monitor liver function
27	Parkinson's Disease	Neurological	Syndopa 110 (Levodopa)	110mg	Three times daily	Long-term	Dopamine precursor	Dyskinesia, nausea	Monitor for motor fluctuations	Pramipex 0.25 (Pramipexole)	0.25mg	Three times daily	Long-term	Dopamine agonist	Hallucinations, edema	Start low, titrate
28	Alzheimer's Disease	Neurological	Donecept 5 (Donepezil)	5mg	Once daily	Long-term	Cholinesterase inhibitor	Nausea, diarrhea	Monitor cardiac function	Memantine 10 (Memantine)	10mg	Twice daily	Long-term	NMDA receptor antagonist	Dizziness, confusion	Titrate dose slowly
29	Multiple Sclerosis	Autoimmune	Interferon Beta 1a	30mcg	Once weekly	Long-term	Immunomodulator	Flu-like symptoms	Monitor liver function	Gilenya 0.5 (Fingolimod)	0.5mg	Once daily	Long-term	Sphingosine-1 receptor modulator	Bradycardia, infections	Cardiac monitoring
30	Rheumatoid Arthritis	Autoimmune	Hcqs 200 (Hydroxychloroquine)	200mg	Twice daily	Long-term	Disease-modifying drug	Retinal toxicity	Regular eye exams	Methotrexate 10 (MTX)	10mg	Once weekly	Long-term	Immunosuppressant	Bone marrow suppression	Monitor blood counts
31	Psoriasis	Dermatological	Methotrexate 7.5	7.5mg	Once weekly	Long-term	Immunosuppressant	Hepatotoxicity	Folic acid supplementation	Acitretin 25 (Aceret)	25mg	Once daily	Long-term	Retinoid	Dry skin, hair loss	Avoid pregnancy
32	Eczema	Dermatological	Atarax 25 (Hydroxyzine)	25mg	Three times daily	Short-term	Antihistamine	Drowsiness, dry mouth	Avoid driving	Elocon (Mometasone)	Apply twice daily	Topical	2-4 weeks	Topical steroid	Skin atrophy	Avoid long-term use
33	Acne	Dermatological	Sotret 20 (Isotretinoin)	20mg	Once daily	4-6 months	Retinoid	Dry skin, teratogenicity	Contraception mandatory	Clindamycin gel	Apply twice daily	Topical	6-8 weeks	Topical antibiotic	Local irritation	Avoid sun exposure
34	Fungal Infection	Dermatological	Itraconazole 100 (Sporanox)	100mg	Once daily	2-4 weeks	Antifungal	Hepatotoxicity	Monitor liver enzymes	Fluconazole 150 (Diflucan)	150mg	Once weekly	2-4 weeks	Antifungal	Nausea, headache	Check drug interactions
35	Glaucoma	Ophthalmological	Timolol 0.5%	1 drop	Twice daily	Long-term	Beta blocker eye drops	Bradycardia, bronchospasm	Avoid in asthma	Latanoprost 0.005%	1 drop	Once daily	Long-term	Prostaglandin analog	Iris pigmentation	Evening dosing
36	Conjunctivitis	Ophthalmological	Moxifloxacin 0.5%	1 drop	Three times daily	7 days	Antibiotic eye drops	Local irritation	Complete course	Prednisolone 1%	1 drop	Four times daily	5-7 days	Steroid eye drops	Increased IOP	Monitor eye pressure
37	Otitis Media	ENT	Amoxicillin 500	500mg	Three times daily	10 days	Beta-lactam antibiotic	Diarrhea, rash	Complete course	Cefixime 200	200mg	Twice daily	7-10 days	Cephalosporin	GI upset	Check allergy history
38	Sinusitis	ENT	Augmentin 1000	1000mg	Twice daily	10-14 days	Broad-spectrum antibiotic	Diarrhea, candidiasis	Probiotics recommended	Moxifloxacin 400	400mg	Once daily	7-10 days	Fluoroquinolone	Tendon rupture	Avoid in children
39	Tonsillitis	ENT	Azithromycin 250	250mg	Once daily	5 days	Macrolide antibiotic	GI upset	Take with food	Cephalexin 500	500mg	Four times daily	10 days	Cephalosporin	Allergic reactions	Check penicillin allergy
40	Peptic Ulcer	Gastrointestinal	Omeprazole 20	20mg	Twice daily	4-8 weeks	Proton pump inhibitor	Headache, diarrhea	Monitor bone density	Clarithromycin 500	500mg	Twice daily	7-14 days	Macrolide antibiotic	Taste disturbance	H. pylori eradication
41	IBS	Gastrointestinal	Mebeverine 135	135mg	Three times daily	Long-term	Antispasmodic	Dizziness	Take before meals	Loperamide 2	2mg	After loose stool	As needed	Antidiarrheal	Constipation	Maximum 16mg/day
42	GERD	Gastrointestinal	Rabeprazole 20	20mg	Once daily	4-8 weeks	Proton pump inhibitor	Headache, nausea	Morning dosing	Domperidone 10	10mg	Three times daily	Short-term	Prokinetic agent	Cardiac arrhythmia	ECG monitoring
43	Constipation	Gastrointestinal	Lactulose 15ml	15ml	Twice daily	Short-term	Osmotic laxative	Bloating, cramps	Adequate fluid intake	Bisacodyl 5	5mg	At bedtime	Short-term	Stimulant laxative	Electrolyte imbalance	Avoid prolonged use
44	Hemorrhoids	Gastrointestinal	Daflon 500	500mg	Twice daily	2-3 months	Venotonic	Nausea, headache	High fiber diet	Lidocaine gel	Apply twice daily	Topical	1-2 weeks	Local anesthetic	Sensitization	Clean application
45	Hepatitis C	Viral	Sofosbuvir 400	400mg	Once daily	12 weeks	DAA antiviral	Fatigue, headache	Monitor viral load	Daclatasvir 60	60mg	Once daily	12 weeks	DAA antiviral	Nausea, insomnia	Check drug interactions
46	Kidney Stones	Urological	Tamsulosin 0.4	0.4mg	Once daily	4-6 weeks	Alpha blocker	Dizziness, ejaculatory dysfunction	Morning dosing	Potassium citrate	1080mg	Three times daily	Long-term	Alkalinizing agent	GI upset	Monitor electrolytes
47	BPH	Urological	Finasteride 5	5mg	Once daily	Long-term	5-alpha reductase inhibitor	Sexual dysfunction	PSA monitoring	Dutasteride 0.5	0.5mg	Once daily	Long-term	5-alpha reductase inhibitor	Breast enlargement	Regular follow-up
48	Erectile Dysfunction	Urological	Sildenafil 50	50mg	As needed	Single dose	PDE5 inhibitor	Headache, flushing	Avoid nitrates	Tadalafil 10	10mg	As needed	Single dose	PDE5 inhibitor	Back pain, myalgia	36-hour window
49	Menstrual Disorders	Gynecological	Mefenamic acid 500	500mg	Three times daily	3-5 days	NSAID	GI upset	Take with food	Tranexamic acid 500	500mg	Three times daily	3-5 days	Antifibrinolytic	Thrombosis risk	Monitor for clotting
50	PCOS	Gynecological	Metformin 500	500mg	Twice daily	Long-term	Insulin sensitizer	GI upset	Gradual dose increase	Spironolactone 100	100mg	Once daily	Long-term	Antiandrogen	Hyperkalemia	Monitor potassium
51	Osteoarthritis	Musculoskeletal	Glucosamine 750	750mg	Twice daily	Long-term	Joint supplement	GI upset	Take with meals	Celecoxib 200	200mg	Once daily	Short-term	COX-2 inhibitor	Cardiovascular risk	Monitor blood pressure
52	Fibromyalgia	Musculoskeletal	Pregabalin 150	150mg	Twice daily	Long-term	Anticonvulsant	Weight gain, dizziness	Gradual dose adjustment	Duloxetine 60	60mg	Once daily	Long-term	SNRI antidepressant	Nausea, dry mouth	Monitor liver function
53	Back Pain	Musculoskeletal	Tramadol 50	50mg	Three times daily	Short-term	Opioid analgesic	Sedation, nausea	Risk of dependence	Thiocolchicoside 8	8mg	Twice daily	5-7 days	Muscle relaxant	Drowsiness	Avoid prolonged use
54	Sciatica	Musculoskeletal	Gabapentin 300	300mg	Three times daily	Long-term	Anticonvulsant	Sedation, ataxia	Gradual dose titration	Methylprednisolone 16	16mg	Once daily	5-7 days	Corticosteroid	Hyperglycemia	Taper gradually
55	Anemia (Iron Deficiency)	Hematological	Ferrous sulfate 200	200mg	Three times daily	3-6 months	Iron supplement	Constipation, nausea	Take with vitamin C	Folic acid 5	5mg	Once daily	3-6 months	B vitamin	Rare allergic reactions	Monitor B12 levels
56	Vitamin B12 Deficiency	Nutritional	Methylcobalamin 1500	1500mcg	Once daily	3-6 months	Active B12	Rare side effects	Monitor blood levels	Cyanocobalamin 1000	1000mcg	Once daily	3-6 months	Vitamin B12	Hypokalemia	Check potassium
57	Vitamin D Deficiency	Nutritional	Cholecalciferol 60000	60000 IU	Once weekly	8-12 weeks	Vitamin D3	Hypercalcemia	Monitor calcium levels	Calcitriol 0.25	0.25mcg	Twice daily	Long-term	Active vitamin D	Kidney stones	Check renal function
58	Hypothyroidism	Endocrine	Thyronorm 25	25mcg	Once daily	Long-term	Levothyroxine	Palpitations	Empty stomach dosing	Eltroxin 50	50mcg	Once daily	Long-term	Thyroid hormone	Anxiety, insomnia	Morning administration
59	Hyperthyroidism	Endocrine	Neomercazole 10	10mg	Three times daily	12-18 months	Antithyroid drug	Agranulocytosis	Monitor blood counts	Propranolol 40	40mg	Three times daily	Short-term	Beta blocker	Bradycardia, fatigue	Monitor heart rate
60	Diabetes Type 1	Endocrine	Lantus (Insulin Glargine)	Variable units	Once daily	Long-term	Long-acting insulin	Hypoglycemia	Monitor blood glucose	Humalog (Insulin Lispro)	Variable units	Before meals	Long-term	Rapid-acting insulin	Injection site reactions	Rotate injection sites
61	Obesity	Endocrine	Orlistat 120	120mg	Three times daily	Long-term	Lipase inhibitor	Oily stools, flatulence	Low-fat diet	Liraglutide 3	3mg	Once daily	Long-term	GLP-1 agonist	Nausea, pancreatitis	Monitor pancreatic function
62	Common Cold	Viral	Cetirizine 10	10mg	Once daily	3-5 days	Antihistamine	Drowsiness	Avoid alcohol	Paracetamol 650	650mg	Three times daily	3-5 days	Antipyretic analgesic	Hepatotoxicity	Maximum 4g/day
63	Flu (Influenza)	Viral	Oseltamivir 75	75mg	Twice daily	5 days	Neuraminidase inhibitor	Nausea, vomiting	Start within 48 hours	Zanamivir 10	10mg	Twice daily	5 days	Neuraminidase inhibitor	Bronchospasm	Avoid in asthma
64	Chickenpox	Viral	Acyclovir 800	800mg	Five times daily	7 days	Antiviral	Nausea, headache	Start within 24 hours	Calamine lotion	Apply as needed	Topical	Until lesions dry	Antipruritic	Skin irritation	Keep lesions clean
65	Herpes Simplex	Viral	Valacyclovir 1000	1000mg	Twice daily	5-10 days	Antiviral	Headache, nausea	Adequate hydration	Famciclovir 250	250mg	Three times daily	5-7 days	Antiviral	Diarrhea, dizziness	Start early
66	Shingles	Viral	Acyclovir 800	800mg	Five times daily	7-10 days	Antiviral	GI upset	Start within 72 hours	Pregabalin 75	75mg	Twice daily	2-4 weeks	Neuropathic pain	Weight gain, edema	Gradual dose increase
67	Dengue Fever	Viral	Paracetamol 500	500mg	Four times daily	As needed	Antipyretic	Hepatotoxicity	Avoid aspirin	ORS packets	200ml	Frequent sips	Until recovery	Rehydration solution	Electrolyte imbalance	Monitor platelet count
68	Typhoid	Bacterial	Cefixime 400	400mg	Once daily	10-14 days	Cephalosporin	Diarrhea, headache	Complete course	Azithromycin 1000	1000mg	Once daily	5-7 days	Macrolide	QT prolongation	Monitor ECG
69	Food Poisoning	Bacterial	Ofloxacin 200	200mg	Twice daily	3-5 days	Fluoroquinolone	Nausea, dizziness	Adequate fluid intake	Loperamide 2	2mg	After loose stool	Maximum 5 days	Antidiarrheal	Ileus risk	Avoid in bloody diarrhea
70	Skin Allergy	Allergic	Loratadine 10	10mg	Once daily	7-10 days	Non-sedating antihistamine	Headache, fatigue	Minimal sedation	Prednisolone 20	20mg	Once daily	5-7 days	Oral corticosteroid	Hyperglycemia	Taper dose
71	Allergic Rhinitis	Allergic	Montelukast 10	10mg	Once daily	Long-term	Leukotriene antagonist	Behavioral changes	Monitor mood	Fexofenadine 120	120mg	Once daily	Long-term	Antihistamine	Minimal side effects	Take on empty stomach
72	Urticaria	Allergic	Hydroxyzine 25	25mg	Three times daily	1-2 weeks	Sedating antihistamine	Drowsiness, dry mouth	Avoid driving	Desloratadine 5	5mg	Once daily	1-2 weeks	Non-sedating antihistamine	Pharyngitis, fatigue	Preferred in daytime
73	Bronchitis	Respiratory	Ambroxol 30	30mg	Three times daily	7-10 days	Mucolytic	GI upset	Adequate fluid intake	Salbutamol syrup	2mg/5ml	Three times daily	5-7 days	Bronchodilator	Tremor, tachycardia	Monitor heart rate
74	Pneumonia	Respiratory	Levofloxacin 750	750mg	Once daily	7-14 days	Fluoroquinolone	Tendon rupture	Avoid strenuous activity	Doxycycline 100	100mg	Twice daily	7-14 days	Tetracycline	Photosensitivity	Sun protection
75	Pleurisy	Respiratory	Ibuprofen 400	400mg	Three times daily	5-7 days	NSAID	GI bleeding	Take with food	Codeine 30	30mg	Four times daily	3-5 days	Opioid analgesic	Constipation, sedation	Short-term use only
76	Whooping Cough	Respiratory	Erythromycin 500	500mg	Four times daily	14 days	Macrolide antibiotic	GI upset	Complete course	Clarithromycin 250	250mg	Twice daily	7-14 days	Macrolide	Taste disturbance	Better tolerance
77	Cystitis	Urological	Fosfomycin 3g	3g	Single dose	Single dose	Urinary antibiotic	Diarrhea, nausea	Take on empty stomach	Cephalexin 500	500mg	Four times daily	3-5 days	Cephalosporin	Allergic reactions	Complete course
78	Pyelonephritis	Urological	Ciprofloxacin 500	500mg	Twice daily	7-14 days	Fluoroquinolone	Tendon rupture, CNS effects	Adequate hydration	Ceftriaxone 1g	1g	Once daily	7-10 days	Cephalosporin	Allergic reactions	IV administration
79	Prostatitis	Urological	Doxycycline 100	100mg	Twice daily	4-6 weeks	Tetracycline antibiotic	Photosensitivity, GI upset	Sun protection	Tamsulosin 0.4	0.4mg	Once daily	4-6 weeks	Alpha blocker	Orthostatic hypotension	Rise slowly
80	Endometriosis	Gynecological	Dienogest 2	2mg	Once daily	Long-term	Progestin	Irregular bleeding	Monitor bone density	Leuprolide 3.75	3.75mg	Monthly injection	6 months	GnRH agonist	Hot flashes, bone loss	Calcium supplementation
81	Fibroids	Gynecological	Tranexamic acid 500	500mg	Three times daily	During menses	Antifibrinolytic	Thrombosis risk	Monitor clotting	Mefenamic acid 250	250mg	Three times daily	During menses	NSAID	GI bleeding	Take with food
82	Infertility	Gynecological	Clomiphene 50	50mg	Once daily	5 days/cycle	Ovulation inducer	Multiple pregnancy	Monitor ovulation	Letrozole 2.5	2.5mg	Once daily	5 days/cycle	Aromatase inhibitor	Hot flashes, fatigue	Cycle monitoring
83	Menopause	Gynecological	Estradiol 1	1mg	Once daily	Long-term	Estrogen replacement	Thrombosis, breast cancer	Regular screening	Raloxifene 60	60mg	Once daily	Long-term	SERM	Hot flashes, leg cramps	Monitor bone density
84	Osteopenia	Musculoskeletal	Calcium 500	500mg	Twice daily	Long-term	Mineral supplement	Constipation, kidney stones	Adequate vitamin D	Risedronate 35	35mg	Once weekly	Long-term	Bisphosphonate	Esophageal irritation	Take upright
85	Muscle Spasm	Musculoskeletal	Cyclobenzaprine 10	10mg	Three times daily	2-3 weeks	Muscle relaxant	Drowsiness, dry mouth	Avoid alcohol	Chlorzoxazone 500	500mg	Three times daily	2-3 weeks	Muscle relaxant	Hepatotoxicity	Monitor liver function
86	Tennis Elbow	Musculoskeletal	Diclofenac gel	Apply 3-4 times daily	Topical	2-4 weeks	NSAID gel	Local irritation	Avoid broken skin	Physiotherapy	As prescribed	Sessions	4-6 weeks	Physical therapy	Temporary soreness	Regular sessions
87	Carpal Tunnel	Musculoskeletal	Methylprednisolone 4	4mg	Twice daily	2 weeks	Corticosteroid	Hyperglycemia, insomnia	Taper gradually	Wrist splint	Night time	Daily	4-6 weeks	Support device	Skin irritation	Proper fitting
88	Vertigo	Neurological	Betahistine 16	16mg	Three times daily	2-4 weeks	Histamine analog	Nausea, headache	Take with meals	Cinnarizine 25	25mg	Three times daily	2-3 weeks	Antihistamine	Drowsiness, weight gain	Avoid driving
89	Bell's Palsy	Neurological	Prednisolone 60	60mg	Once daily	10 days	Corticosteroid	Hyperglycemia, insomnia	Start within 72 hours	Acyclovir 400	400mg	Five times daily	10 days	Antiviral	Nausea, headache	Adequate hydration
90	Trigeminal Neuralgia	Neurological	Carbamazepine 200	200mg	Twice daily	Long-term	Anticonvulsant	Sedation, blood disorders	Monitor blood counts	Gabapentin 100	100mg	Three times daily	Long-term	Anticonvulsant	Dizziness, fatigue	Gradual dose increase
91	Sleep Apnea	Sleep Disorder	Modafinil 200	200mg	Once daily	Long-term	Wakefulness promoting	Headache, nausea	Morning dosing	CPAP therapy	Nightly	Daily	Long-term	Mechanical ventilation	Nasal congestion	Regular cleaning
92	Restless Leg Syndrome	Neurological	Pramipexole 0.125	0.125mg	Three times daily	Long-term	Dopamine agonist	Nausea, hallucinations	Start low dose	Ropinirole 0.25	0.25mg	Three times daily	Long-term	Dopamine agonist	Somnolence, edema	Gradual titration
93	Neuropathic Pain	Neurological	Amitriptyline 25	25mg	At bedtime	Long-term	Tricyclic antidepressant	Sedation, anticholinergic	Start low dose	Topiramate 25	25mg	Twice daily	Long-term	Anticonvulsant	Weight loss, kidney stones	Adequate hydration
94	Chronic Fatigue	Systemic	Methylphenidate 5	5mg	Twice daily	Long-term	CNS stimulant	Insomnia, appetite loss	Monitor cardiovascular	Coenzyme Q10 100	100mg	Twice daily	Long-term	Antioxidant supplement	GI upset	Take with meals
95	Irritable Bowel	Gastrointestinal	Dicyclomine 20	20mg	Four times daily	Long-term	Antispasmodic	Dry mouth, blurred vision	Take before meals	Rifaximin 400	400mg	Three times daily	14 days	Non-absorbed antibiotic	Flatulence, nausea	Repeat courses possible
96	Celiac Disease	Gastrointestinal	Gluten-free diet	Strict adherence	Daily	Lifelong	Dietary management	Nutritional deficiencies	Regular monitoring	Vitamin B complex	1 tablet	Once daily	Long-term	Nutritional supplement	Rare allergic reactions	Monitor B12, folate
97	Lactose Intolerance	Gastrointestinal	Lactase enzyme	3000-9000 units	With dairy	As needed	Enzyme supplement	Rare side effects	Take with first bite	Calcium carbonate 600	600mg	Twice daily	Long-term	Mineral supplement	Constipation, gas	Adequate vitamin D
98	Diverticulitis	Gastrointestinal	Metronidazole 400	400mg	Three times daily	7-10 days	Antibiotic	Metallic taste, nausea	Avoid alcohol	Ciprofloxacin 250	250mg	Twice daily	7-10 days	Fluoroquinolone	Tendon rupture	Adequate hydration
99	Gallstones	Gastrointestinal	Ursodeoxycholic acid 300	300mg	Twice daily	6-24 months	Bile acid	Diarrhea, hair loss	Low-fat diet	Hyoscine 10	10mg	Three times daily	As needed	Antispasmodic	Dry mouth, drowsiness	Take during pain
100	Pancreatitis	Gastrointestinal	Pancreatin 25000	25000 units	With meals	Long-term	Pancreatic enzyme	Nausea, abdominal pain	Take with first bite	Tramadol 100	100mg	Twice daily	Short-term	Opioid analgesic	Sedation, nausea	Monitor for dependence`;

function extractGeneric(brand: string): string | null {
  const m = brand?.match(/\(([^)]+)\)/);
  return m ? m[1].trim() : null;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Check if already seeded
    const { count } = await supabase
      .from('medicine_catalog_diseases')
      .select('*', { count: 'exact', head: true });

    if ((count || 0) > 0) {
      return new Response(
        JSON.stringify({ status: 'ok', message: 'Catalog already seeded', diseases: count }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const lines = DATA_TSV.trim().split(/\r?\n/);
    let insertedDiseases = 0;
    let insertedItems = 0;

    for (const line of lines) {
      if (!line.trim() || line.startsWith('S.No')) continue;
      const cols = line.split('\t');
      if (cols.length < 17) {
        console.warn('Skipping malformed row:', line);
        continue;
      }
      const [sno, disease, diseaseType, m1, d1, f1, dur1, desc1, se1, prec1, m2, d2, f2, dur2, desc2, se2, prec2] = cols;

      // Upsert disease
      const { data: upserted, error: upErr } = await supabase
        .from('medicine_catalog_diseases')
        .upsert({ name: disease.trim(), disease_type: (diseaseType || '').trim() }, { onConflict: 'name' })
        .select('id')
        .maybeSingle();
      if (upErr) {
        console.error('Disease upsert error:', disease, upErr);
        continue;
      }
      const diseaseId = upserted?.id;
      if (!diseaseId) continue;
      insertedDiseases++;

      // Reset existing items for this disease for idempotency
      const { error: delErr } = await supabase
        .from('medicine_catalog_items')
        .delete()
        .eq('disease_id', diseaseId);
      if (delErr) {
        console.error('Delete items error:', disease, delErr);
      }

      const itemsPayload: any[] = [];

      if (m1 && m1.trim()) {
        itemsPayload.push({
          disease_id: diseaseId,
          ordinal: 1,
          brand_name: m1.trim(),
          generic_name: extractGeneric(m1.trim()),
          dosage: (d1 || '').trim(),
          frequency: (f1 || '').trim(),
          duration: (dur1 || '').trim(),
          description: (desc1 || '').trim(),
          side_effects: (se1 || '').trim(),
          precautions: (prec1 || '').trim(),
          region: 'IN',
        });
      }
      if (m2 && m2.trim()) {
        itemsPayload.push({
          disease_id: diseaseId,
          ordinal: 2,
          brand_name: m2.trim(),
          generic_name: extractGeneric(m2.trim()),
          dosage: (d2 || '').trim(),
          frequency: (f2 || '').trim(),
          duration: (dur2 || '').trim(),
          description: (desc2 || '').trim(),
          side_effects: (se2 || '').trim(),
          precautions: (prec2 || '').trim(),
          region: 'IN',
        });
      }

      if (itemsPayload.length) {
        const { error: insErr } = await supabase
          .from('medicine_catalog_items')
          .insert(itemsPayload);
        if (insErr) {
          console.error('Insert items error:', disease, insErr);
        } else {
          insertedItems += itemsPayload.length;
        }
      }
    }

    return new Response(
      JSON.stringify({ status: 'ok', insertedDiseases, insertedItems }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (e) {
    console.error('Seeding error:', e);
    return new Response(JSON.stringify({ status: 'error', message: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
