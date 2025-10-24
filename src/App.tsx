import { useState, useMemo } from 'react';
import { RiverSelector } from './components/RiverSelector';
import { ConditionsDashboard } from './components/ConditionsDashboard';
import { InsectHatchInfo } from './components/InsectHatchInfo';
import { FlyRecommendations } from './components/FlyRecommendations';
import { FishingAdvice } from './components/FishingAdvice';
import { MapView } from './components/MapView';
import { AIValidation } from './components/AIValidation';
import { washingtonRivers, getCurrentWeather, getSeasonalInsects, getFlyRecommendations } from './data/mockData';
import { validateRecommendations, OllamaValidation } from './services/ollamaService';
import { River, FlyRecommendation } from './types';
import { Button } from './components/ui/button';
import { ChevronDown, Home } from 'lucide-react';
import splashImage from 'figma:asset/2641cbb05bf8808dc516cd523acf86bc9f8bec82.png';
import logoImage from 'figma:asset/ca61b8a029d37dcf3580df151f8f2ab1ad174b1b.png';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedRiverId, setSelectedRiverId] = useState<string | null>(null);
  const [selectedFly, setSelectedFly] = useState<FlyRecommendation | null>(null);
  const [aiValidation, setAiValidation] = useState<OllamaValidation | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const selectedRiver = useMemo(
    () => washingtonRivers.find(r => r.id === selectedRiverId) || null,
    [selectedRiverId]
  );

  const weather = useMemo(
    () => selectedRiverId ? getCurrentWeather(selectedRiverId) : null,
    [selectedRiverId]
  );

  const insects = useMemo(
    () => getSeasonalInsects(new Date().getMonth()),
    []
  );

  const flyRecommendations = useMemo(
    () => {
      if (!weather || !selectedRiver) return [];
      return getFlyRecommendations(weather, insects, selectedRiver.flowStatus || 'optimal');
    },
    [weather, insects, selectedRiver]
  );

  const handleRiverSelect = (riverId: string) => {
    setSelectedRiverId(riverId);
    setSelectedFly(null);
    setAiValidation(null);
  };

  const handleFlySelect = (fly: FlyRecommendation) => {
    setSelectedFly(fly);
  };

  const handleValidate = async () => {
    if (!selectedRiver || !weather) return;

    setIsValidating(true);
    try {
      const validation = await validateRecommendations({
        river: selectedRiver,
        weather,
        insects,
        recommendations: flyRecommendations
      });
      setAiValidation(validation);
    } catch (error) {
      console.error('Validation error:', error);
    } finally {
      setIsValidating(false);
    }
  };

  const handleHomeClick = () => {
    setSelectedRiverId(null);
    setSelectedFly(null);
    setAiValidation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Splash Screen
  if (showSplash) {
    return (
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${splashImage})`
          }}
        />
        <div className="absolute inset-0 bg-overlay-dark" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-2xl">
          {/* Logo Circle */}
          <div className="mb-8 mx-auto w-40 h-40 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/20 flex items-center justify-center overflow-hidden">
            <img 
              src={logoImage} 
              alt="Trout Science Logo" 
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-white text-5xl md:text-6xl mb-4 text-shadow">
            Trout Science
          </h1>
          <p className="text-white/90 text-xl mb-12 text-shadow">
            Washington State Fly Fishing Intelligence
          </p>

          <Button
            onClick={() => setShowSplash(false)}
            size="lg"
            className="bg-white/20 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/30 px-8 py-6 text-lg rounded-full"
          >
            Get Started
          </Button>

          <div className="mt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 text-white/60 mx-auto" />
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-white/60 text-sm">
            Conservation • Science • Dry Flies
          </p>
        </div>
      </div>
    );
  }

  // Main Application
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Header with Background */}
      <header className="relative h-64 md:h-80 bg-cover bg-center" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1571411185401-e1e1682a2677?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm91dCUyMGZpc2glMjBzd2ltbWluZyUyMHdhdGVyfGVufDF8fHx8MTc2MTM0MDMyNXww&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="absolute inset-0 bg-overlay-light" />
        <div className="relative z-10 h-full flex flex-col justify-end pb-8 px-6">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-white text-4xl md:text-5xl mb-2 text-shadow">
              Trout Science
            </h2>
            <p className="text-white/90 text-lg text-shadow">
              Real-time conditions for informed decisions on the water
            </p>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              {/* Logo/Brand */}
              <div className="flex items-center gap-2">
                <img 
                  src={logoImage} 
                  alt="Trout Science Logo" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold text-lg text-primary">Trout Science</span>
              </div>
            </div>

            {/* Navigation Items */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleHomeClick}
                className="text-primary hover:text-primary hover:bg-primary/10"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* River Selection Card */}
        <div className="mb-8">
          <div className="glass-card rounded-2xl p-6 shadow-xl">
            <RiverSelector
              rivers={washingtonRivers}
              selectedRiver={selectedRiver}
              onRiverSelect={handleRiverSelect}
            />
          </div>
        </div>

        {selectedRiver && weather ? (
          <div className="space-y-6">
            {/* Map and Conditions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MapView river={selectedRiver} />
              <ConditionsDashboard weather={weather} river={selectedRiver} />
            </div>

            {/* Insects and Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InsectHatchInfo insects={insects} />
              <FlyRecommendations
                recommendations={flyRecommendations}
                selectedFly={selectedFly}
                onSelectFly={handleFlySelect}
              />
            </div>

            {/* AI Validation */}
            {flyRecommendations.length > 0 && (
              <AIValidation
                validation={aiValidation}
                onValidate={handleValidate}
                isLoading={isValidating}
              />
            )}

            {/* Fishing Advice */}
            {selectedFly && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <FishingAdvice selectedFly={selectedFly} river={selectedRiver} />
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-12 text-center shadow-xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
              <img 
                src={logoImage} 
                alt="Trout Science Logo" 
                className="w-full h-full object-cover opacity-60"
              />
            </div>
            <h3 className="text-2xl mb-3 text-foreground">Select a River to Begin</h3>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
              Choose a Washington State river from above to view current conditions, 
              insect hatches, and get personalized fly recommendations.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-2xl mb-4">Conservation Through Science</h3>
          <p className="mb-4 max-w-2xl mx-auto leading-relaxed opacity-90">
            Trout Science combines real-time environmental data with entomology to help anglers 
            make informed decisions on the water.
          </p>
          <p className="text-sm opacity-75">
            Always follow local fishing regulations and practice catch-and-release when appropriate.
          </p>
          <div className="mt-8 pt-8 border-t border-white/20 text-sm opacity-60">
            <p>Mock Data Mode: Simulating USGS (river flow), NOAA (weather), and CalTopo (mapping) APIs</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
