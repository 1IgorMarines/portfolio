import { useLanguage } from '../../contexts/LanguageContext';
import * as S from './styles';
import { IconPalette, IconServer, IconWrench, IconBrain } from '../Extras/icons';

const Skills = () => {
  const { t, language } = useLanguage();

  const skillsData = [
    {
      category: t('skills.frontend'),
      icon: <IconPalette />,
      skills: t('skills.frontend.list') as string[]
    },
    {
      category: t('skills.backend'),
      icon: <IconServer />,
      skills: t('skills.backend.list') as string[]
    },
    {
      category: t('skills.tools'),
      icon: <IconWrench />,
      skills: t('skills.tools.list') as string[]
    },
    {
      category: t('skills.soft'),
      icon: <IconBrain />,
      skills: t('skills.soft.list') as string[]
    }
  ];

  return (
    <S.SkillsSection id="skills">
      <S.Container>
        <S.SectionTitle className="animate__animated animate__fadeInUp">
          {t('skills.title')}
        </S.SectionTitle>
        
        <S.IconStrip>
          <img
            src="https://skillicons.dev/icons?i=php,laravel,nodejs,nextjs,react,ts,vue,tailwind,mysql,postgres,redis,docker,nginx,linux,cloudflare,gcp,githubactions&perline=17"
            alt="PHP, Laravel, Node.js, Next.js, React, TypeScript, Vue, Tailwind, MySQL, PostgreSQL, Redis, Docker, Nginx, Linux, Cloudflare, Google Cloud, GitHub Actions"
            loading="lazy"
          />
        </S.IconStrip>

        <S.SkillsGrid>
          {skillsData.map((category, index) => (
            <S.SkillCategory 
              key={category.category}
              className="animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <S.CategoryTitle>
                <S.CategoryIcon>{category.icon}</S.CategoryIcon>
                {category.category}
              </S.CategoryTitle>
              
              <S.SkillsList>
                {category.skills.map((skill) => (
                  <S.SkillTag key={skill}>
                    {skill}
                  </S.SkillTag>
                ))}
              </S.SkillsList>
            </S.SkillCategory>
          ))}
        </S.SkillsGrid>
      </S.Container>
    </S.SkillsSection>
  );
};

export default Skills;
