import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2, TrendingUp, DollarSign, Pill, FlaskConical, Trophy, Target } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

interface MarketOpportunity {
  source: string
  brand_name: string
  ingredient: string
  type: string
  competitors: number
  score: number
  status: string
}

interface ScanResponse {
  opportunities: MarketOpportunity[]
  total_count: number
  biologics_count: number
  small_molecules_count: number
}

type FilterType = 'all' | 'biologics' | 'generics'

function App() {
  const [opportunities, setOpportunities] = useState<MarketOpportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<FilterType>('all')
  const [stats, setStats] = useState({
    total: 0,
    biologics: 0,
    smallMolecules: 0
  })

  useEffect(() => {
    fetchOpportunities()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  const fetchOpportunities = async () => {
    setLoading(true)
    setError(null)
    try {
      const filterParam = filter !== 'all' ? `?filter_type=${filter}` : ''
      const response = await fetch(`${API_URL}/api/opportunities${filterParam}`)
      if (!response.ok) {
        throw new Error('Failed to fetch opportunities')
      }
      const data: ScanResponse = await response.json()
      setOpportunities(data.opportunities)
      setStats({
        total: data.total_count,
        biologics: data.biologics_count,
        smallMolecules: data.small_molecules_count
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getPotentialValue = (score: number, type: string) => {
    if (type === 'Biologic' && score >= 110) {
      return { label: '$$$ High Cap', icon: <DollarSign className="w-4 h-4" />, color: 'text-green-600' }
    } else if (score >= 100) {
      return { label: '$$ Med Cap', icon: <DollarSign className="w-4 h-4" />, color: 'text-yellow-600' }
    } else {
      return { label: '$ Low Cap', icon: <DollarSign className="w-4 h-4" />, color: 'text-gray-500' }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Gold Rush
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Discover drug market opportunities where patents have expired but competition is low
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Opportunities</p>
                  <p className="text-3xl font-bold text-white">{stats.total}</p>
                </div>
                <Target className="w-10 h-10 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 border-purple-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-300 text-sm">Biologics</p>
                  <p className="text-3xl font-bold text-white">{stats.biologics}</p>
                </div>
                <FlaskConical className="w-10 h-10 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 border-orange-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-300 text-sm">Small Molecules</p>
                  <p className="text-3xl font-bold text-white">{stats.smallMolecules}</p>
                </div>
                <Pill className="w-10 h-10 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <Tabs value={filter} onValueChange={(value) => setFilter(value as FilterType)} className="w-full">
            <TabsList className="bg-slate-800 border border-slate-700">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black"
              >
                All Opportunities
              </TabsTrigger>
              <TabsTrigger 
                value="biologics"
                className="data-[state=active]:bg-purple-500 data-[state=active]:text-white"
              >
                <FlaskConical className="w-4 h-4 mr-2" />
                Biologics Only
              </TabsTrigger>
              <TabsTrigger 
                value="generics"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
              >
                <Pill className="w-4 h-4 mr-2" />
                Generics Only
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-yellow-400" />
            <span className="ml-3 text-slate-400">Scanning markets...</span>
          </div>
        )}

        {error && (
          <Card className="bg-red-900/20 border-red-700">
            <CardContent className="pt-6">
              <p className="text-red-400">{error}</p>
            </CardContent>
          </Card>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {opportunities.map((opportunity, index) => {
              const isBiologic = opportunity.type === 'Biologic'
              const potentialValue = getPotentialValue(opportunity.score, opportunity.type)
              
              return (
                <Card 
                  key={`${opportunity.brand_name}-${index}`}
                  className={`
                    transition-all duration-300 hover:scale-105 hover:shadow-xl
                    ${isBiologic 
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-600 border-purple-400' 
                      : 'bg-white border-2 border-orange-400'
                    }
                  `}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className={`text-lg font-bold ${isBiologic ? 'text-white' : 'text-slate-800'}`}>
                        {opportunity.brand_name}
                      </CardTitle>
                      <Badge 
                        variant="secondary"
                        className={`
                          ${isBiologic 
                            ? 'bg-white/20 text-white border-white/30' 
                            : 'bg-orange-100 text-orange-700 border-orange-300'
                          }
                        `}
                      >
                        {isBiologic ? (
                          <><FlaskConical className="w-3 h-3 mr-1" /> Biologic</>
                        ) : (
                          <><Pill className="w-3 h-3 mr-1" /> Small Molecule</>
                        )}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className={`text-sm ${isBiologic ? 'text-purple-200' : 'text-slate-500'}`}>
                          Ingredient
                        </p>
                        <p className={`font-medium ${isBiologic ? 'text-white' : 'text-slate-700'}`}>
                          {opportunity.ingredient}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-sm ${isBiologic ? 'text-purple-200' : 'text-slate-500'}`}>
                            Competitors
                          </p>
                          <p className={`font-bold text-xl ${isBiologic ? 'text-white' : 'text-slate-800'}`}>
                            {opportunity.competitors}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className={`text-sm ${isBiologic ? 'text-purple-200' : 'text-slate-500'}`}>
                            Score
                          </p>
                          <div className="flex items-center gap-1">
                            <TrendingUp className={`w-4 h-4 ${isBiologic ? 'text-green-300' : 'text-green-600'}`} />
                            <p className={`font-bold text-xl ${isBiologic ? 'text-white' : 'text-slate-800'}`}>
                              {opportunity.score}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`
                        flex items-center justify-between pt-3 border-t
                        ${isBiologic ? 'border-white/20' : 'border-slate-200'}
                      `}>
                        <Badge 
                          className={`
                            ${isBiologic 
                              ? 'bg-yellow-400 text-black' 
                              : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black'
                            }
                          `}
                        >
                          <Trophy className="w-3 h-3 mr-1" />
                          {opportunity.status}
                        </Badge>
                        
                        <div className={`flex items-center gap-1 ${potentialValue.color}`}>
                          {potentialValue.icon}
                          <span className={`text-sm font-medium ${isBiologic ? 'text-green-300' : ''}`}>
                            {potentialValue.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {!loading && !error && opportunities.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="pt-6 text-center">
              <p className="text-slate-400">No opportunities found for the selected filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App
