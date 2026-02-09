import { Container, Tailwind, Text } from "@react-email/components";

type EmailTemplateProps = {
  firstName: string;
  lastName: string;
  depart: string;
  destination: string;
  date: string;
  dateReturn: string | null;
};

export function ConfirmationEmailTemplate({
  firstName,
  lastName,
  depart,
  destination,
  date,
  dateReturn,
}: Readonly<EmailTemplateProps>) {
  return (
    <Tailwind>
      <Container className="bg-zinc-900 rounded-xl px-4">
        <Text className="text-white text-center text-4xl font-semibold py-8">
          Votre réservation a été confirmée !
        </Text>
        <Text className="text-white">
          Bonjour {firstName} {lastName},
        </Text>
        <Text className="text-white">
          Nous vous confirmons votre réservation pour votre voyage de
          <span className="font-bold"> {depart}</span> à
          <span className="font-bold"> {destination}</span>.
        </Text>
        <Text className="text-white">
          Le départ est prévu le <span className="font-bold">{date}</span>.
          {dateReturn
            ? `Le retour est prévu le <span className="font-bold">${dateReturn}</span>.`
            : null}
        </Text>
        <Text className="text-[#DBAE06]">
          L'équipe Executive Transfers vous remercie pour votre confiance.
        </Text>
      </Container>
    </Tailwind>
  );
}
