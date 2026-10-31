import DynamicCommand from "../../classes/DynamicCommand";

export class SexCommand extends DynamicCommand {
  name = "sex";
  description = "yes do kids";

  embedTitle = "💘 {} asks for sex from {}!";
  embedDescription = "*A question for behind closed doors.*\n\n-# They've been close {} times now.";

  override embedForceTitle = "🍇 {} rapes {}!";
  override embedForceDescription = "*N-no!! D-dont do that!! I'm not ready!*\n\n-# Rape counter: {}";

  override embedImage = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmxzZ3N1aDlpaTZzNTZqc3Ftc3JtZWp0d2l2a3NtaXhybzZ0bTE0YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/R8AXIi6qw6alK9QdLp/giphy.gif";
}
