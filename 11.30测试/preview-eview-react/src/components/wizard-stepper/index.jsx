import Steps from "@nce/eview-react/Steps";
import { wizardSteps } from "../../mock/network.js";
import { useApp } from "../../context.jsx";
import "./index.css";

export default function WizardStepper() {
  const { currentStep, setCurrentStep } = useApp();
  const stepsData = wizardSteps.map((s, i) => ({ text: s.title, value: i + 1 }));
  return (
    <Steps
      className="wizard-steps"
      size="small"
      labelPlacement="horizontal"
      currentStep={currentStep}
      onClick={(idx) => {
        // 仅允许点击返回到已完成的步骤；向前推进走底部"下一步"按钮
        if (idx < currentStep - 1) {
          setCurrentStep(idx + 1);
        }
      }}
      data={stepsData}
    />
  );
}
