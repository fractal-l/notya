import DynamicCommand from "../../classes/DynamicCommand";

export class SexCommand extends DynamicCommand {
  name = "sex" as const;
  description = "ask your partner for sex";

  embedTitle = "💘 {} asks for sex from {}!";
  embedDescription = "*A question for behind closed doors.*\n\n-# They've been close {} times now.";

  override embedForceTitle = "💘 {} skips the question with {}!";
  override embedForceDescription = "*Eager, but still kind.*\n\n-# They've been close {} times now.";

}
