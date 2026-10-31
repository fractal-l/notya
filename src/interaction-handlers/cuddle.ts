import { ConsentButtonHandler } from "../classes/ConsentCommand";

export class CuddleButtonHandler extends ConsentButtonHandler {
  name = "cuddle";

  embedAcceptTitle = "💘 {} cuddles with {}!";
  embedAcceptDescription = "*\*///\**\n\n-# They've had {} cuddles together!";
  embedAcceptImage =
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWZxdjViNzFqZGVlYzhzcmQzOXlkdmhxb21jb2FsdGpiYXJoNW1qaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BXrwTdoho6hkQ/giphy.gif";

  embedDeclineTitle = "💔 {} declined cuddles with {}!";
  embedDeclineDescription = "busy?.. okay i can understand";
  embedDeclineImage =
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGNreHN2dDY5NjFmdmtvODI3aGppa2Jrand4eDhpaXhnZmlwNG9wbCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Eaz1MwJMRyUur6IyjM/giphy.gif";
}
