// Icon outlines and motion adapted from AnimateIcons / Lucide by Avijit Dey.
// See THIRD_PARTY_NOTICES/animateicons.txt.

const svgProps = {
  className: "project-action-icon",
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

export function ProjectPreviewIcon() {
  return (
    <svg {...svgProps}>
      <g className="project-icon-eye">
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle className="project-icon-pupil" cx="12" cy="12" r="3" />
      </g>
    </svg>
  );
}

export function ProjectCaseStudyIcon() {
  return (
    <svg {...svgProps}>
      <g className="project-icon-document">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="project-icon-line" pathLength="1" d="M10 9H8" />
        <path className="project-icon-line" pathLength="1" d="M16 13H8" />
        <path className="project-icon-line" pathLength="1" d="M16 17H8" />
      </g>
    </svg>
  );
}
