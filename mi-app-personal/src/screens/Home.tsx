// src/screens/Home.tsx
import { SafeAreaView, ScrollView, View, Text, Image, FlatList } from 'react-native' 
import { SkillCard } from '../components/SkillCard'
import { ProjectCard } from '../components/ProjectCard'
import { formatTextForDisplay } from '../utils/helpers'

// Interfaces TypeScript
interface ContactInfo {
  icon: string
  label: string
  value: string
}
interface Skill {
  id: string
  emoji: string
  name: string
  level?: string
}
interface Project {
  id: string
  emoji: string
  title: string
  description: string
  tags: string[]
}

// DATOS PERSONALES (¡Cámbialos por los tuyos!)
const personalInfo = {
  name: 'Laura Yepes',
  title: ' Developer ',
  avatar: 'https://i.pravatar.cc/150?img=47', 
  bio: 'Soy una apasionada por la tecnología y el diseño. Disfruto construyendo aplicaciones móviles que no solo sean funcionales, sino también hermosas e intuitivas. Mi foco es crear experiencias de usuario memorables. ¡Lista para mi primer gran proyecto!',
}

const contacts: ContactInfo[] = [
  { icon: '📧', label: 'Email', value: 'laurayeps23@gmail.com' },
  { icon: '📍', label: 'Ubicación', value: 'Bogota D.C, Colombia' },
  { icon: '🔗', label: 'Portfolio/Web', value: 'laurayepes.dev' },
]

const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React Native' },
  { id: '2', emoji: '🎨', name: 'TailwindCSS/NativeWind' },
  { id: '3', emoji: '📘', name: 'TypeScript' },
  { id: '4', emoji: '📱', name: 'Expo' },
  { id: '5', emoji: '💻', name: 'JavaScript ES6+' },
  { id: '6', emoji: '✨', name: 'Figma & Diseño UX' },
]

const projects: Project[] = [
  {
    id: '1',
    emoji: '🌸',
    title: 'Mi Diario Digital',
    description: 'App para llevar un registro de emociones y pensamientos diarios, con un diseño floral y femenino.',
    tags: ['React Native', 'TypeScript', 'Tailwind'],
  },
  {
    id: '2',
    emoji: '🛍️',
    title: 'Tienda de Accesorios (UI)',
    description: 'Prototipo de UI/UX de una tienda de accesorios online, enfocada en la experiencia de compra móvil.',
    tags: ['Figma', 'React Native'],
  },
  {
    id: '3',
    emoji: '🧘',
    title: 'Guía de Meditación',
    description: 'Mini-aplicación con temporizador y sonidos relajantes para guiar sesiones de meditación.',
    tags: ['React Native', 'useState'],
  },
]

export function Home() {
  
  
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
    
        <View className="bg-purple-600 h-48 items-center justify-end pb-10">
          
          <Text className="text-white text-3xl font-bold">
            {formatTextForDisplay('Mi App Personal')} 
          </Text>
        </View>

       
        <View className="items-center -mt-16">
          <Image
            source={{ uri: personalInfo.avatar }}
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
          />
        </View>

        <View className="items-center mt-4 px-5">
          <Text className="text-3xl font-bold text-gray-900">
            {personalInfo.name}
          </Text>
          <Text className="text-lg text-purple-700 mt-1 font-semibold"> 
            {personalInfo.title}
          </Text>
        </View>

        
        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          {contacts.map((contact, index) => (
            <View
              key={index}
              className={`flex-row items-center ${
                index < contacts.length - 1 ? 'mb-4' : ''
              }`}
            >
              <Text className="text-2xl mr-3">{contact.icon}</Text>
              <View className="flex-1">
                <Text className="text-sm text-gray-500">{contact.label}</Text>
                <Text className="text-base text-gray-900 font-medium">
                  {contact.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-3">✨ Sobre Mí</Text>
          <Text className="text-base text-gray-600 leading-6">
            {personalInfo.bio}
          </Text>
        </View>

        <View className="h-px bg-purple-200 mx-5 my-8" />

        <View className="mx-5">
          <Text className="text-2xl font-bold text-gray-900 mb-4">
            💡 Mis Habilidades
          </Text>
          {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
          ))}
        </View>

        <View className="h-px bg-purple-200 mx-5 my-8" />

        <View className="mx-5 mb-10">
          <Text className="text-2xl font-bold text-gray-900 mb-4">
            💖 Mis Proyectos
          </Text>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              emoji={project.emoji}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}