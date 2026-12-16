import styled from 'styled-components';

export const Section = styled.section<{ $alt?: boolean }>`
  padding: 5rem 0;
  position: relative;
  z-index: 2;
  background: ${({ $alt }) => ($alt ? 'var(--color-bg-secondary)' : 'transparent')};
  border-top: 1px solid var(--color-border);
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

export const Eyebrow = styled.p`
  font-family: var(--font-family-mono);
  font-size: 0.85rem;
  color: var(--color-primary);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
  margin-bottom: var(--spacing-sm);
`;

export const Title = styled.h2`
  font-family: var(--font-family-display);
  font-size: clamp(1.9rem, 4vw, 2.6rem);
  font-weight: 700;
  text-align: center;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
`;

export const Lead = styled.p`
  text-align: center;
  color: var(--color-text-tertiary);
  max-width: 640px;
  margin: 0 auto 3rem;
  font-size: 1.05rem;
`;

export const Grid = styled.div<{ $min?: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${({ $min }) => $min ?? 240}px, 1fr));
  gap: var(--spacing-lg);
`;

export const Card = styled.div`
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  transition: border-color var(--transition-normal), transform var(--transition-normal);

  &:hover {
    border-color: rgba(52, 211, 153, 0.45);
    transform: translateY(-4px);
  }
`;

export const Metric = styled.div`
  font-family: var(--font-family-display);
  font-size: clamp(2rem, 4vw, 2.6rem);
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-sm);
`;

export const CardIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: var(--radius-lg);
  display: grid;
  place-items: center;
  background: rgba(52, 211, 153, 0.12);
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);

  svg {
    width: 22px;
    height: 22px;
  }
`;

export const CardTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
`;

export const CardText = styled.p`
  color: var(--color-text-tertiary);
  font-size: 0.95rem;
  line-height: 1.65;
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: var(--spacing-md);
`;

export const Tag = styled.span`
  font-family: var(--font-family-mono);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 2px 10px;
`;

export const ChartCard = styled.a`
  display: block;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  text-decoration: none;
  transition: border-color var(--transition-normal);

  &:hover {
    border-color: rgba(52, 211, 153, 0.45);
  }

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-lg);

  img {
    width: 100%;
    height: auto;
    border-radius: var(--radius-xl);
    border: 1px solid var(--color-border);
  }
`;

export const CenterLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 2rem auto 0;
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const Center = styled.div`
  text-align: center;
`;

export const Timeline = styled.div`
  max-width: 760px;
  margin: 0 auto;
  display: grid;
  gap: var(--spacing-lg);
`;

export const TimelineItem = styled(Card)`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-lg);
  align-items: start;
`;

export const Period = styled.span`
  font-family: var(--font-family-mono);
  font-size: 0.8rem;
  color: var(--color-primary);
`;
