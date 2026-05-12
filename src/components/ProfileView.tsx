import * as React from 'react';
import { 
  User as UserIcon, 
  Shield, 
  Bell, 
  Link2, 
  ChevronRight, 
  HelpCircle, 
  MessageSquare, 
  FileText, 
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/components/AuthWrapper';

export function ProfileView() {
  const { user, profile, logout } = useAuth();
  
  const formatDate = (date: any) => {
    if (!date) return 'New Operative';
    const d = date.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-black text-xl uppercase tracking-wider">Profile</h2>
        <button className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2">
          <Bell size={18} />
        </button>
      </div>

      <div className="flex flex-col items-center gap-4 py-4">
        <div className="w-24 h-24 rounded-full border-2 border-jb-red/30 p-1 relative">
          <div className="w-full h-full rounded-full bg-jb-surface-2 flex items-center justify-center overflow-hidden">
             {user?.photoURL ? (
               <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             ) : (
               <UserIcon size={48} className="text-jb-text-2" />
             )}
          </div>
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-jb-success rounded-full flex items-center justify-center text-white border-4 border-jb-black">
             <CheckCircle2 size={12} strokeWidth={3} />
          </div>
        </div>
        <div className="text-center space-y-1">
          <h3 className="text-xl font-display font-black text-jb-text">{profile?.displayName || 'Unknown Operative'}</h3>
          <p className="text-[10px] text-jb-text-3 font-mono">Member since {formatDate(profile?.createdAt)}</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="flex items-center gap-1 text-[8px] font-black text-jb-success uppercase tracking-widest bg-jb-success/5 px-2 py-1 rounded-full border border-jb-success/20">
               <CheckCircle2 size={8} /> Verified Email
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
         {[
           { label: 'Orders', val: 12 },
           { label: 'In Progress', val: 3 },
           { label: 'Completed', val: 9 }
         ].map((stat) => (
           <Card key={stat.label} className="text-center p-3 bg-jb-surface-2/40 border-jb-border/60">
              <p className="text-[14px] font-black text-jb-text">{stat.val}</p>
              <p className="text-[8px] font-bold text-jb-text-3 uppercase tracking-tighter">{stat.label}</p>
           </Card>
         ))}
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
           <h4 className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest ml-1">Account</h4>
           <div className="bg-jb-surface-2/40 border border-jb-border rounded-2xl overflow-hidden">
              {[
                { icon: UserIcon, label: 'Personal Information' },
                { icon: Shield, label: 'Security', badge: '2FA Enabled', badgeColor: 'text-jb-success' },
                { icon: Bell, label: 'Notifications' },
                { icon: Link2, label: 'Linked Accounts' },
                { icon: Link2, label: 'Referral Program', badge: 'Earn Rewards', badgeColor: 'text-jb-red' },
              ].map((item, i, arr) => (
                 <button key={i} className={cn(
                  "w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors",
                  i !== arr.length - 1 && "border-b border-jb-border"
                )}>
                   <div className="flex items-center gap-3">
                      <item.icon size={18} className="text-jb-text-2" />
                      <span className="text-xs font-bold text-jb-text-2">{item.label}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      {item.badge && <span className={cn("text-[9px] font-black uppercase tracking-tighter", item.badgeColor)}>{item.badge}</span>}
                      <ChevronRight size={16} className="text-jb-text-3" />
                   </div>
                </button>
              ))}
           </div>
        </div>

        <div className="space-y-2">
           <h4 className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest ml-1">Support</h4>
           <div className="bg-jb-surface-2/40 border border-jb-border rounded-2xl overflow-hidden">
              {[
                { icon: HelpCircle, label: 'Help Center' },
                { icon: MessageSquare, label: 'Contact Support' },
                { icon: FileText, label: 'Terms of Service' },
                { icon: Shield, label: 'Privacy Policy' },
              ].map((item, i, arr) => (
                <button key={i} className={cn(
                  "w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors",
                  i !== arr.length - 1 && "border-b border-jb-border"
                )}>
                   <div className="flex items-center gap-3">
                      <item.icon size={18} className="text-jb-text-2" />
                      <span className="text-xs font-bold text-jb-text-2">{item.label}</span>
                   </div>
                   <ChevronRight size={16} className="text-jb-text-3" />
                </button>
              ))}
           </div>
        </div>

        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 p-4 text-jb-error hover:bg-jb-error/5 transition-colors border border-transparent rounded-2xl"
        >
           <LogOut size={18} />
           <span className="text-xs font-black uppercase tracking-widest">Log Out</span>
        </button>
      </div>
    </div>
  );
}
