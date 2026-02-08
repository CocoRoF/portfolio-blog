import Link from "next/link";
import { Github, Mail, Globe, BookOpen, ExternalLink } from "lucide-react";

const skills = {
  "AI/ML & Deep Learning": ["Python", "PyTorch", "HuggingFace Transformers", "TensorFlow", "DeepSpeed", "CUDA"],
  "Programming Languages": ["Python", "TypeScript", "C#", "JavaScript", "SQL"],
  "Frontend & Tools": ["React", "Svelte", "TailwindCSS", "Unity", "Stable Diffusion"],
  "Specialized Areas": ["Sentence Transformers", "BERT", "GraphSAGE", "GNN", "Knowledge Transfer"]
};

const projects = [
  {
    name: "Embedding-Is-All-RAG-Need",
    description: "RAG 시스템을 위한 임베딩 최적화 프로젝트",
    link: "https://github.com/CocoRoF/Embedding-Is-All-RAG-Need"
  },
  {
    name: "Contextifier",
    description: "AI 이해를 위한 문서 처리 시스템",
    link: "https://github.com/CocoRoF/Contextifier"
  },
  {
    name: "PlateeRAG",
    description: "TypeScript & Python 기반 RAG 시스템",
    link: "https://github.com/CocoRoF/PlateeRAG"
  }
];

const publications = [
  {
    title: "Stock Price Prediction via Discussion Forum Analysis",
    venue: "IEEE Access, 2024",
    status: "Published"
  },
  {
    title: "Real-time Live Commerce Consumer Behavior Analysis",
    venue: "Under Review",
    status: "In Review"
  },
  {
    title: "Controllable GenAI for Hotel Review Management",
    venue: "Under Review",
    status: "In Review"
  },
  {
    title: "Health Recommendation System with GraphSAGE",
    venue: "2023",
    status: "Published"
  }
];

const awards = [
  "BI Competition Grand Prize (2024, 2023)",
  "Best Paper Award, Korea Society of MIS (2024)",
  "ERP Innovation Contest Grand Prize (2023)",
  "KHU Fellowship Scholar (2022)"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-sm z-50 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            HaRyeom Jang
          </span>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  AI Researcher
                </span>
                <br />
                <span className="text-gray-300">& Full-Stack Developer</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Transforming Ideas into Intelligent Systems;<br />
                Building the Future with AI & Code.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/CocoRoF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <Github size={20} />
                  GitHub
                </a>
                <a
                  href="mailto:gkfua00@plateer.com"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Mail size={20} />
                  Contact
                </a>
                <a
                  href="https://hrletsgo.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-gray-600 hover:border-gray-400 rounded-lg transition-colors"
                >
                  <Globe size={20} />
                  Portfolio
                </a>
              </div>
            </div>
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Current Focus</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  LLM Alignment & RLHF
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  Efficient Fine-tuning (LoRA/PEFT)
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                  Multi-modal AI Systems
                </li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Info</h3>
              <ul className="space-y-3 text-gray-300">
                <li><span className="text-gray-500">Location:</span> Seoul, South Korea</li>
                <li><span className="text-gray-500">Company:</span> Plateer Inc.</li>
                <li><span className="text-gray-500">Timezone:</span> UTC +09:00</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                <h3 className="text-lg font-semibold mb-4 text-blue-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <BookOpen className="text-blue-400" size={24} />
                  <ExternalLink className="text-gray-500 group-hover:text-blue-400 transition-colors" size={20} />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                  {project.name}
                </h3>
                <p className="text-gray-400 text-sm">{project.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Publications</h2>
          <div className="space-y-4">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold mb-1">{pub.title}</h3>
                  <p className="text-gray-400 text-sm">{pub.venue}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                  pub.status === "Published"
                    ? "bg-green-900/50 text-green-400"
                    : "bg-yellow-900/50 text-yellow-400"
                }`}>
                  {pub.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Awards & Recognition</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex items-center gap-4"
              >
                <span className="text-2xl">🏆</span>
                <span>{award}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-700">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-6">
            <a href="https://github.com/CocoRoF" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="mailto:gkfua00@plateer.com" className="text-gray-400 hover:text-white transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://hrletsgo.me" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Globe size={24} />
            </a>
          </div>
          <p className="text-gray-500">© 2024 HaRyeom Jang. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
