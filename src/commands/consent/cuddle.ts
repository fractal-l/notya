import { ConsentCommand } from "../../classes/ConsentCommand";

export class CuddleCommand extends ConsentCommand {
  name = "cuddle";
  description = "may i have cuddles?";

  embedTitle = "💘 {} asks for cuddles from {}!";
  embedDescription = "*i want to cuddle..*";
  embedImage =
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmxzZ3N1aDlpaTZzNTZqc3Ftc3JtZWp0d2l2a3NtaXhybzZ0bTE0YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/R8AXIi6qw6alK9QdLp/giphy.gif";
}
