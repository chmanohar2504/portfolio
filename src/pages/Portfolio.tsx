import {
  Globe,
  Dumbbell,
  MessageSquare,
  ShoppingBag,
  ShoppingCart,
  ExternalLink,
  Github,
} from 'lucide-react';

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  liveUrl?: string;
  githubUrl?: string;
}

const portfolioItems: ProjectItem[] = [
  {
    id: 1,
    title: '',
    description: '',
    icon: 'globe',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 2,
    title: '',
    description: '',
    icon: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 3,
    title: '',
    description: '',
    icon: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 4,
    title: '',
    description: '',
    icon: '',
    liveUrl: '',
    githubUrl: '',
  },
];

const getIcon = (iconName: string) => {
  const iconProps = { size: 64, strokeWidth: 1 };
  switch (iconName) {
    case 'globe':
      return <Globe {...iconProps} />;
    case 'dumbbell':
      return <Dumbbell {...iconProps} />;
    case 'message-square':
      return <MessageSquare {...iconProps} />;
    case 'shopping-bag':
      return <ShoppingBag {...iconProps} />;
    case 'shopping-cart':
      return <ShoppingCart {...iconProps} />;
    default:
      return <Globe {...iconProps} />;
  }
};

export default function Portfolio() {
  return (
    <section className="section animate-fade-in">
      <div className="section-header">
        <h2 className="section-title">
          My <span className="highlight">Projects</span>
        </h2>
        <p className="section-subtitle">Recent projects I've worked on</p>
      </div>

      <div className="portfolio-grid">
        {portfolioItems.map((item) => (
          <div key={item.id} className="portfolio-item animate-fade-in">
            <div className="portfolio-image">
              <div className="portfolio-placeholder">{getIcon(item.icon)}</div>
              <div className="portfolio-overlay">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="portfolio-links">
                  <a
                    href={item.liveUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-link"
                    aria-label="View live site"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a
                    href={item.githubUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-link"
                    aria-label="View source code"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
