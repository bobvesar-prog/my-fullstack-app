import { useState } from "react";
import { Box, Smartphone, Shirt, Users, Shield, Rocket, Heart } from "lucide-react";
import ToolCard from "@/components/tool-card";
import IosPortingModal from "@/components/ios-porting-modal";
import CustomCapeModal from "@/components/custom-cape-modal";
import MultiplePersonasModal from "@/components/multiple-personas-modal";

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (modalName: string) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen bg-gaming-dark text-gray-100">
      {/* Header */}
      <header className="bg-gaming-gray border-b border-gaming-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gaming-accent rounded-lg flex items-center justify-center">
                <Box className="w-5 h-5 text-gaming-dark" />
              </div>
              <h1 className="text-xl font-bold text-gray-100" data-testid="app-title">
                Minecraft Tools
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-gaming-accent transition-colors">
                Tools
              </a>
              <a href="#" className="text-gray-300 hover:text-gaming-accent transition-colors">
                Tutorials
              </a>
              <a href="#" className="text-gray-300 hover:text-gaming-accent transition-colors">
                Support
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main 
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-all duration-300 ${
          activeModal ? 'blur-sm pointer-events-none' : ''
        }`}
        data-testid="main-content"
      >
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            Minecraft <span className="text-gaming-accent">Modding Tools</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Professional tools for iOS porting, custom cape creation, and multiple persona management. 
            Streamline your Minecraft modding workflow with our comprehensive toolkit.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ToolCard
            title="iOS Porting"
            description="Convert your Minecraft packs for iOS compatibility. Automatically handles manifest updates and encryption."
            icon={<Smartphone />}
            gradient="bg-gradient-to-br from-gaming-accent to-gaming-emerald"
            buttonText="Start iOS Porting"
            buttonColor="bg-gaming-accent hover:bg-gaming-emerald text-gaming-dark"
            onClick={() => openModal('ios-porting')}
          />

          <ToolCard
            title="Custom Capes"
            description="Create custom capes using various templates. Upload your PNG design and generate cape packs."
            icon={<Shirt />}
            gradient="bg-gradient-to-br from-purple-500 to-pink-500"
            buttonText="Create Cape"
            buttonColor="bg-purple-500 hover:bg-purple-600 text-white"
            onClick={() => openModal('custom-capes')}
          />

          <ToolCard
            title="Multiple Personas"
            description="Manage multiple character personas using marketplace packs and cache files."
            icon={<Users />}
            gradient="bg-gradient-to-br from-blue-500 to-cyan-500"
            buttonText="Manage Personas"
            buttonColor="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={() => openModal('multiple-personas')}
          />
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-100 mb-12">
            Why Choose Our Tools?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-gaming-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-gaming-dark" />
              </div>
              <h4 className="text-xl font-semibold text-gray-100 mb-2">Secure Processing</h4>
              <p className="text-gray-400">All file processing happens locally with enterprise-grade security.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gaming-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-6 h-6 text-gaming-dark" />
              </div>
              <h4 className="text-xl font-semibold text-gray-100 mb-2">Lightning Fast</h4>
              <p className="text-gray-400">Optimized algorithms for quick processing and instant downloads.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gaming-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-gaming-dark" />
              </div>
              <h4 className="text-xl font-semibold text-gray-100 mb-2">Easy to Use</h4>
              <p className="text-gray-400">Intuitive interface designed for both beginners and professionals.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <IosPortingModal 
        isOpen={activeModal === 'ios-porting'} 
        onClose={closeModal} 
      />
      
      <CustomCapeModal 
        isOpen={activeModal === 'custom-capes'} 
        onClose={closeModal} 
      />
      
      <MultiplePersonasModal 
        isOpen={activeModal === 'multiple-personas'} 
        onClose={closeModal} 
      />
    </div>
  );
}
