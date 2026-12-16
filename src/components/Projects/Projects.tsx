import { useLanguage } from '../../contexts/LanguageContext';
import * as S from './styles';

interface ProjectText {
  title: string;
  description: string;
  technologies: string[];
}

const screenshot = (url: string) => `https://image.thum.io/get/width/800/crop/600/${url}`;

// Links e imagens na mesma ordem de 'projects.data' no LanguageContext
const projectLinks = [
  { liveLink: 'https://igrejanamao.com.br', codeLink: '' },
  { liveLink: 'https://lattesidia.com.br', codeLink: '' },
  { liveLink: 'https://sociocnpj.com', codeLink: '' },
  { liveLink: 'https://querfalarcomigo.tech', codeLink: '' },
  { liveLink: 'https://agendaraldeiazen.com.br', codeLink: '' },
  { liveLink: 'https://clima360.vercel.app', codeLink: 'https://github.com/1IgorMarines/Clima360' }
];

const Projects = () => {
  const { t } = useLanguage();
  const texts = t('projects.data') as ProjectText[];

  const projectsData = texts.map((text, index) => ({
    ...text,
    ...projectLinks[index],
    image: screenshot(projectLinks[index].liveLink)
  }));

  return (
    <S.ProjectsSection id="projetos">
      <S.Container>
        <S.SectionTitle className="animate__animated animate__fadeInUp">
          {t('projects.title')}
        </S.SectionTitle>

        <S.ProjectsGrid>
          {projectsData.map((project, index) => (
            <S.ProjectCard
              key={project.title}
              className="animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <S.ProjectImage $bgImage={project.image} />

              <S.ProjectContent>
                <S.ProjectTitle>{project.title}</S.ProjectTitle>
                <S.ProjectDescription>{project.description}</S.ProjectDescription>

                <S.TechStack>
                  {project.technologies.map((tech) => (
                    <S.TechTag key={tech}>{tech}</S.TechTag>
                  ))}
                </S.TechStack>

                <S.ProjectLinks>
                  <S.ProjectLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
                    <S.ProjectIcon>🌐</S.ProjectIcon>
                    {t('projects.viewProject')}
                  </S.ProjectLink>
                  {project.codeLink && (
                    <S.ProjectLink
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline"
                    >
                      <S.ProjectIcon>💻</S.ProjectIcon>
                      {t('projects.viewCode')}
                    </S.ProjectLink>
                  )}
                </S.ProjectLinks>
              </S.ProjectContent>
            </S.ProjectCard>
          ))}
        </S.ProjectsGrid>
      </S.Container>
    </S.ProjectsSection>
  );
};

export default Projects;
