
// Simulated AI medicine recommendation system
// In a real application, this would connect to medical APIs and databases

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
}

const medicineDatabase: Record<string, Medicine[]> = {
  'headache': [
    {
      name: 'Acetaminophen (Tylenol)',
      genericName: 'Paracetamol',
      dosage: '500-1000mg',
      frequency: 'Every 4-6 hours',
      duration: '3-5 days',
      sideEffects: ['Nausea', 'Stomach upset', 'Rare: liver damage with overdose'],
      precautions: ['Do not exceed 4000mg daily', 'Avoid alcohol', 'Consult doctor if pregnant'],
      type: 'Pain Reliever',
      description: 'Effective over-the-counter pain reliever and fever reducer for mild to moderate headaches.'
    },
    {
      name: 'Ibuprofen (Advil)',
      genericName: 'Ibuprofen',
      dosage: '200-400mg',
      frequency: 'Every 6-8 hours',
      duration: '3-5 days',
      sideEffects: ['Stomach irritation', 'Nausea', 'Dizziness'],
      precautions: ['Take with food', 'Avoid if allergic to NSAIDs', 'Consult doctor for long-term use'],
      type: 'NSAID',
      description: 'Anti-inflammatory pain reliever effective for tension headaches and mild migraines.'
    }
  ],
  'fever': [
    {
      name: 'Acetaminophen (Tylenol)',
      genericName: 'Paracetamol',
      dosage: '500-1000mg',
      frequency: 'Every 4-6 hours',
      duration: '3-5 days',
      sideEffects: ['Nausea', 'Stomach upset', 'Rare: liver damage with overdose'],
      precautions: ['Do not exceed 4000mg daily', 'Avoid alcohol', 'Consult doctor if pregnant'],
      type: 'Fever Reducer',
      description: 'First-line treatment for reducing fever and associated discomfort.'
    }
  ],
  'cough': [
    {
      name: 'Dextromethorphan (Robitussin DM)',
      genericName: 'Dextromethorphan',
      dosage: '15-30mg',
      frequency: 'Every 4 hours',
      duration: '7-10 days',
      sideEffects: ['Drowsiness', 'Dizziness', 'Nausea'],
      precautions: ['Avoid alcohol', 'Do not drive if drowsy', 'Consult doctor if cough persists'],
      type: 'Cough Suppressant',
      description: 'Effective cough suppressant for dry, non-productive coughs.'
    }
  ],
  'cold': [
    {
      name: 'Pseudoephedrine (Sudafed)',
      genericName: 'Pseudoephedrine',
      dosage: '30-60mg',
      frequency: 'Every 4-6 hours',
      duration: '7-10 days',
      sideEffects: ['Nervousness', 'Insomnia', 'Increased heart rate'],
      precautions: ['Avoid before bedtime', 'Monitor blood pressure', 'ID required for purchase'],
      type: 'Decongestant',
      description: 'Nasal decongestant that helps relieve stuffy nose and sinus pressure.'
    }
  ],
  'stomach ache': [
    {
      name: 'Bismuth Subsalicylate (Pepto-Bismol)',
      genericName: 'Bismuth Subsalicylate',
      dosage: '262-525mg',
      frequency: 'Every 30 minutes as needed',
      duration: '2-3 days',
      sideEffects: ['Black tongue/stool', 'Constipation', 'Tinnitus'],
      precautions: ['Do not exceed 8 doses daily', 'Avoid if allergic to aspirin', 'Consult doctor if symptoms persist'],
      type: 'Antacid/Anti-diarrheal',
      description: 'Helps relieve stomach upset, nausea, and mild diarrhea.'
    }
  ]
};

export const searchMedicines = async (query: string): Promise<Medicine[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const lowercaseQuery = query.toLowerCase();
  console.log('Searching for medicines for:', lowercaseQuery);
  
  // Simple keyword matching - in a real app, this would use NLP and medical APIs
  const results: Medicine[] = [];
  
  for (const [condition, medicines] of Object.entries(medicineDatabase)) {
    if (lowercaseQuery.includes(condition) || condition.includes(lowercaseQuery)) {
      results.push(...medicines);
    }
  }
  
  // Remove duplicates based on medicine name
  const uniqueResults = results.filter((medicine, index, self) => 
    index === self.findIndex(m => m.name === medicine.name)
  );
  
  console.log('Found medicines:', uniqueResults);
  return uniqueResults;
};

// Simulated real-time suggestions
export const getSuggestions = (query: string): string[] => {
  const suggestions = [
    'headache', 'fever', 'cough', 'cold', 'flu', 'stomach ache', 
    'sore throat', 'back pain', 'muscle pain', 'nausea'
  ];
  
  return suggestions.filter(suggestion => 
    suggestion.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);
};
