import {
  githubSvgSizes,
  githubSvgThemes,
  githubSvgVariants,
  scaleSvg,
  svgThemes,
} from './githubSvgShared.js';
import { renderStudioBanner, renderStudioCard } from './githubSvgStudio.js';
import { renderMinimalBanner, renderMinimalCard } from './githubSvgMinimal.js';
import {
  renderTerminalBanner,
  renderTerminalCard,
} from './githubSvgTerminal.js';
import { renderBentoBanner, renderBentoCard } from './githubSvgBento.js';
import { renderBrutalBanner, renderBrutalCard } from './githubSvgBrutal.js';

export { githubSvgThemes, githubSvgSizes, githubSvgVariants };

const cardRenderers = {
  studio: renderStudioCard,
  minimal: renderMinimalCard,
  terminal: renderTerminalCard,
  bento: renderBentoCard,
  brutal: renderBrutalCard,
};

const bannerRenderers = {
  studio: renderStudioBanner,
  minimal: renderMinimalBanner,
  terminal: renderTerminalBanner,
  bento: renderBentoBanner,
  brutal: renderBrutalBanner,
};

export const buildGithubProfileBannerSvg = (
  data,
  userName,
  flavor = 'cyberpunk',
  size = 'medium',
  variant = 'studio'
) => {
  const palette = svgThemes[flavor] || svgThemes.cyberpunk;
  const renderer = bannerRenderers[variant] || renderStudioBanner;
  const svg = renderer(data, userName, palette, flavor);
  return scaleSvg(svg, 1200, 300, size);
};

export const buildGithubSvg = (
  kind,
  data,
  userName,
  contributors = [],
  flavor = 'cyberpunk',
  size = 'medium',
  variant = 'studio'
) => {
  const palette = svgThemes[flavor] || svgThemes.cyberpunk;
  const renderer = cardRenderers[variant] || renderStudioCard;
  const svg = renderer(kind, data, contributors, userName, palette, flavor);
  const originalHeight =
    Number(svg.match(/<svg[^>]*height="(\d+)"/)?.[1]) || 210;
  return scaleSvg(svg, 720, originalHeight, size);
};
