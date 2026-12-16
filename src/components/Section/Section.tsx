import { useEffect, useState } from 'react';
import 'animate.css';
import * as S from './styles';
import sukuna from '../../assets/images/igor-github.png';
import { useMobile } from '../../hooks/useMediaQuery';
import { useLanguage } from '../../contexts/LanguageContext';
import { IconGithub, IconLinkedin, IconMail } from '../Extras/icons';
import curriculo from '../../assets/downloads/Curriculo.pdf';

const Content = () => {
  const isMobile = useMobile();
  const { t } = useLanguage();
  const [typedText, setTypedText] = useState('');
  const fullText = t('hero.role') as string;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [fullText]);

  return (
    <S.HeroSection id="home">
      <S.Container>
        <S.Content>
          <S.TextContent>
            <S.Badge className="animate__animated animate__fadeInDown">
              <S.BadgeDot />
              {t('hero.available')}
            </S.Badge>

            <S.Greeting className="animate__animated animate__fadeInDown">
              {t('hero.greeting')}
            </S.Greeting>
            
            <S.Name className="animate__animated animate__fadeInLeft animate__delay-1s">
              Igor Marines
            </S.Name>
            
            <S.Role className="animate__animated animate__fadeInLeft animate__delay-2s">
              <S.TypedText>{typedText}</S.TypedText>
              <S.Cursor>|</S.Cursor>
            </S.Role>
            
            <S.Description className="animate__animated animate__fadeInUp animate__delay-3s">
              {t('hero.description')}
            </S.Description>

            <S.Stats className="animate__animated animate__fadeInUp animate__delay-4s">
              <S.Stat>
                <S.StatNumber>4+</S.StatNumber>
                <S.StatLabel>{t('stats.experience')}</S.StatLabel>
              </S.Stat>
              <S.Stat>
                <S.StatNumber>5+</S.StatNumber>
                <S.StatLabel>{t('stats.projects')}</S.StatLabel>
              </S.Stat>
              <S.Stat>
                <S.StatNumber>100%</S.StatNumber>
                <S.StatLabel>{t('stats.dedication')}</S.StatLabel>
              </S.Stat>
            </S.Stats>

            <S.ButtonContainer className="animate__animated animate__fadeInUp animate__delay-5s">
              <S.PrimaryButton
                href="https://wa.me/5511954348405"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('hero.button.contact')}
              </S.PrimaryButton>
              
              <S.SecondaryButton
                href={curriculo}
                download="Curriculo_Igor_Marines.pdf"
              >
                {t('hero.button.cv')}
              </S.SecondaryButton>
            </S.ButtonContainer>

            <S.SocialLinks className="animate__animated animate__fadeInUp animate__delay-6s">
              <S.SocialLink href="https://github.com/1IgorMarines" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <S.SocialIcon><IconGithub /></S.SocialIcon>
              </S.SocialLink>
              <S.SocialLink href="https://linkedin.com/in/igormarines" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <S.SocialIcon><IconLinkedin /></S.SocialIcon>
              </S.SocialLink>
              <S.SocialLink href="mailto:igor.marines25@gmail.com" aria-label="E-mail">
                <S.SocialIcon><IconMail /></S.SocialIcon>
              </S.SocialLink>
            </S.SocialLinks>
          </S.TextContent>

          {!isMobile && (
            <S.ImageContent className="animate__animated animate__fadeInRight animate__delay-2s">
              <S.ImageContainer>
                <S.ImageGlow />
                <S.ProfileImage src={sukuna} alt="Igor Marines" />
                <S.FloatingElement $position="top-left">💻</S.FloatingElement>
                <S.FloatingElement $position="top-right">🚀</S.FloatingElement>
                <S.FloatingElement $position="bottom-left">⚡</S.FloatingElement>
                <S.FloatingElement $position="bottom-right">✨</S.FloatingElement>
              </S.ImageContainer>
            </S.ImageContent>
          )}
        </S.Content>

        <S.ScrollIndicator>
          <S.ScrollText>{t('hero.scroll')}</S.ScrollText>
          <S.ScrollArrow>↓</S.ScrollArrow>
        </S.ScrollIndicator>
      </S.Container>
    </S.HeroSection>
  );
};

export default Content;