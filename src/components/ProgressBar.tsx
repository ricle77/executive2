interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

interface Step {
  stepNumber: number;
  isCurrent: boolean;
  isCompleted: boolean;
  isLast: boolean;
}

function generateSteps(currentStep: number, totalSteps: number = 6): Step[] {
  return Array.from({ length: totalSteps }, (_, index) => {
    const stepNumber = index + 1;

    return {
      stepNumber,
      isCurrent: stepNumber === currentStep,
      isCompleted: stepNumber < currentStep,
      isLast: stepNumber === totalSteps,
    };
  });
}

function StepCircle({ step }: { step: Step }) {
  const getCircleStyle = () => {
    if (step.isCurrent) {
      return "bg-[#35655D]";
    } else if (step.isCompleted) {
      return "bg-transparent";
    } else {
      return "bg-white";
    }
  };

  return (
    <div
      className={`w-8 h-8 ${getCircleStyle()} rounded-full border-4 border-white flex items-center justify-center`}
    ></div>
  );
}

function ConnectionLine() {
  return <div className="flex-1 h-1 bg-white mx-4"></div>;
}

export default function ProgressBar({ currentStep, totalSteps }: Readonly<ProgressBarProps>) {
  const steps = generateSteps(currentStep, totalSteps);

  return (
    <div className="w-full flex items-center">
      {steps.map((step) => (
        <div key={step.stepNumber} className={`flex items-center ${step.isLast ? "" : "flex-1"}`}>
          <StepCircle step={step} />
          {!step.isLast ? <ConnectionLine /> : null}
        </div>
      ))}
    </div>
  );
}
