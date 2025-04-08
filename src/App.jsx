import { useState } from "react";
import { Box, Button, Text, Flex, Heading } from "@chakra-ui/react";
import { schema } from "./utils/schema";
import DynamicFormStep from "./components/DynamicFormStep";
import Preview from "./components/Preview";

function App() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isLast = step === schema.length;
  const currentStep = schema[step];

  // ✅ Validation before next step or final submit
  const handleNext = () => {
    if (!isLast) {
      const currentFields = currentStep?.fields || [];

      const hasErrors = currentFields.some((field) => {
        const value = formData[field.name];
        const isRequired = field.required;

        return isRequired && (!value || value.trim() === "");
      });

      if (hasErrors) {
        alert("Please fill all required fields before continuing.");
        return;
      }

      setStep((s) => s + 1);
    } else {
      console.log("Form Submitted:", formData);
      setIsSubmitted(true);
    }
  };

  const handlePrevious = () => setStep((s) => s - 1);

  return (
    <Box maxW="2xl" mx="auto" p={6}>
      <Text mb={4} textAlign="right" fontSize="sm" color="gray.500">
        Step {step + 1} of {schema.length + 1}
      </Text>

      {isSubmitted ? (
        <Box bg="green.100" p={6} rounded="md">
          <Heading size="md" color="green.700">Form submitted successfully! 🎉</Heading>
          <Text mt={2}>Thank you, your information has been saved.</Text>
        </Box>
      ) : isLast ? (
        <Preview formData={formData} />
      ) : (
        <DynamicFormStep
          step={currentStep}
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {!isSubmitted && (
        <Flex mt={4} justify="space-between">
          {step > 0 && (
            <Button colorScheme="gray" onClick={handlePrevious}>
              Previous
            </Button>
          )}
          <Button colorScheme={isLast ? "green" : "blue"} ml="auto" onClick={handleNext}>
            {isLast ? "Submit" : "Next"}
          </Button>
        </Flex>
      )}
    </Box>
  );
}

export default App;
