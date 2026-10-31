import ForceCommand from "../../classes/ForceCommand";

export class KissCommand extends ForceCommand {
  name = "kiss";
  description = "love you";

  embedTitle = "💖 {} kisses {}!";
  embedDescription = "*So cute!*\n\n-# They've shared {} kisses together!";
  embedImage =
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHVmMHA0M3dvenllbjVzMnJncmIzazdvM3Y1dnc4bzRjNzJ0dXVzcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/zkppEMFvRX5FC/giphy.gif";
}
