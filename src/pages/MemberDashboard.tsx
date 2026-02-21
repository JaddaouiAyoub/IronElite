import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  TrendingUp, 
  User, 
  Settings, 
  LogOut,
  Dumbbell,
  Flame,
  Clock,
  Trophy,
  ChevronRight,
  Bell
} from 'lucide-react';
import { 
  userStats, 
  workoutSessions, 
  weeklyProgressData, 
  monthlyStatsData 
} from '@/data/mockData';
import { ScrollReveal } from '@/components/ui';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Calendar, label: 'Planning', active: false },
  { icon: TrendingUp, label: 'Statistiques', active: false },
  { icon: User, label: 'Profil', active: false },
  { icon: Settings, label: 'Paramètres', active: false },
];

const quickStats = [
  { icon: Dumbbell, label: 'Workouts', value: userStats.workoutsCompleted, color: 'text-blue-400', bgColor: 'bg-blue-400/10' },
  { icon: Flame, label: 'Calories', value: `${(userStats.caloriesBurned / 1000).toFixed(1)}K`, color: 'text-orange-400', bgColor: 'bg-orange-400/10' },
  { icon: Clock, label: 'Minutes', value: `${(userStats.minutesTrained / 60).toFixed(0)}h`, color: 'text-green-400', bgColor: 'bg-green-400/10' },
  { icon: Trophy, label: 'Records', value: userStats.personalRecords, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10' },
];

export function MemberDashboard() {
  return (
    <main className="relative pt-24 pb-20 min-h-screen bg-elite-dark">
      <div className="container-premium">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <ScrollReveal className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-28">
              {/* User Card */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 mb-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-elite-red"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop')`,
                    }}
                  />
                  <div>
                    <div className="text-white font-semibold">Alexandre Martin</div>
                    <div className="text-elite-muted text-sm">Membre Premium</div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {sidebarItems.map((item) => (
                  <motion.button
                    key={item.label}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      item.active
                        ? 'bg-elite-red/10 text-elite-red border border-elite-red/20'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </nav>

              {/* Logout */}
              <motion.button
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white/70 hover:bg-white/5 transition-all mt-6"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Déconnexion</span>
              </motion.button>
            </div>
          </ScrollReveal>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <ScrollReveal>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-heading-2 text-white mb-1">
                    Bonjour, Alexandre !
                  </h1>
                  <p className="text-elite-muted">
                    Vous avez {workoutSessions.filter(w => !w.completed).length} entraînements prévus cette semaine.
                  </p>
                </div>
                <motion.button
                  className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-elite-red rounded-full text-xs flex items-center justify-center">
                    3
                  </span>
                </motion.button>
              </div>
            </ScrollReveal>

            {/* Quick Stats */}
            <ScrollReveal delay={0.1}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {quickStats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/5"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${stat.bgColor} mb-3`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-elite-muted">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Weekly Progress */}
              <ScrollReveal delay={0.2}>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-semibold mb-6">Progression hebdomadaire</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyProgressData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                          dataKey="label" 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={12}
                          tickLine={false}
                        />
                        <YAxis 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1C1F26',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                          }}
                          labelStyle={{ color: '#fff' }}
                          itemStyle={{ color: '#E10600' }}
                        />
                        <Bar 
                          dataKey="value" 
                          fill="#E10600" 
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </ScrollReveal>

              {/* Monthly Trend */}
              <ScrollReveal delay={0.3}>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-semibold mb-6">Tendance mensuelle</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={monthlyStatsData}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#E10600" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#E10600" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                          dataKey="label" 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={12}
                          tickLine={false}
                        />
                        <YAxis 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1C1F26',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                          }}
                          labelStyle={{ color: '#fff' }}
                          itemStyle={{ color: '#E10600' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#E10600" 
                          fillOpacity={1} 
                          fill="url(#colorValue)" 
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Upcoming Workouts */}
            <ScrollReveal delay={0.4}>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white font-semibold">Prochains entraînements</h3>
                  <motion.button
                    className="text-elite-red text-sm font-medium flex items-center gap-1"
                    whileHover={{ x: 4 }}
                  >
                    Voir tout
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>

                <div className="space-y-3">
                  {workoutSessions.map((session, index) => (
                    <motion.div
                      key={session.id}
                      className={`flex items-center justify-between p-4 rounded-xl ${
                        session.completed 
                          ? 'bg-white/5' 
                          : 'bg-elite-red/5 border border-elite-red/10'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${
                          session.completed 
                            ? 'bg-white/5 text-white/50' 
                            : 'bg-elite-red/10 text-elite-red'
                        }`}>
                          <Dumbbell className="w-6 h-6" />
                        </div>
                        <div>
                          <div className={`font-medium ${session.completed ? 'text-white/50 line-through' : 'text-white'}`}>
                            {session.name}
                          </div>
                          <div className="text-sm text-elite-muted flex items-center gap-2">
                            <span>{session.type}</span>
                            <span>•</span>
                            <span>{session.duration} min</span>
                            <span>•</span>
                            <span>{session.exercises} exercices</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {session.completed ? (
                          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                            Terminé
                          </span>
                        ) : (
                          <motion.button
                            className="px-4 py-2 rounded-xl bg-elite-red text-white text-sm font-medium"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Démarrer
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </main>
  );
}
