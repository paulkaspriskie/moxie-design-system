import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  BAR_GRAPH_WIDTH,
  getBarGraphLayout,
  type BarGraphDataset,
  type BarGraphOrientation,
} from './layout';

export type { BarGraphDataset, BarGraphOrientation };

/** How long a touch must be held before the tooltip shows, in ms. */
const LONG_PRESS_DELAY = 400;

export interface BarGraphProps {
  /** One label per group of bars (a category on the axis). */
  labels: string[];
  /** One dataset per bar in each group; `values` line up with `labels`. */
  datasets: BarGraphDataset[];
  /** Height of the SVG viewBox. Width is fixed at 800 and scales to fit. */
  height?: number;
  orientation?: BarGraphOrientation;
  /** Formats values in the tooltip. Defaults to the locale's number format. */
  formatValue?: (value: number) => string;
}

interface Tooltip {
  /** Index of the hovered group in `labels`. */
  index: number;
  /** Pointer position within the graph, in pixels. */
  x: number;
  y: number;
  touch: boolean;
}

/**
 * Grouped bar graph drawn as a responsive SVG, with a legend.
 *
 * Hovering a group of bars, or pressing and holding it on a touch screen,
 * shows a tooltip with that group's label and every dataset's value.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function BarGraph({
  labels,
  datasets,
  height = 300,
  orientation = 'vertical',
  formatValue = (value) => value.toLocaleString(),
}: BarGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [scale, setScale] = useState(1);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const pressTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Track the rendered SVG width to compensate for text scaling.
  useEffect(() => {
    const svg = svgRef.current;

    if (!svg) return;

    const updateScale = () => {
      const renderedWidth = svg.getBoundingClientRect().width;

      if (renderedWidth > 0) {
        setScale(renderedWidth / BAR_GRAPH_WIDTH);
      }
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);

    observer.observe(svg);

    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(pressTimer.current), []);

  const layout = getBarGraphLayout({
    labels,
    datasets,
    height,
    orientation,
    scale,
  });

  // clientX and clientY are viewport coordinates, as on pointer events.
  const showTooltip = (
    index: number,
    clientX: number,
    clientY: number,
    touch: boolean
  ) => {
    const bounds = containerRef.current?.getBoundingClientRect();

    if (!bounds) return;

    setTooltip({
      index,
      x: clientX - bounds.left,
      y: clientY - bounds.top,
      touch,
    });
  };

  const hideTooltip = () => {
    clearTimeout(pressTimer.current);
    setTooltip(null);
  };

  const groupHandlers = (index: number) => ({
    onPointerMove: (event: ReactPointerEvent) => {
      if (event.pointerType !== 'touch') {
        showTooltip(index, event.clientX, event.clientY, false);
      }
    },
    onPointerLeave: (event: ReactPointerEvent) => {
      if (event.pointerType !== 'touch') hideTooltip();
    },
    onPointerDown: (event: ReactPointerEvent) => {
      if (event.pointerType !== 'touch') return;

      const { clientX, clientY } = event;

      clearTimeout(pressTimer.current);
      pressTimer.current = setTimeout(
        () => showTooltip(index, clientX, clientY, true),
        LONG_PRESS_DELAY
      );
    },
    // Lifting the finger, or scrolling instead of holding, ends the press.
    onPointerUp: (event: ReactPointerEvent) => {
      if (event.pointerType === 'touch') hideTooltip();
    },
    onPointerCancel: hideTooltip,
  });

  const active = tooltip && tooltip.index < labels.length ? tooltip : null;
  const containerWidth = containerRef.current?.clientWidth ?? 0;

  return (
    <div
      ref={containerRef}
      className={`mds-bar-graph mds-bar-graph--${orientation}`}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        role="img"
        aria-label="Bar graph"
        // A long press would otherwise open the browser's context menu.
        onContextMenu={(event) => {
          if (tooltip?.touch) event.preventDefault();
        }}
      >
        <line className="mds-bar-graph__baseline" {...layout.baseline} />
        <line className="mds-bar-graph__border" {...layout.border} />

        {layout.groups.map(({ key, bars, area, label }, index) => (
          <g
            key={key}
            className={
              active?.index === index
                ? 'mds-bar-graph__group mds-bar-graph__group--active'
                : 'mds-bar-graph__group'
            }
            {...groupHandlers(index)}
          >
            <rect className="mds-bar-graph__group-area" {...area} />

            {bars.map((bar) => (
              <rect
                key={bar.key}
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                fill={bar.color}
                rx={2}
              />
            ))}

            <text
              x={label.x}
              y={label.y}
              textAnchor={label.anchor}
              dominantBaseline={label.baseline}
              className="mds-bar-graph__label"
              style={{ fontSize: `${layout.fontSize}px` }}
            >
              {label.text}
            </text>
          </g>
        ))}
      </svg>

      {active && (
        <div
          className={[
            'mds-bar-graph__tooltip',
            active.x > containerWidth / 2 && 'mds-bar-graph__tooltip--end',
            active.touch && 'mds-bar-graph__tooltip--touch',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ left: active.x, top: active.y }}
          aria-hidden="true"
        >
          <div className="mds-bar-graph__tooltip-title">
            {labels[active.index]}
          </div>
          <ul className="mds-bar-graph__tooltip-list">
            {datasets.map(({ label, color, values }, index) => (
              <li
                key={`${label}-${index}`}
                className="mds-bar-graph__tooltip-item"
              >
                <span
                  className="mds-bar-graph__tooltip-color"
                  style={{ backgroundColor: color }}
                />
                <span>{label}</span>
                <span className="mds-bar-graph__tooltip-value">
                  {formatValue(values[active.index] ?? 0)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mds-bar-graph__legend">
        {datasets.map(({ label, color }, index) => (
          <div key={`${label}-${index}`} className="mds-bar-graph__legend-item">
            <span
              className="mds-bar-graph__legend-color"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
