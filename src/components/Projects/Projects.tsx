import { useLanguage } from '../../contexts/LanguageContext';
import * as S from './styles';
import granks from '../../assets/images/projects/granks.jpg';
import igrejanamao from '../../assets/images/projects/igrejanamao.jpg';
import lattes from '../../assets/images/projects/lattes.jpg';
import sociocnpj from '../../assets/images/projects/sociocnpj.jpg';
import querfalarcomigo from '../../assets/images/projects/querfalarcomigo.jpg';
import aldeiazen from '../../assets/images/projects/aldeiazen.jpg';
import clima360 from '../../assets/images/projects/clima360.jpg';
import { IconGlobe, IconGithub } from '../Extras/icons';

interface ProjectText {
  title: string;
  description: string;
  technologies: string[];
}

// Links e imagens na mesma ordem de 'projects.data' no LanguageContext
const projectLinks = [
  { liveLink: 'https://www.granks.com.br', codeLink: '', image: granks },
  { liveLink: 'https://igrejanamao.com.br', codeLink: '', image: igrejanamao },
  { liveLink: 'https://lattesidia.com.br', codeLink: '', image: lattes },
  { liveLink: 'https://sociocnpj.com', codeLink: '', image: sociocnpj },
  { liveLink: 'https://querfalarcomigo.tech', codeLink: '', image: querfalarcomigo },
  { liveLink: 'https://agendaraldeiazen.com.br', codeLink: '', image: aldeiazen },
  { liveLink: 'https://clima360.vercel.app', codeLink: 'https://github.com/1IgorMarines/Clima360', image: clima360 }
];

const Projects = () => {
  const { t } = useLanguage();
  const texts = t('projects.data') as ProjectText[];

  const projectsData = texts.map((text, index) => ({
    ...text,
    ...projectLinks[index]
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
                    <S.ProjectIcon><IconGlobe /></S.ProjectIcon>
                    {t('projects.viewProject')}
                  </S.ProjectLink>
                  {project.codeLink && (
                    <S.ProjectLink
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline"
                    >
                      <S.ProjectIcon><IconGithub /></S.ProjectIcon>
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
