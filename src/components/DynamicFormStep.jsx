import {
  Box,
  Heading,
  Radio,
  RadioGroup,
  Stack,
  Select,
  Input,
  Checkbox,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import RepeatableField from "./RepeatableField";

const DynamicFormStep = ({ step, formData, setFormData }) => {
  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <Box
      p={8}
      borderRadius="xl"
      boxShadow="xl"
      bgGradient="linear(to-br, white, blue.50)"
      border="1px solid"
      borderColor="blue.100"
      maxW="xl"
      mx="auto"
      mt={8}
    >
      <Heading
        as="h2"
        size="lg"
        mb={6}
        textAlign="center"
        color="blue.600"
        fontWeight="semibold"
      >
        {step.title}
      </Heading>

      {step.fields.map((field) => {
        if (field.type === "repeatable") {
          return (
            <Box key={field.name} mb={6}>
              <RepeatableField
                field={field}
                value={formData[field.name]}
                onChange={(val) => handleChange(field.name, val)}
              />
            </Box>
          );
        } else if (field.type === "radio") {
          return (
            <FormControl key={field.name} mb={6}>
              <FormLabel color="gray.700">{field.label}</FormLabel>
              <RadioGroup
                value={formData[field.name]}
                onChange={(val) => handleChange(field.name, val)}
              >
                <Stack direction="row" spacing={6}>
                  {field.options.map((opt) => (
                    <Radio key={opt} value={opt} colorScheme="blue">
                      {opt}
                    </Radio>
                  ))}
                </Stack>
              </RadioGroup>
            </FormControl>
          );
        } else if (field.type === "select") {
          return (
            <FormControl key={field.name} mb={6}>
              <FormLabel color="gray.700">{field.label}</FormLabel>
              <Select
                placeholder="Select..."
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                focusBorderColor="blue.400"
                bg="white"
                _hover={{ borderColor: "blue.300" }}
              >
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            </FormControl>
          );
        } else if (field.type === "checkbox") {
          return (
            <FormControl key={field.name} mb={6}>
              <Checkbox
                isChecked={formData[field.name] || false}
                onChange={(e) => handleChange(field.name, e.target.checked)}
                colorScheme="blue"
              >
                {field.label}
              </Checkbox>
            </FormControl>
          );
        } else {
          return (
            <FormControl key={field.name} mb={6}>
              <FormLabel color="gray.700">{field.label}</FormLabel>
              <Input
                type={field.type}
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                focusBorderColor="blue.400"
                bg="white"
                _hover={{ borderColor: "blue.300" }}
              />
            </FormControl>
          );
        }
      })}
    </Box>
  );
};

export default DynamicFormStep;
