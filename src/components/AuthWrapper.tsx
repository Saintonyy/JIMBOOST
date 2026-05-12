import * as React from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  User as FirebaseUser,
  signOut
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  serverTimestamp,
  onSnapshot 
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Shield, Zap, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthContextType {
  user: FirebaseUser | null;
  profile: any | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = React.createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export const useAuth = () => React.useContext(AuthContext);

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<FirebaseUser | null>(null);
  const [profile, setProfile] = React.useState<any | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Sync profile
        const userDocRef = doc(db, 'users', user.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists()) {
            const newProfile = {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
              balance: 100, // Starting balance for the demo
              currentRank: 'Unranked',
              createdAt: serverTimestamp(),
            };
            await setDoc(userDocRef, newProfile);
            setProfile(newProfile);
          }
          
          // Real-time listener for profile changes
          unsubscribeProfile = onSnapshot(userDocRef, (snap) => {
            if (snap.exists()) {
              setProfile(snap.data());
            }
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
        }
      } else {
        setProfile(null);
        if (unsubscribeProfile) unsubscribeProfile();
      }
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-jb-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-jb-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-jb-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[40%] bg-jb-red/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[60%] h-[30%] bg-jb-red/5 rounded-full blur-[100px]" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm space-y-8 z-10"
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-jb-red rounded-2xl flex items-center justify-center font-black text-3xl text-white shadow-xl shadow-jb-red/30 mx-auto transform -rotate-3">
              JB
            </div>
            <div className="space-y-1">
              <h1 className="font-display font-black text-3xl tracking-wider uppercase">JIMBOOST</h1>
              <p className="text-jb-text-3 text-[10px] tracking-[0.3em] font-mono uppercase opacity-60">Tactical Rank Augmentation</p>
            </div>
          </div>

          <Card className="p-8 space-y-6 border-jb-border/60 bg-jb-surface-2/40">
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-jb-red/10 flex items-center justify-center text-jb-red">
                      <Shield size={16} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-jb-text uppercase tracking-tight">Encrypted Access</p>
                      <p className="text-[9px] text-jb-text-3 font-bold uppercase tracking-tighter">Authorized Personal Only</p>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-jb-red/10 flex items-center justify-center text-jb-red">
                      <Zap size={16} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-jb-text uppercase tracking-tight">Instant Deployment</p>
                      <p className="text-[9px] text-jb-text-3 font-bold uppercase tracking-tighter">Fastest ETAs in the grid</p>
                   </div>
                </div>
             </div>

             <Button 
               variant="primary" 
               className="w-full h-14 jb-red-glow"
               onClick={login}
             >
                <Target size={18} className="mr-2" />
                Initialize System
             </Button>
          </Card>

          <p className="text-center text-[9px] text-jb-text-3 font-mono opacity-40">
            SYSTEM v1.0.4 // NO_USER_DETECTED // SECURE_GRID_READY
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
