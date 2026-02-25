import { motion } from 'motion/react';

const links = [
  {
    id: 'parceiro',
    url: 'https://captura.life360parceiros.com.br/',
    image: 'http://life360parceiros.com.br/wp-content/uploads/2026/02/quero-ser-parceiro-life.png',
    alt: 'Quero ser Parceiro Life',
  },
  {
    id: 'empreendedor',
    url: 'https://parceiros.life360parceiros.com.br/#plans',
    image: 'http://life360parceiros.com.br/wp-content/uploads/2026/02/quero-ser-empreendedor.png',
    alt: 'Quero ser Empreendedor',
  },
  {
    id: 'business',
    url: 'https://parceiros.life360parceiros.com.br/#plans',
    image: 'http://life360parceiros.com.br/wp-content/uploads/2026/02/quero-ser-business.png',
    alt: 'Quero ser Business',
  },
  {
    id: 'plataforma',
    url: 'https://parceiros.life360parceiros.com.br/',
    image: 'http://life360parceiros.com.br/wp-content/uploads/2026/02/conheca-na-plataforma.png',
    alt: 'Conheça na Plataforma',
  },
  {
    id: 'comunidade',
    url: 'https://chat.whatsapp.com/G720XYiM1I2HMMB20nMwX6',
    image: 'http://life360parceiros.com.br/wp-content/uploads/2026/02/comunidade.png',
    alt: 'Comunidade',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-black bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-black to-black flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <img 
            src="http://life360parceiros.com.br/wp-content/uploads/2026/02/versao-1-dourada.png" 
            alt="Life360 Parceiros Logo" 
            className="h-32 w-auto object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-5"
        >
          {links.map((link, index) => (
            <motion.a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full overflow-hidden rounded-2xl shadow-lg hover:shadow-yellow-900/20 transition-shadow bg-zinc-900/50 backdrop-blur-sm border border-white/5"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: 0.1 * index + 0.3,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <img 
                src={link.image} 
                alt={link.alt} 
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </motion.a>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="pt-8 text-center"
        >
          <p className="text-white/30 text-xs font-medium tracking-wider uppercase">
            © {new Date().getFullYear()} Life360 Parceiros
          </p>
        </motion.div>
      </div>
    </div>
  );
}
