import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { colors } from '@/constants/theme';

export type IconName =
  | 'search'
  | 'sliders'
  | 'arrow-left'
  | 'plus'
  | 'heart'
  | 'edit'
  | 'trash'
  | 'chevron-right'
  | 'chevron-down'
  | 'settings'
  | 'log-out'
  | 'grid'
  | 'archive'
  | 'user'
  | 'terminal'
  | 'database'
  | 'zap'
  | 'check';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Conjunto de ícones em SVG (estilo line-art) baseado no react-native-svg.
 * Evita dependências extras de fontes de ícones e mantém o traço leve
 * pedido pela direção de design.
 */
export const Icon = ({
  name,
  size = 24,
  color = colors.ink,
  strokeWidth = 2,
}: IconProps) => {
  const common = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {renderPaths(name, common, color)}
    </Svg>
  );
};

const renderPaths = (
  name: IconName,
  c: object,
  color: string,
): React.ReactNode => {
  switch (name) {
    case 'search':
      return (
        <>
          <Circle cx={11} cy={11} r={7} {...c} />
          <Line x1={21} y1={21} x2={16.65} y2={16.65} {...c} />
        </>
      );
    case 'sliders':
      return (
        <>
          <Line x1={4} y1={8} x2={20} y2={8} {...c} />
          <Line x1={4} y1={16} x2={20} y2={16} {...c} />
          <Circle cx={9} cy={8} r={2.4} {...c} fill={colors.surface} />
          <Circle cx={15} cy={16} r={2.4} {...c} fill={colors.surface} />
        </>
      );
    case 'arrow-left':
      return (
        <>
          <Line x1={19} y1={12} x2={5} y2={12} {...c} />
          <Polyline points="12 19 5 12 12 5" {...c} />
        </>
      );
    case 'plus':
      return (
        <>
          <Line x1={12} y1={5} x2={12} y2={19} {...c} />
          <Line x1={5} y1={12} x2={19} y2={12} {...c} />
        </>
      );
    case 'heart':
      return (
        <Path
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"
          {...c}
        />
      );
    case 'edit':
      return (
        <>
          <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" {...c} />
          <Path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z" {...c} />
        </>
      );
    case 'trash':
      return (
        <>
          <Polyline points="3 6 5 6 21 6" {...c} />
          <Path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" {...c} />
        </>
      );
    case 'chevron-right':
      return <Polyline points="9 18 15 12 9 6" {...c} />;
    case 'chevron-down':
      return <Polyline points="6 9 12 15 18 9" {...c} />;
    case 'settings':
      return (
        <>
          <Circle cx={12} cy={12} r={3} {...c} />
          <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" {...c} />
        </>
      );
    case 'log-out':
      return (
        <>
          <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" {...c} />
          <Polyline points="16 17 21 12 16 7" {...c} />
          <Line x1={21} y1={12} x2={9} y2={12} {...c} />
        </>
      );
    case 'grid':
      return (
        <>
          <Rect x={3} y={3} width={7} height={7} rx={1.5} {...c} />
          <Rect x={14} y={3} width={7} height={7} rx={1.5} {...c} />
          <Rect x={3} y={14} width={7} height={7} rx={1.5} {...c} />
          <Rect x={14} y={14} width={7} height={7} rx={1.5} {...c} />
        </>
      );
    case 'archive':
      return (
        <>
          <Rect x={3} y={4} width={18} height={4} rx={1} {...c} />
          <Path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" {...c} />
          <Line x1={10} y1={12} x2={14} y2={12} {...c} />
        </>
      );
    case 'user':
      return (
        <>
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" {...c} />
          <Circle cx={12} cy={7} r={4} {...c} />
        </>
      );
    case 'terminal':
      return (
        <>
          <Polyline points="4 17 10 11 4 5" {...c} />
          <Line x1={12} y1={19} x2={20} y2={19} {...c} />
        </>
      );
    case 'database':
      return (
        <>
          <Path d="M21 5c0 1.66-4 3-9 3S3 6.66 3 5s4-3 9-3 9 1.34 9 3z" {...c} />
          <Path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" {...c} />
          <Path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" {...c} />
        </>
      );
    case 'zap':
      return <Path d="M13 2 4 14h7l-1 8 9-12h-7z" {...c} />;
    case 'check':
      return <Polyline points="20 6 9 17 4 12" {...c} />;
    default:
      return null;
  }
};
