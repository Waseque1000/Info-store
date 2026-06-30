// 'use client';

// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@/hooks/useAuth';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Cloud, Users, Shield, Upload, Download, Share, Sparkles, Zap, Star, Check } from 'lucide-react';

// export default function Home() {
//   const { user, loading, signInWithGoogle } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (user && !loading) {
//       router.push('/dashboard');
//     }
//   }, [user, loading, router]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
//           <p className="text-white text-lg">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   if (user) {
//     return null;
//   }

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-48 -translate-y-48"></div>
//           <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
//         </div>
        
//         {/* Header */}
//         <nav className="relative z-10 px-6 py-6">
//           <div className="max-w-7xl mx-auto flex justify-between items-center">
//             <div className="flex items-center space-x-3">
//               <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
//                 <Cloud className="h-8 w-8 text-white" />
//               </div>
//               <span className="text-2xl font-bold text-white">CloudStore</span>
//             </div>
//             <Button 
//               onClick={signInWithGoogle} 
//               className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-2 rounded-full shadow-lg"
//             >
//               Sign In with Google
//             </Button>
//           </div>
//         </nav>

//         {/* Hero Content */}
//         <div className="relative z-10 px-6 py-16 text-center">
//           <div className="max-w-4xl mx-auto">
//             <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
//               <Star className="w-4 h-4 text-yellow-300" />
//               <span className="text-white/90 text-sm">Trusted by 10,000+ teams worldwide</span>
//             </div>
            
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
//               The Future of<br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
//                 Cloud Storage
//               </span>
//             </h1>
            
//             <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
//               Experience seamless file sharing and team collaboration with our next-generation cloud storage platform. 
//               Built for modern teams who demand speed, security, and simplicity.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
//               <Button 
//                 onClick={signInWithGoogle}
//                 size="lg"
//                 className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-full text-lg shadow-xl"
//               >
//                 <Zap className="w-5 h-5 mr-2" />
//                 Start Free Today
//               </Button>
//               <div className="flex items-center space-x-2 text-white/70">
//                 <Check className="w-4 h-4" />
//                 <span className="text-sm">No credit card required</span>
//               </div>
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-white mb-1">10TB+</div>
//                 <div className="text-white/70 text-sm">Files Stored</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-white mb-1">50K+</div>
//                 <div className="text-white/70 text-sm">Active Users</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-white mb-1">99.9%</div>
//                 <div className="text-white/70 text-sm">Uptime</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-3xl font-bold text-white mb-1">24/7</div>
//                 <div className="text-white/70 text-sm">Support</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Features Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">
//               Everything you need, nothing you don't
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Powerful features designed for modern teams who value efficiency and collaboration
//             </p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Upload className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Lightning Fast Upload</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   Drag, drop, and upload files instantly with our advanced compression technology. Support for all file types up to 10MB.
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Users className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Team Collaboration</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   Create teams, assign roles, and collaborate seamlessly with real-time notifications and permission controls.
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Shield className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Bank-Level Security</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   End-to-end encryption, secure authentication, and compliance with international security standards.
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Download className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Instant Access</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   Access your files from anywhere, anytime with our global CDN. Preview, download, and share in seconds.
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Share className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Smart Sharing</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   Generate secure share links, set expiry dates, and track who accessed your files with detailed analytics.
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//               <CardHeader className="text-center">
//                 <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Cloud className="h-8 w-8 text-white" />
//                 </div>
//                 <CardTitle className="text-xl">Auto Sync</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-center text-gray-600">
//                   Automatic synchronization across all your devices with intelligent conflict resolution and version control.
//                 </CardDescription>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <h2 className="text-4xl font-bold text-white mb-4">
//             Ready to transform your workflow?
//           </h2>
//           <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
//             Join thousands of teams who've already made the switch to smarter file management.
//           </p>
          
//           <Button 
//             onClick={signInWithGoogle}
//             size="lg"
//             className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-12 py-4 rounded-full text-lg shadow-xl"
//           >
//             <span className="flex items-center space-x-2">
//               <svg className="w-5 h-5" viewBox="0 0 24 24">
//                 <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//               <span>Get Started for Free</span>
//             </span>
//           </Button>
          
//           <div className="mt-4 text-white/70 text-sm">
//             Free forever • No credit card • 5GB included
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-12 bg-gray-900">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <div className="flex items-center space-x-3 mb-4 md:mb-0">
//               <Cloud className="h-8 w-8 text-white" />
//               <span className="text-xl font-bold text-white">CloudStore</span>
//             </div>
            
//             <div className="flex items-center space-x-6 text-gray-400 text-sm">
//               <span className="hover:text-white cursor-pointer">Privacy</span>
//               <span className="hover:text-white cursor-pointer">Terms</span>
//               <span className="hover:text-white cursor-pointer">Support</span>
//             </div>
//           </div>
          
//           <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
//             <p>© 2024 CloudStore. Built with Next.js, Firebase, and lots of ❤️</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }




'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Users, Shield, Upload, Download, Share, Sparkles, Zap, Star, Check, ArrowRight } from 'lucide-react';

export default function Home() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && !loading) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-cyan-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-zinc-400 text-lg">Preparing the cloud...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-2xl">
              <Cloud className="h-8 w-8" />
            </div>
            <span className="text-3xl font-bold tracking-tighter">CloudStore</span>
          </div>
          
          <Button 
            onClick={signInWithGoogle} 
            variant="outline"
            className="border-white/20 hover:bg-white/10 text-white font-medium px-6"
          >
            Sign in with Google
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:60px_60px] opacity-40"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-emerald-400 font-medium">Now in Public Beta</span>
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter leading-none mb-8">
              Storage that<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400">feels like magic</span>
            </h1>

            <p className="text-2xl text-zinc-400 max-w-2xl mb-10">
              Blazing-fast, secure cloud storage with effortless collaboration. 
              Built for teams that move at the speed of now.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Button 
                onClick={signInWithGoogle}
                size="lg"
                className="bg-white text-zinc-900 hover:bg-zinc-200 font-semibold text-lg px-10 py-7 rounded-2xl flex items-center gap-3 group"
              >
                Get Started Free
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/20 hover:bg-white/5 px-8 py-7 rounded-2xl text-lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See how it works
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-8 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                No credit card
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                50GB free forever
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                Cancel anytime
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 relative mx-auto max-w-5xl">
            <div className="absolute -inset-20 bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 blur-3xl rounded-[4rem]"></div>
            
            <div className="relative bg-zinc-900 border border-white/10 rounded-3xl p-3 shadow-2xl">
              <div className="bg-zinc-950 rounded-2xl overflow-hidden">
                <div className="h-11 bg-zinc-900 flex items-center px-4 gap-2 border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <div className="mx-auto text-xs text-zinc-500">app.cloudstore.com</div>
                </div>
                
                <div className="aspect-[16/9] bg-gradient-to-br from-zinc-800 to-zinc-900 relative flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl mb-6 border border-white/20">
                      <Cloud className="w-12 h-12 text-cyan-400" />
                    </div>
                    <p className="text-2xl font-medium mb-1">Your files are safe</p>
                    <p className="text-zinc-400">Drag &amp; drop anywhere</p>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-12 -left-6 bg-zinc-800/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">project-final-v2.fig</div>
                      <div className="text-xs text-emerald-400">Uploaded just now</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-12 -right-8 bg-zinc-800/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 bg-violet-500/20 rounded-xl flex items-center justify-center">
                      <Share className="w-4 h-4" />
                    </div>
                    <div className="text-sm">Shared with team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-b border-white/10 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-75">
          <div className="text-sm font-medium tracking-widest">Trusted at</div>
          <div className="text-2xl font-light">Notion</div>
          <div className="text-2xl font-light">Vercel</div>
          <div className="text-2xl font-light">Linear</div>
          <div className="text-2xl font-light">Stripe</div>
          <div className="text-2xl font-light">OpenAI</div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium tracking-widest mb-4">
              <Sparkles className="w-4 h-4" /> POWERFUL BY DEFAULT
            </div>
            <h2 className="text-5xl font-bold tracking-tighter mb-4">
              Everything your team actually needs
            </h2>
            <p className="text-xl text-zinc-400 max-w-xl mx-auto">
              No bloated features. Just fast, beautiful tools that get out of your way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-cyan-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Upload className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Instant Uploads</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Upload files at the speed of light with resumable transfers and automatic optimization.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-current rounded-full"></div>
                  Up to 50GB per file
                </div>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-violet-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Users className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Live Collaboration</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Real-time editing, comments, and presence indicators. See who’s working where.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-emerald-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Shield className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Zero-Knowledge Security</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Your files are encrypted end-to-end. Even we can’t access them.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-amber-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Download className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Global Speed</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Edge-cached downloads from 300+ locations worldwide. Blazing fast everywhere.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 5 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-rose-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Share className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Smart Links</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Password-protected links, auto-expiry, download limits, and detailed access logs.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 6 */}
            <Card className="bg-zinc-950 border-white/10 hover:border-sky-500/50 transition-all group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Zap className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl">Seamless Sync</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  Desktop, mobile, and web apps that stay perfectly in sync. Offline-first.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 border-t border-white/10 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold tracking-tighter mb-6">
            Ready for the upgrade?
          </h2>
          <p className="text-2xl text-zinc-400 mb-10">
            Join over 35,000 teams already storing, sharing, and shipping faster.
          </p>

          <Button 
            onClick={signInWithGoogle}
            size="lg"
            className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:brightness-110 text-zinc-950 font-semibold text-xl px-14 py-8 rounded-3xl shadow-xl shadow-cyan-500/30"
          >
            Start for Free — Takes 8 seconds
          </Button>

          <p className="mt-6 text-sm text-zinc-500">50GB free • Unlimited collaborators • No hidden fees</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-2xl">
                <Cloud className="h-7 w-7" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">CloudStore</span>
            </div>

            <div className="flex gap-8 text-sm text-zinc-400">
              <a href="#" className="hover:text-white transition">Product</a>
              <a href="#" className="hover:text-white transition">Solutions</a>
              <a href="#" className="hover:text-white transition">Pricing</a>
              <a href="#" className="hover:text-white transition">Security</a>
              <a href="#" className="hover:text-white transition">Blog</a>
            </div>

            <div className="text-zinc-500 text-sm">
              © 2026 CloudStore. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}