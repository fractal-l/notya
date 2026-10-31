import ForceCommand from "../../classes/ForceCommand";

export class HugCommand extends ForceCommand {
  name = "hug";
  description = "please hug me hug me hug me";

  embedTitle = "🫂 {} hugs {}!";
  embedDescription = "*So comfy...*\n\n-# They've shared {} hugs together!";
  embedImage =
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3IyZTZjM2o5ZmZna2hyMHMyODFqZDl1NzU5bGJ6OHJwdWVtNmEybSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/lrr9rHuoJOE0w/giphy.gif";
}
