{pkgs, ...}: {
  languages.typescript.enable = true;
  packages = [pkgs.vtsls];
}
