import ForceCommand from "../../classes/ForceCommand";

export class PokeCommand extends ForceCommand {
  name = "poke";
  description = "*pokes you* hey!!!";

  embedTitle = "👆 {} pokes {}!";
  embedDescription = "*Hey, give me attention!*\n\n-# They've shared {} pokes together!";
  embedImage =
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHd5dXQ5bnIxeXExNmJtdGQ0Z2F2YjI2bTBjcnE1MG91Ym85ZjhnNyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/DSzhk81pkwTrW/giphy.gif";
}
