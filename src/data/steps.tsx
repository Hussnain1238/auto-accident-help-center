export type Step = {
  number: string;
  title: string;
  body: React.ReactNode;
};

/** Three-step "Injured After an Accident? Here's What to Do" card. */
export const steps: Step[] = [
  {
    number: "Step 1",
    title: "Get Checked",
    body: <>Even minor pain after an accident should be medically evaluated.</>,
  },
  {
    number: "Step 2",
    title: "Document Your Injuries",
    body: <>Accurate medical records matter for recovery and injury claims.</>,
  },
  {
    number: "Step 3",
    title: "Begin Coordinated Care",
    body: (
      <>
        Treatment plans are created based on your accident-related injuries.
        <br />
        With call now number booking
      </>
    ),
  },
];
