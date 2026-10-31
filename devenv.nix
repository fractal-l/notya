{pkgs, ...}: {
  languages.python.enable = true;
  languages.typescript.enable = true;
  packages = [pkgs.vtsls];
}
