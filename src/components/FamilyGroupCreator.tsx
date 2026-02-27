
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFamilyData } from '@/hooks/useFamilyData';
import { Users } from 'lucide-react';

const FamilyGroupCreator = () => {
  const [familyName, setFamilyName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { createFamilyGroup } = useFamilyData();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyName.trim()) return;

    setIsCreating(true);
    const result = await createFamilyGroup(familyName.trim());
    if (result) {
      setFamilyName('');
    }
    setIsCreating(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Create Family Group
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="family-name">Family Name</Label>
            <Input
              id="family-name"
              placeholder="e.g., The Smith Family"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={isCreating || !familyName.trim()} className="w-full">
            {isCreating ? 'Creating...' : 'Create Family Group'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default FamilyGroupCreator;
