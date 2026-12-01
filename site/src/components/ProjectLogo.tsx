import React from 'react';
import { useTheme } from '@mui/material';
import type { Project } from '../data/projects';
import { t } from '../i18n';

/** A project's logo: brand colours where it has them, otherwise one ink colour per theme. */
export const ProjectLogo: React.FC<{ project: Project; size?: number }> = ({ project, size = 36 }) => {
  const dark = useTheme().palette.mode === 'dark';
  const filter = project.colorLogo
    ? 'none'
    : project.isWhiteLogo
      ? dark ? 'none' : 'brightness(0) opacity(0.85)'
      : dark ? 'brightness(0) invert(1) opacity(0.9)' : 'brightness(0) opacity(0.85)';
  return (
    <img
      src={dark && project.darkLogoSrc ? project.darkLogoSrc : project.logoSrc}
      alt={`${t(project.name)} logo`}
      style={{ maxHeight: size, maxWidth: size * 2, objectFit: 'contain', flexShrink: 0, filter }}
    />
  );
};
