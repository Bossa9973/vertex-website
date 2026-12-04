import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const BASE_STROKE_PROPS: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function ConsoleIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m4 6 5 5-5 5m8 1h7" />
    </svg>
  );
}

export function CubeIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10" />
    </svg>
  );
}

export function LayersIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m12 3 10 5-10 5L2 8zm-9 9 9 4.5 9-4.5m-18 5 9 4.5 9-4.5" />
    </svg>
  );
}

export function ChevIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function PlusIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}

export function MinusIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function ExpandIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
    </svg>
  );
}

export function ChipIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
    </svg>
  );
}

export function CheckIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
}

export function ServerIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <rect x="3" y="3" width="18" height="7" rx="1" />
      <rect x="3" y="14" width="18" height="7" rx="1" />
      <path d="M6 6.5h1m-1 11h1" />
    </svg>
  );
}

export function MenuIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M3 7h18M3 12h18M3 17h18" />
    </svg>
  );
}

export function CloseIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function WalletIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}

export function RotateIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M4 11a8 8 0 1 1 2 7M4 5v6h6" />
    </svg>
  );
}

export function MouseIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <rect x="6" y="2" width="12" height="20" rx="6" />
      <path d="M12 6v4" />
    </svg>
  );
}

export function PinIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg {...BASE_STROKE_PROPS} className={className} {...props}>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

export function BlueprintGridIcon({ className = "icon", ...props }: IconProps) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      {...props}
    >
      <rect x="2" y="2" width="16" height="16" rx="2" />
      <path d="M2 7h16M2 12h16M7 2v16m5-16v16" />
    </svg>
  );
}

export function DockerBrandIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <title>Docker</title>
      <path d="M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z" />
    </svg>
  );
}

export function UbuntuBrandIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <title>Ubuntu</title>
      <path d="M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z" />
    </svg>
  );
}

export function NodejsBrandIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <title>Node.js</title>
      <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
    </svg>
  );
}

export function PythonBrandIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <title>Python</title>
      <path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088" />
    </svg>
  );
}

export function NginxBrandIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <title>NGINX</title>
      <path d="M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z" />
    </svg>
  );
}

export function CpuModuleDrawing() {
  return (
    <svg
      className="module-drawing cpu"
      aria-hidden="true"
      viewBox="0 0 240 105"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <path
        className="trace"
        d="M4 78h46l20-11h24m-65 19h27l17-9m97-50h23l13-7h29M5 69h31l18-10h18m94-7h28l19-11h22"
      />
      <path
        className="pulse"
        pathLength={100}
        d="M4 78h46l20-11h24m76-40h23l13-7h29"
      />
      <g transform="translate(37 -3) scale(1.25)">
        <g transform="translate(36 54)">
          <g
            className="module-part"
            style={{ "--module-delay": "0ms" } as React.CSSProperties}
          >
            <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
            <path className="plate-side" d="m0 0 24 13v4L0 4z" />
            <path className="plate-end" d="m24 13 25-13v4L24 17z" />
          </g>
        </g>
        <g transform="translate(36 45)">
          <g
            className="module-part"
            style={{ "--module-delay": "65ms" } as React.CSSProperties}
          >
            <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
            <path className="plate-side" d="m0 0 24 13v4L0 4z" />
            <path className="plate-end" d="m24 13 25-13v4L24 17z" />
          </g>
        </g>
        <g transform="translate(36 36)">
          <g
            className="module-part"
            style={{ "--module-delay": "130ms" } as React.CSSProperties}
          >
            <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
            <path className="plate-side" d="m0 0 24 13v4L0 4z" />
            <path className="plate-end" d="m24 13 25-13v4L24 17z" />
          </g>
        </g>
        <g transform="translate(36 27)">
          <g
            className="module-part"
            style={{ "--module-delay": "195ms" } as React.CSSProperties}
          >
            <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
            <path className="plate-side" d="m0 0 24 13v4L0 4z" />
            <path className="plate-end" d="m24 13 25-13v4L24 17z" />
          </g>
        </g>
        <path d="m49 26 11-5 12 6-11 6z" className="chip-center" />
      </g>
    </svg>
  );
}

export function ContainersModuleDrawing() {
  return (
    <svg
      className="module-drawing containers"
      aria-hidden="true"
      viewBox="0 0 240 105"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <path
        className="trace"
        d="M4 78h46l20-11h24m-65 19h27l17-9m97-50h23l13-7h29M5 69h31l18-10h18m94-7h28l19-11h22"
      />
      <path
        className="pulse"
        pathLength={100}
        d="M4 78h46l20-11h24m76-40h23l13-7h29"
      />
      <path className="bus" d="m63 68 59-31 58 30-59 32z" />
      <g transform="translate(96 38)">
        <g
          className="module-part"
          style={{ "--module-delay": "0ms" } as React.CSSProperties}
        >
          <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
          <path className="plate-side" d="m0 0 24 13v11L0 11z" />
          <path className="plate-end" d="m24 13 25-13v11L24 24z" />
        </g>
      </g>
      <g transform="translate(66 53)">
        <g
          className="module-part"
          style={{ "--module-delay": "60ms" } as React.CSSProperties}
        >
          <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
          <path className="plate-side" d="m0 0 24 13v11L0 11z" />
          <path className="plate-end" d="m24 13 25-13v11L24 24z" />
        </g>
      </g>
      <g transform="translate(125 52)">
        <g
          className="module-part"
          style={{ "--module-delay": "120ms" } as React.CSSProperties}
        >
          <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
          <path className="plate-side" d="m0 0 24 13v11L0 11z" />
          <path className="plate-end" d="m24 13 25-13v11L24 24z" />
        </g>
      </g>
      <g transform="translate(96 68)">
        <g
          className="module-part"
          style={{ "--module-delay": "180ms" } as React.CSSProperties}
        >
          <path className="plate-top" d="m0 0 24-12 25 12-25 13z" />
          <path className="plate-side" d="m0 0 24 13v11L0 11z" />
          <path className="plate-end" d="m24 13 25-13v11L24 24z" />
        </g>
      </g>
    </svg>
  );
}
