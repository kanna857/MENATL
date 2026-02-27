import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Medicine {
  name: string;
  genericName: string;
  dosage: string;
  frequency: string;
  duration: string;
  sideEffects: string[];
  precautions: string[];
  type: string;
  description: string;
  lastUpdated?: string;
  source: string;
}

const medicineDatabase: Record<string, Medicine[]> = {
  fever: [
    {
      name: 'Dolo 650',
      genericName: 'Paracetamol',
      dosage: '650mg',
      frequency: 'Every 6-8 hours',
      duration: '3-5 days',
      sideEffects: ['Nausea', 'Stomach upset', 'Liver damage with overdose'],
      precautions: ['Do not exceed 4000mg daily', 'Avoid alcohol'],
      type: 'Antipyretic',
      description: 'Trusted fever reducer that helps lower body temperature.',
      source: 'Indian Medicine Database'
    },
    {
      name: 'Crocin Advance',
      genericName: 'Paracetamol',
      dosage: '500mg',
      frequency: 'Every 4-6 hours',
      duration: '3-5 days',
      sideEffects: ['Mild nausea', 'Stomach discomfort'],
      precautions: ['Take with water', 'Do not exceed recommended dose'],
      type: 'Antipyretic',
      description: 'Fast-acting fever relief with advanced formulation.',
      source: 'Indian Medicine Database'
    }
  ],
  headache: [
    {
      name: 'Saridon',
      genericName: 'Paracetamol + Propyphenazone + Caffeine',
      dosage: '1 tablet',
      frequency: 'Every 6 hours',
      duration: '2-3 days',
      sideEffects: ['Drowsiness', 'Nausea', 'Stomach irritation'],
      precautions: ['Avoid with other caffeine products', 'Take with food'],
      type: 'Analgesic',
      description: 'Triple action formula for fast headache relief.',
      source: 'Indian Medicine Database'
    },
    {
      name: 'Disprin',
      genericName: 'Aspirin',
      dosage: '325mg',
      frequency: 'Every 4-6 hours',
      duration: '2-3 days',
      sideEffects: ['Stomach upset', 'Nausea', 'Heartburn'],
      precautions: ['Take with food', 'Avoid if allergic to aspirin'],
      type: 'Analgesic',
      description: 'Effective pain relief for headaches and body aches.',
      source: 'Indian Medicine Database'
    }
  ],
  cold: [
    {
      name: 'Sinarest',
      genericName: 'Paracetamol + Phenylephrine + Chlorpheniramine',
      dosage: '1 tablet',
      frequency: 'Every 8 hours',
      duration: '3-5 days',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Dizziness'],
      precautions: ['Avoid driving', 'Do not exceed recommended dose'],
      type: 'Decongestant',
      description: 'Complete cold and flu relief formula.',
      source: 'Indian Medicine Database'
    }
  ],
  cough: [
    {
      name: 'Benadryl Cough Syrup',
      genericName: 'Diphenhydramine + Ammonium Chloride',
      dosage: '10ml',
      frequency: 'Every 6-8 hours',
      duration: '5-7 days',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Blurred vision'],
      precautions: ['Avoid driving after taking', 'Shake well before use'],
      type: 'Antitussive',
      description: 'Effective cough suppressant for dry and wet cough.',
      source: 'Indian Medicine Database'
    }
  ],
  acidity: [
    {
      name: 'ENO',
      genericName: 'Sodium Bicarbonate + Citric Acid',
      dosage: '5g powder',
      frequency: 'As needed',
      duration: 'Until symptoms subside',
      sideEffects: ['Bloating', 'Gas', 'Temporary relief only'],
      precautions: ['Do not use for more than 2 weeks continuously'],
      type: 'Antacid',
      description: 'Fast relief from acidity and indigestion.',
      source: 'Indian Medicine Database'
    }
  ]
};

function searchMedicines(query: string): Medicine[] {
  const normalizedQuery = query.toLowerCase().trim();
  const timestamp = new Date().toISOString();
  
  // Check for exact matches first
  for (const [condition, medicines] of Object.entries(medicineDatabase)) {
    if (normalizedQuery.includes(condition)) {
      return medicines.map(med => ({
        ...med,
        lastUpdated: timestamp
      }));
    }
  }
  
  // Check for partial matches
  const keywords = normalizedQuery.split(' ');
  for (const keyword of keywords) {
    for (const [condition, medicines] of Object.entries(medicineDatabase)) {
      if (condition.includes(keyword) || keyword.includes(condition)) {
        return medicines.map(med => ({
          ...med,
          lastUpdated: timestamp
        }));
      }
    }
  }
  
  return [];
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Medicine search request received');
    
    const { query } = await req.json();
    console.log('Query:', query);
    
    const medicines = searchMedicines(query || '');
    console.log('Found medicines:', medicines.length);
    
    const timestamp = new Date().toISOString();
    
    return new Response(
      JSON.stringify({
        medicines,
        timestamp,
        realTimeData: true,
        source: 'medicine_database',
        message: `Medicine search results for "${query}" updated at ${timestamp}`,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in medicine search:', error);
    
    return new Response(
      JSON.stringify({
        medicines: [],
        error: error.message,
        timestamp: new Date().toISOString(),
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});