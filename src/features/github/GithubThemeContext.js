import { createContext, useContext } from 'react';

export const GithubThemeContext = createContext({
  flavor: 'cyberpunk',
  setFlavor: () => {},
  size: 'medium',
  setSize: () => {},
  variant: 'studio',
  setVariant: () => {},
});
export const useGithubTheme = () => useContext(GithubThemeContext);
