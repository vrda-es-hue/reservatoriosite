import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Heart, Star, Baby } from 'lucide-react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Baby className="h-8 w-8 text-pink-500" />
              <h1 className="text-2xl font-bold text-gray-900">LaviBaby</h1>
            </motion.div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-pink-500 transition-colors">Início</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 transition-colors">Produtos</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 transition-colors">Sobre</a>
              <a href="#" className="text-gray-700 hover:text-pink-500 transition-colors">Contato</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <Heart className="h-6 w-6 text-gray-400 hover:text-pink-500 cursor-pointer transition-colors" />
              <ShoppingBag className="h-6 w-6 text-gray-400 hover:text-pink-500 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Roupas Especiais para
            <span className="text-pink-500 block">Momentos Especiais</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Descubra nossa coleção exclusiva de roupas infantis, feitas com amor e carinho para os pequenos mais especiais da sua vida.
          </p>
          <motion.button 
            className="bg-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-pink-600 transition-colors shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Coleção
          </motion.button>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: <Baby className="h-12 w-12 text-pink-500" />,
              title: "Conforto Premium",
              description: "Tecidos macios e respiráveis para o máximo conforto do seu bebê"
            },
            {
              icon: <Heart className="h-12 w-12 text-pink-500" />,
              title: "Feito com Amor",
              description: "Cada peça é cuidadosamente selecionada pensando no bem-estar infantil"
            },
            {
              icon: <Star className="h-12 w-12 text-pink-500" />,
              title: "Qualidade Superior",
              description: "Materiais de alta qualidade que resistem ao tempo e às brincadeiras"
            }
          ].map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Product Preview */}
        <motion.div 
          className="bg-white rounded-3xl p-8 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Produtos em Destaque
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div 
                key={item}
                className="bg-gray-100 rounded-2xl p-6 text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl mb-4 flex items-center justify-center">
                  <Baby className="h-16 w-16 text-pink-400" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Produto {item}</h4>
                <p className="text-gray-600 text-sm mb-3">Descrição do produto</p>
                <p className="text-pink-500 font-bold text-lg">R$ 89,90</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Baby className="h-8 w-8 text-pink-500" />
              <h3 className="text-2xl font-bold">LaviBaby</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Roupas infantis com amor e qualidade para os momentos mais especiais
            </p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">Política de Privacidade</a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">Termos de Uso</a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App