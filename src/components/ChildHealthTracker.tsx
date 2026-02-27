
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Baby, Plus, Smile, Frown, Meh, Heart, Activity } from 'lucide-react';
import { useFamilyData } from '@/hooks/useFamilyData';

interface ChildHealthTrackerProps {
  familyId: string;
}

const ChildHealthTracker = ({ familyId }: ChildHealthTrackerProps) => {
  const { familyMembers, createHealthTracking } = useFamilyData();
  const [showAddTracking, setShowAddTracking] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newTracking, setNewTracking] = useState({
    member_id: '',
    tracking_type: '',
    value: '',
    notes: '',
    tracking_date: new Date().toISOString().split('T')[0],
  });

  const children = familyMembers.filter(member => member.is_child);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTracking.member_id || !newTracking.tracking_type) return;

    setIsCreating(true);
    let trackingValue: any = {};

    // Format value based on tracking type
    switch (newTracking.tracking_type) {
      case 'mood':
        trackingValue = { mood: newTracking.value };
        break;
      case 'symptoms':
        trackingValue = { symptoms: newTracking.value.split(',').map(s => s.trim()) };
        break;
      case 'growth':
        const [height, weight] = newTracking.value.split(',');
        trackingValue = { 
          height: height?.trim(),
          weight: weight?.trim()
        };
        break;
      case 'activity':
        trackingValue = { activity: newTracking.value };
        break;
      default:
        trackingValue = { value: newTracking.value };
    }

    const result = await createHealthTracking(familyId, newTracking.member_id, {
      tracking_type: newTracking.tracking_type,
      value: trackingValue,
      notes: newTracking.notes || undefined,
      tracking_date: newTracking.tracking_date,
    });

    if (result) {
      setNewTracking({
        member_id: '',
        tracking_type: '',
        value: '',
        notes: '',
        tracking_date: new Date().toISOString().split('T')[0],
      });
      setShowAddTracking(false);
    }
    setIsCreating(false);
  };

  const getMoodIcon = (mood: string) => {
    switch (mood.toLowerCase()) {
      case 'happy': return <Smile className="h-4 w-4 text-green-500" />;
      case 'sad': return <Frown className="h-4 w-4 text-red-500" />;
      case 'neutral': return <Meh className="h-4 w-4 text-gray-500" />;
      default: return <Heart className="h-4 w-4 text-blue-500" />;
    }
  };

  const getPlaceholderForType = (type: string) => {
    switch (type) {
      case 'mood':
        return 'happy, sad, excited, tired, etc.';
      case 'symptoms':
        return 'fever, cough, runny nose (comma-separated)';
      case 'growth':
        return 'height, weight (e.g., 120cm, 30kg)';
      case 'activity':
        return 'played outside, swimming, quiet day, etc.';
      default:
        return 'Enter tracking data';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Baby className="h-5 w-5" />
            Child Health Tracking
          </CardTitle>
          <Dialog open={showAddTracking} onOpenChange={setShowAddTracking}>
            <DialogTrigger asChild>
              <Button disabled={children.length === 0}>
                <Plus className="h-4 w-4 mr-2" />
                Add Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Track Child's Health</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="member_id">Child</Label>
                  <Select value={newTracking.member_id} onValueChange={(value) => setNewTracking({ ...newTracking, member_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select child" />
                    </SelectTrigger>
                    <SelectContent>
                      {children.map((child) => (
                        <SelectItem key={child.id} value={child.id}>
                          {child.nickname}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="tracking_type">What are you tracking?</Label>
                  <Select value={newTracking.tracking_type} onValueChange={(value) => setNewTracking({ ...newTracking, tracking_type: value, value: '' })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tracking type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mood">😊 Mood</SelectItem>
                      <SelectItem value="symptoms">🤒 Symptoms</SelectItem>
                      <SelectItem value="growth">📏 Growth (Height/Weight)</SelectItem>
                      <SelectItem value="activity">🏃 Activity Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {newTracking.tracking_type && (
                  <div>
                    <Label htmlFor="value">
                      {newTracking.tracking_type === 'mood' && 'How are they feeling?'}
                      {newTracking.tracking_type === 'symptoms' && 'What symptoms?'}
                      {newTracking.tracking_type === 'growth' && 'Height & Weight'}
                      {newTracking.tracking_type === 'activity' && 'Activity Description'}
                    </Label>
                    <Input
                      id="value"
                      value={newTracking.value}
                      onChange={(e) => setNewTracking({ ...newTracking, value: e.target.value })}
                      placeholder={getPlaceholderForType(newTracking.tracking_type)}
                      required
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="tracking_date">Date</Label>
                  <Input
                    id="tracking_date"
                    type="date"
                    value={newTracking.tracking_date}
                    onChange={(e) => setNewTracking({ ...newTracking, tracking_date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={newTracking.notes}
                    onChange={(e) => setNewTracking({ ...newTracking, notes: e.target.value })}
                    placeholder="Any additional observations or notes"
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={isCreating} className="w-full">
                  {isCreating ? 'Saving...' : 'Save Entry'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {children.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Baby className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No children in family</p>
            <p className="text-sm">Add family members marked as children to start tracking</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {children.map((child) => (
                <Card key={child.id} className="border-l-4 border-l-green-500">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Baby className="h-4 w-4 text-green-600" />
                      <h3 className="font-semibold">{child.nickname}</h3>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Child
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {child.date_of_birth ? 
                        `Age: ${Math.floor((new Date().getTime() - new Date(child.date_of_birth).getTime()) / (1000 * 60 * 60 * 24 * 365))} years` :
                        'Ready for health tracking'
                      }
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center py-4 text-muted-foreground">
              <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Start tracking your children's health data</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ChildHealthTracker;
