import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, User } from 'lucide-react';

interface UserProfileProps {
  credits: number;
  energy: { current: number; max: number };
}

const UserProfile: React.FC<UserProfileProps> = ({ credits, energy }) => {
  const { user, signOut } = useAuth();

  return (
    <Card className="mb-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <User className="w-5 h-5" />
          Profilo Utente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Email:</span>
            <span className="font-medium">{user?.email}</span>
          </div>
          <div className="flex justify-between">
            <span>Crediti:</span>
            <span className="font-medium">{credits}</span>
          </div>
          <div className="flex justify-between">
            <span>Energia:</span>
            <span className="font-medium">{energy.current}/{energy.max}</span>
          </div>
          <Button 
            onClick={signOut}
            variant="outline"
            size="sm"
            className="w-full mt-4"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Esci
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserProfile;