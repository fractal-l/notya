import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class SexButtonHandler extends ConsentButtonHandler {
  name = "sex";

  embedAcceptTitle = "💘 {} has sex with {}!";
  embedAcceptDescription = "\*///\**\n\n-# They've had {} sex together!";
  embedAcceptImage =
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHA5b2IwbHkyajgybGlpY250Ym52eGljd29qdW9qbmtiZ2llZjJxYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/pCIK7bMyioNaM/giphy.gif";

  embedDeclineTitle = "💔 {} declined sex with {}!";
  embedDeclineDescription = "why did you do that..\n\n -# this is so sad.. well, i think im gonna kill myself";
  embedDeclineImage =
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnM5YmZlNGQwenF2anE3YmVwbGVpbGlrc3RoY2NhYjN5emVkNHZ0bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/nXlLQ8jrTkEEIGhhDr/giphy.gif";
}
