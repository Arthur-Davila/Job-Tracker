import React, { useState } from 'react';
import { Search, Filter, X, MapPin, Briefcase, Globe, DollarSign, ExternalLink } from 'lucide-react';

interface JobResult {
  id: string;
  title: string;
  company: string;
  location: string;
  level: string;
  isRemote: boolean;
  salary?: string;
  requirements: string[];
  source: string;
  sourceIcon: string;
  url: string;
  postedDate: string;
  description?: string;
}

const SearchPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [level, setLevel] = useState('all');
  const [location, setLocation] = useState('');
  const [isRemote, setIsRemote] = useState(false);
  const [results, setResults] = useState<JobResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Mock data para demonstração
  const mockResults: JobResult[] = [
    {
      id: '1',
      title: 'Desenvolvedor React Junior',
      company: 'Tech Solutions',
      location: 'São Paulo - SP',
      level: 'Júnior',
      isRemote: true,
      salary: 'R$ 4.500 - R$ 6.000',
      requirements: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
      source: 'Gupy',
      sourceIcon: '🏢',
      url: 'https://portal.gupy.io/job/123',
      postedDate: new Date().toISOString(),
      description: 'Desenvolvimento de aplicações web com React e TypeScript. Trabalho remoto com horário flexível.'
    },
    {
      id: '2',
      title: 'Estagiário de Desenvolvimento',
      company: 'Startup Inovação',
      location: 'Remoto',
      level: 'Estágio',
      isRemote: true,
      salary: 'R$ 2.000 + Benefícios',
      requirements: ['JavaScript', 'HTML', 'CSS', 'Git'],
      source: 'CIEE',
      sourceIcon: '🎓',
      url: 'https://portal.ciee.org.br/vaga/456',
      postedDate: new Date().toISOString(),
      description: 'Oportunidade de estágio para desenvolvimento web. Aprendizado prático com mentoria.'
    },
    {
      id: '3',
      title: 'Desenvolvedor Full Stack Pleno',
      company: 'Global Tech',
      location: 'Rio de Janeiro - RJ',
      level: 'Pleno',
      isRemote: false,
      salary: 'R$ 8.000 - R$ 10.000',
      requirements: ['Node.js', 'React', 'MongoDB', 'AWS'],
      source: 'Glassdoor',
      sourceIcon: '💼',
      url: 'https://www.glassdoor.com.br/vaga/789',
      postedDate: new Date().toISOString(),
      description: 'Desenvolvimento full stack com Node.js e React. Ambiente dinâmico com equipe ágil.'
    },
    {
      id: '4',
      title: 'Desenvolvedor Mobile Junior',
      company: 'App Creators',
      location: 'Remoto',
      level: 'Júnior',
      isRemote: true,
      salary: 'R$ 5.000 - R$ 7.000',
      requirements: ['React Native', 'TypeScript', 'Firebase'],
      source: 'Gupy',
      sourceIcon: '🏢',
      url: 'https://portal.gupy.io/job/321',
      postedDate: new Date().toISOString(),
      description: 'Desenvolvimento de aplicativos mobile com React Native. Projetos internacionais.'
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      company: 'Cloud Solutions',
      location: 'Belo Horizonte - MG',
      level: 'Pleno',
      isRemote: true,
      salary: 'R$ 9.000 - R$ 12.000',
      requirements: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
      source: 'Glassdoor',
      sourceIcon: '💼',
      url: 'https://www.glassdoor.com.br/vaga/654',
      postedDate: new Date().toISOString(),
      description: 'Gerenciamento de infraestrutura em nuvem. Automação e otimização de processos.'
    },
    {
      id: '6',
      title: 'Analista de Dados Junior',
      company: 'Data Analytics',
      location: 'Remoto',
      level: 'Júnior',
      isRemote: true,
      salary: 'R$ 4.000 - R$ 5.500',
      requirements: ['Python', 'SQL', 'Power BI', 'Excel'],
      source: 'CIEE',
      sourceIcon: '🎓',
      url: 'https://portal.ciee.org.br/vaga/987',
      postedDate: new Date().toISOString(),
      description: 'Análise de dados e criação de dashboards. Trabalho com grandes volumes de dados.'
    },
    {
      id: '7',
      title: 'Desenvolvedor Java Junior',
      company: 'Sistema Tech',
      location: 'Curitiba - PR',
      level: 'Júnior',
      isRemote: false,
      salary: 'R$ 4.500 - R$ 6.000',
      requirements: ['Java', 'Spring Boot', 'MySQL', 'REST'],
      source: 'Gupy',
      sourceIcon: '🏢',
      url: 'https://portal.gupy.io/job/147',
      postedDate: new Date().toISOString(),
      description: 'Desenvolvimento back-end com Java e Spring. Sistema de alto desempenho.'
    },
    {
      id: '8',
      title: 'Estagiário de QA',
      company: 'Quality First',
      location: 'São Paulo - SP',
      level: 'Estágio',
      isRemote: false,
      salary: 'R$ 1.800 + Benefícios',
      requirements: ['Testes Manuais', 'Testes Automatizados', 'Selenium'],
      source: 'CIEE',
      sourceIcon: '🎓',
      url: 'https://portal.ciee.org.br/vaga/258',
      postedDate: new Date().toISOString(),
      description: 'Estágio em garantia de qualidade de software. Aprendizado em metodologias ágeis.'
    },
    {
      id: '9',
      title: 'Frontend Developer Sênior',
      company: 'Digital Agency',
      location: 'Remoto',
      level: 'Sênior',
      isRemote: true,
      salary: 'R$ 12.000 - R$ 15.000',
      requirements: ['React', 'Next.js', 'TypeScript', 'GraphQL'],
      source: 'Glassdoor',
      sourceIcon: '💼',
      url: 'https://www.glassdoor.com.br/vaga/369',
      postedDate: new Date().toISOString(),
      description: 'Desenvolvimento frontend com Next.js e TypeScript. Liderança técnica.'
    },
    {
      id: '10',
      title: 'Estagiário em Data Science',
      company: 'Tech Analytics',
      location: 'Remoto',
      level: 'Estágio',
      isRemote: true,
      salary: 'R$ 2.200 + Benefícios',
      requirements: ['Python', 'SQL', 'Machine Learning', 'Pandas'],
      source: 'CIEE',
      sourceIcon: '🎓',
      url: 'https://portal.ciee.org.br/vaga/753',
      postedDate: new Date().toISOString(),
      description: 'Estágio em ciência de dados com foco em machine learning.'
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    setHasSearched(true);

    // Simula carregamento de 1 segundo
    setTimeout(() => {
      let filtered = [...mockResults];

      // Filtrar por palavra-chave (se tiver)
      if (keyword.trim()) {
        filtered = filtered.filter(job => 
          job.title.toLowerCase().includes(keyword.toLowerCase()) ||
          job.company.toLowerCase().includes(keyword.toLowerCase()) ||
          job.requirements.some(req => req.toLowerCase().includes(keyword.toLowerCase()))
        );
      }

      // Filtrar por nível
      if (level !== 'all') {
        const levelMap: Record<string, string> = {
          'estagio': 'Estágio',
          'trainee': 'Trainee',
          'junior': 'Júnior',
          'pleno': 'Pleno',
          'senior': 'Sênior'
        };
        filtered = filtered.filter(job => job.level === levelMap[level]);
      }

      // Filtrar por localização
      if (location.trim()) {
        filtered = filtered.filter(job => 
          job.location.toLowerCase().includes(location.toLowerCase())
        );
      }

      // Filtrar por remoto
      if (isRemote) {
        filtered = filtered.filter(job => job.isRemote);
      }

      setResults(filtered);
      setIsLoading(false);
    }, 1000);
  };

  const clearFilters = () => {
    setKeyword('');
    setLevel('all');
    setLocation('');
    setIsRemote(false);
    setResults([]);
    setHasSearched(false);
    setShowFilters(false);
  };

  const getLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      'Estágio': 'bg-purple-100 text-purple-700 border-purple-200',
      'Trainee': 'bg-blue-100 text-blue-700 border-blue-200',
      'Júnior': 'bg-emerald-100 text-emerald-700 border-emerald-200',
      'Pleno': 'bg-amber-100 text-amber-700 border-amber-200',
      'Sênior': 'bg-rose-100 text-rose-700 border-rose-200'
    };
    return colors[level] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const getLevelEmoji = (level: string) => {
    const emojis: Record<string, string> = {
      'Estágio': '🎓',
      'Trainee': '📚',
      'Júnior': '🚀',
      'Pleno': '💪',
      'Sênior': '⭐'
    };
    return emojis[level] || '📌';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Search className="w-8 h-8 text-blue-500" />
          Pesquisar Vagas
        </h1>
        <p className="text-slate-500 mt-1">
          Encontre vagas em múltiplas fontes como Gupy, Glassdoor, CIEE e mais
        </p>
      </div>

      {/* Barra de Pesquisa */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-blue-100/50 shadow-xl shadow-blue-500/5">
        <form onSubmit={handleSearch}>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Pesquisar vagas (ex: React, Estágio, Desenvolvedor...) - Deixe vazio para ver todas"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center min-w-[140px]"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Buscando...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Buscar
                </>
              )}
            </button>
          </div>

          {/* Filtros */}
          <div className="mt-4 flex items-center gap-4 flex-wrap">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="text-sm text-slate-600 hover:text-blue-600 flex items-center gap-2 transition-colors"
            >
              <Filter className="w-4 h-4" />
              {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
            </button>
            
            {hasSearched && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
              >
                <X className="w-4 h-4" />
                Limpar
              </button>
            )}

            {hasSearched && !isLoading && (
              <span className="text-sm text-slate-500">
                {results.length} resultados encontrados
              </span>
            )}
          </div>

          {/* Filtros avançados */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-slate-200/50 grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up">
              <div>
                <label className="text-xs font-medium text-slate-600 uppercase tracking-wider flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  Nível
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="mt-1.5 w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Todos os níveis</option>
                  <option value="estagio">Estágio</option>
                  <option value="trainee">Trainee</option>
                  <option value="junior">Júnior</option>
                  <option value="pleno">Pleno</option>
                  <option value="senior">Sênior</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Localização
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Cidade, estado ou remoto"
                  className="mt-1.5 w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isRemote}
                    onChange={(e) => setIsRemote(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    <Globe className="w-4 h-4 inline mr-1" />
                    Apenas remoto
                  </span>
                </label>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Resultados */}
      {hasSearched && (
        <div className="mt-6 space-y-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-600 font-medium">Buscando vagas...</p>
              <p className="text-sm text-slate-400">Verificando múltiplas fontes</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto bg-slate-100 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-700">Nenhuma vaga encontrada</h3>
              <p className="mt-2 text-slate-500">Tente ajustar os termos de busca ou filtros</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            results.map((job, index) => (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-blue-300 transition-all hover:shadow-lg hover:shadow-blue-500/5 overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    {/* Informações principais */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{job.sourceIcon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-lg font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                              {job.title}
                            </h4>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${getLevelColor(job.level)}`}>
                              {getLevelEmoji(job.level)} {job.level}
                            </span>
                          </div>
                          <p className="text-slate-600 font-medium">{job.company}</p>
                          
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium border border-slate-200">
                              <MapPin className="w-3 h-3" />
                              {job.location}
                            </span>
                            {job.isRemote && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium border border-green-200">
                                <Globe className="w-3 h-3" />
                                Remoto
                              </span>
                            )}
                            {job.salary && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-medium border border-amber-200">
                                <DollarSign className="w-3 h-3" />
                                {job.salary}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Requisitos */}
                      {job.requirements.length > 0 && (
                        <div className="mt-3">
                          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
                            Requisitos
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {job.requirements.map((req, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100/50"
                              >
                                {req}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Descrição */}
                      {job.description && (
                        <div className="mt-3">
                          <p className="text-sm text-slate-600 line-clamp-2">{job.description}</p>
                        </div>
                      )}
                    </div>

                    {/* Ações */}
                    <div className="flex flex-col gap-2">
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Ver vaga
                      </a>
                      <span className="text-xs text-slate-400">
                        {job.source} • {new Date(job.postedDate).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Estado inicial - sem pesquisa */}
      {!hasSearched && (
        <div className="mt-12 text-center">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center">
            <Search className="w-16 h-16 text-blue-400" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-slate-700">Pesquise por vagas</h3>
          <p className="mt-2 text-slate-500 max-w-md mx-auto">
            Digite uma palavra-chave no campo acima e clique em buscar para encontrar vagas em múltiplas fontes
          </p>
          <p className="mt-1 text-sm text-slate-400">
            💡 Deixe o campo vazio para ver todas as vagas disponíveis
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">React</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">Estágio</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">Desenvolvedor</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">Full Stack</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
