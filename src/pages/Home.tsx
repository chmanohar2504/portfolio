import { User } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { PageType } from '../types';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

const roles = [
  'Full Stack Developer',
  'Frontend Developer',
  'React Developer',
  'Python Developer',
  'MERN Stack Developer',
];

export default function Home({ onNavigate }: HomeProps) {
  const typingText = useTypingEffect({ words: roles });

  return (
    <section className="section section-home animate-fade-in">
      <div className="home-content">
        <div className="home-text">
          <h1 className="greeting">
            Hello, my name is <span className="name-highlight">Sai Manohar</span>
          </h1>
          <h2 className="title">
            I'm a <span className="typing-text">{typingText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="description">
            Full Stack Developer (Fresher) with practical experience in developing full-stack web applications as part of coursework and self-initiated projects.
            Skilled in Python, FastAPI, React, and TypeScript, with exposure to RESTful API design, backend services, and responsive UI development.
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="btn btn-primary"
          >
            More About Me
          </button>
        </div>

        <div className="home-image">
          <div className="image-frame">
            <div className="corner-accent top-left" />
            <div className="corner-accent bottom-right" />
            <div className="profile-placeholder">
              <User size={120} strokeWidth={1} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
