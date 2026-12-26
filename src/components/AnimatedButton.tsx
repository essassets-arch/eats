import { Link } from 'react-router-dom';
import { ASSETS } from '../content/assets';

interface AnimatedButtonProps {
  to: string;
  label: string;
  variant?: 'default' | 'nav';
  delay?: string;
  duration?: string;
  pageLoad?: boolean;
  fadeUp?: boolean;
  onClick?: () => void;
}

export function AnimatedButton({
  to,
  label,
  variant = 'default',
  delay,
  duration,
  pageLoad,
  fadeUp,
  onClick,
}: AnimatedButtonProps) {
  const isNav = variant === 'nav';

  const gsapProps: Record<string, string | undefined> = {};
  if (fadeUp) gsapProps['fade-up'] = '';
  if (pageLoad) gsapProps['page-load'] = '';
  if (delay) gsapProps['delay'] = delay;
  if (duration) gsapProps['duration'] = duration;

  return (
    <Link
      to={to}
      className={
        isNav
          ? 'button-container w-inline-block display-none-tablet'
          : 'button-container w-inline-block'
      }
      onClick={onClick}
      {...gsapProps}
    >
      <div className="main-button-animation">
        <div className={isNav ? 'circle-container _01 nav' : 'circle-container _01'}>
          <img src={ASSETS.angledArrow} loading="lazy" alt="" className="angled-arrow _01" />
        </div>
        <div className={isNav ? 'button-main-holder nav' : 'button-main-holder'}>
          <div className="button-text">{label}</div>
        </div>
        <div className={isNav ? 'circle-container _02 nav' : 'circle-container _02'}>
          <img src={ASSETS.angledArrow} loading="lazy" alt="" className="angled-arrow _02" />
        </div>
      </div>
    </Link>
  );
}
