{ pkgs, ... }: {
  languages.typescript.enable = true;
  packages = [ pkgs.bun ];
}
