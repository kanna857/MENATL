
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Users, Plus, User, Baby, Phone, AlertTriangle } from 'lucide-react';
import { useFamilyData } from '@/hooks/useFamilyData';

interface FamilyMembersListProps {
  familyId: string;
}

const FamilyMembersList = ({ familyId }: FamilyMembersListProps) => {
  const { familyMembers, fetchFamilyMembers, addFamilyMember } = useFamilyData();
  const [showAddMember, setShowAddMember] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newMember, setNewMember] = useState({
    nickname: '',
    date_of_birth: '',
    is_child: false,
    emergency_contact_name: '',
    emergency_contact_phone: '',
    medical_conditions: '',
    allergies: '',
  });

  useEffect(() => {
    if (familyId) {
      fetchFamilyMembers(familyId);
    }
  }, [familyId]);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);

    const memberData = {
      nickname: newMember.nickname,
      date_of_birth: newMember.date_of_birth || undefined,
      is_child: newMember.is_child,
      emergency_contact_name: newMember.emergency_contact_name || undefined,
      emergency_contact_phone: newMember.emergency_contact_phone || undefined,
      medical_conditions: newMember.medical_conditions ? newMember.medical_conditions.split(',').map(c => c.trim()) : undefined,
      allergies: newMember.allergies ? newMember.allergies.split(',').map(a => a.trim()) : undefined,
    };

    const result = await addFamilyMember(familyId, memberData);
    if (result) {
      setNewMember({
        nickname: '',
        date_of_birth: '',
        is_child: false,
        emergency_contact_name: '',
        emergency_contact_phone: '',
        medical_conditions: '',
        allergies: '',
      });
      setShowAddMember(false);
    }
    setIsAdding(false);
  };

  const getRoleIcon = (role: string, isChild: boolean) => {
    if (isChild) return <Baby className="h-4 w-4" />;
    if (role === 'admin' || role === 'parent') return <Users className="h-4 w-4" />;
    return <User className="h-4 w-4" />;
  };

  const getRoleColor = (role: string, isChild: boolean) => {
    if (role === 'admin') return 'bg-purple-100 text-purple-800';
    if (role === 'parent') return 'bg-blue-100 text-blue-800';
    if (isChild) return 'bg-green-100 text-green-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Family Members ({familyMembers.length})
          </CardTitle>
          <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add Family Member</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddMember} className="space-y-4">
                <div>
                  <Label htmlFor="nickname">Name/Nickname</Label>
                  <Input
                    id="nickname"
                    value={newMember.nickname}
                    onChange={(e) => setNewMember({ ...newMember, nickname: e.target.value })}
                    placeholder="e.g., Sarah, Dad, Grandma"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="date_of_birth">Date of Birth (Optional)</Label>
                  <Input
                    id="date_of_birth"
                    type="date"
                    value={newMember.date_of_birth}
                    onChange={(e) => setNewMember({ ...newMember, date_of_birth: e.target.value })}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="is_child"
                    checked={newMember.is_child}
                    onCheckedChange={(checked) => setNewMember({ ...newMember, is_child: checked as boolean })}
                  />
                  <Label htmlFor="is_child">This is a child</Label>
                </div>

                <div>
                  <Label htmlFor="emergency_contact_name">Emergency Contact Name</Label>
                  <Input
                    id="emergency_contact_name"
                    value={newMember.emergency_contact_name}
                    onChange={(e) => setNewMember({ ...newMember, emergency_contact_name: e.target.value })}
                    placeholder="Emergency contact person"
                  />
                </div>

                <div>
                  <Label htmlFor="emergency_contact_phone">Emergency Contact Phone</Label>
                  <Input
                    id="emergency_contact_phone"
                    value={newMember.emergency_contact_phone}
                    onChange={(e) => setNewMember({ ...newMember, emergency_contact_phone: e.target.value })}
                    placeholder="Emergency contact phone number"
                  />
                </div>

                <div>
                  <Label htmlFor="medical_conditions">Medical Conditions (comma-separated)</Label>
                  <Textarea
                    id="medical_conditions"
                    value={newMember.medical_conditions}
                    onChange={(e) => setNewMember({ ...newMember, medical_conditions: e.target.value })}
                    placeholder="e.g., Diabetes, Asthma, High blood pressure"
                    rows={2}
                  />
                </div>

                <div>
                  <Label htmlFor="allergies">Allergies (comma-separated)</Label>
                  <Textarea
                    id="allergies"
                    value={newMember.allergies}
                    onChange={(e) => setNewMember({ ...newMember, allergies: e.target.value })}
                    placeholder="e.g., Peanuts, Shellfish, Penicillin"
                    rows={2}
                  />
                </div>

                <Button type="submit" disabled={isAdding} className="w-full">
                  {isAdding ? 'Adding...' : 'Add Member'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {familyMembers.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No family members added yet</p>
            <p className="text-sm">Add your first family member to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {familyMembers.map((member) => (
              <Card key={member.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {getRoleIcon(member.role || 'member', member.is_child || false)}
                      <h3 className="font-semibold">{member.nickname}</h3>
                    </div>
                    <Badge className={getRoleColor(member.role || 'member', member.is_child || false)}>
                      {member.is_child ? 'Child' : member.role || 'Member'}
                    </Badge>
                  </div>

                  {member.date_of_birth && (
                    <p className="text-sm text-muted-foreground mb-2">
                      Born: {new Date(member.date_of_birth).toLocaleDateString()}
                    </p>
                  )}

                  {member.emergency_contact_name && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Phone className="h-3 w-3" />
                      <span>{member.emergency_contact_name}</span>
                      {member.emergency_contact_phone && (
                        <span>- {member.emergency_contact_phone}</span>
                      )}
                    </div>
                  )}

                  {member.medical_conditions && member.medical_conditions.length > 0 && (
                    <div className="mb-2">
                      <div className="flex items-center gap-1 text-sm font-medium text-orange-600 mb-1">
                        <AlertTriangle className="h-3 w-3" />
                        Medical Conditions:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {member.medical_conditions.map((condition, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {member.allergies && member.allergies.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1 text-sm font-medium text-red-600 mb-1">
                        <AlertTriangle className="h-3 w-3" />
                        Allergies:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {member.allergies.map((allergy, index) => (
                          <Badge key={index} variant="outline" className="text-xs bg-red-50 text-red-700">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FamilyMembersList;
