import PropTypes from 'prop-types';
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';
import { githubSvgVariants } from '../utils/githubSvg';

const SvgVariantToggle = ({
  value,
  onChange,
  label = 'SVG UI variant',
  variants = githubSvgVariants,
  sx,
}) => (
  <ToggleButtonGroup
    exclusive
    size='small'
    value={value}
    onChange={(_, nextVariant) => {
      if (nextVariant) onChange(nextVariant);
    }}
    aria-label={label}
    sx={{
      maxWidth: '100%',
      overflowX: 'auto',
      flexWrap: 'nowrap',
      bgcolor: 'action.hover',
      p: 0.35,
      borderRadius: 'var(--ms-radius-lg)',
      border: '1px solid',
      borderColor: 'divider',
      '& .MuiToggleButtonGroup-grouped': {
        border: 0,
        borderRadius: 'var(--ms-radius-md) !important',
        m: 0,
        px: { xs: 1, sm: 1.25 },
        py: 0.4,
        minHeight: 28,
        fontSize: '0.72rem',
        fontWeight: 600,
        lineHeight: 1.2,
        textTransform: 'none',
        whiteSpace: 'nowrap',
        color: 'text.secondary',
        transition:
          'background-color var(--ms-duration-fast) var(--ms-easing-standard), color var(--ms-duration-fast) var(--ms-easing-standard)',
        '&:hover': {
          color: 'text.primary',
          bgcolor: 'action.selected',
        },
        '&.Mui-selected': {
          color: 'primary.contrastText',
          bgcolor: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.dark',
          },
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 1,
        },
      },
      ...sx,
    }}>
    {variants.map((option) => (
      <Tooltip key={option.id} title={option.detail} arrow>
        <ToggleButton value={option.id} aria-label={`${option.label} variant`}>
          {option.label}
        </ToggleButton>
      </Tooltip>
    ))}
  </ToggleButtonGroup>
);

SvgVariantToggle.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string,
  variants: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      detail: PropTypes.string,
    })
  ),
  sx: PropTypes.oneOfType([PropTypes.object, PropTypes.array, PropTypes.func]),
};

export default SvgVariantToggle;
